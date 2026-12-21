import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import * as api from '../services/api';
import { habitsReducer } from './habitsReducer';
import { calculateStats } from './statsCalculations';
import type { Habit, HabitAction } from './types';

const useHabitsState = () => {
  const [habits, dispatch] = useReducer(habitsReducer, []);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState('');
  const [loadError, setLoadError] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const locked = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setLoadError(false);
    api.getHabits(controller.signal)
      .then(data => { if (!controller.signal.aborted) dispatch({ type: 'SET_HABITS', habits: data }); })
      .catch(() => { if (!controller.signal.aborted) setLoadError(true); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => setAttempt(n => n + 1), []);
  const mutate = useCallback(async (action: () => Promise<HabitAction>) => {
    if (locked.current) return false;
    locked.current = true;
    setBusy(true);
    setError('');
    try {
      dispatch(await action());
      return true;
    } catch {
      setError('Изменения не сохранились. Проверьте соединение и попробуйте ещё раз.');
      return false;
    } finally {
      locked.current = false;
      setBusy(false);
    }
  }, []);
  const add = useCallback((name: string) => mutate(async () => ({ type: 'ADD_HABIT', habit: await api.createHabit(name) })), [mutate]);
  const mark = useCallback((habit: Habit) => mutate(async () => ({
    type: 'UPDATE_HABIT', habit: await api.updateHabitProgress(habit.id, Math.min(100, habit.progress + 10)),
  })), [mutate]);
  const rename = useCallback((id: number, name: string) => mutate(async () => ({
    type: 'EDIT_HABIT_NAME', habit: await api.updateHabitName(id, name),
  })), [mutate]);
  const remove = useCallback((id: number) => mutate(async () => {
    await api.deleteHabit(id);
    return { type: 'DELETE_HABIT', id };
  }), [mutate]);
  const stats = useMemo(() => calculateStats(habits), [habits]);
  return { habits, stats, draft, setDraft, loading, loadError, error, busy, retry, add, mark, rename, remove };
};

const HabitsContext = createContext<ReturnType<typeof useHabitsState> | null>(null);
export function HabitsProvider({ children }: { children: ReactNode }) {
  const value = useHabitsState();
  return <HabitsContext.Provider value={value}>{children}</HabitsContext.Provider>;
}
export function useHabits() {
  const context = useContext(HabitsContext);
  if (!context) throw new Error('HabitsProvider is required');
  return context;
}
