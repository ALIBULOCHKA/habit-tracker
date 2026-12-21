import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EditForm } from '../components/EditForm';
import { HabitButton } from '../components/HabitButton';
import { HabitForm } from '../components/HabitForm';
import { HabitList, ProgressLine, tone } from '../components/HabitList';
import styles from '../components/HabitList.module.scss';
import { useHabits } from '../state/HabitsContext';
import type { Habit } from '../state/types';

const selectionKey = 'habits-table-selection';

function readSelection() {
  try {
    const saved = sessionStorage.getItem(selectionKey);
    return saved === null ? undefined : Number(saved);
  } catch {
    return undefined;
  }
}

function HabitDetails({ habit }: { habit?: Habit }) {
  const { busy, mark, remove } = useHabits();
  const [editing, setEditing] = useState(false);
  const reduced = useReducedMotion();
  const heading = editing ? 'Изменение названия' : 'Выбранная привычка';
  return <>
    <motion.h2 initial={reduced ? false : { opacity: 0, y: 3 }}
      animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.16 }}>
      {heading}
    </motion.h2>
    {!habit ? <div className="none">Выберите привычку в таблице.</div> :
      editing ? <EditForm habit={habit} onClose={() => setEditing(false)} /> :
      <>
        <button type="button" className={'nm ' + styles.editName}
          data-act="edit" data-id={habit.id} disabled={busy}
          title="Изменить название" onClick={() => setEditing(true)}>
          {habit.name}
        </button>
        <ProgressLine progress={habit.progress} />
        <div className={'big ' + tone(habit.progress)} aria-live="polite">
          {habit.progress}%
        </div>
        {habit.progress >= 100 ? <div className="ok">Выполнено полностью</div> :
          <div className="none">Осталось {100 - habit.progress}%</div>}
        <div className="row">
          {habit.progress < 100 && (
            <HabitButton className="btn" data-act="inc" data-id={habit.id}
              disabled={busy} onClick={() => void mark(habit)}>+10%</HabitButton>
          )}
          <HabitButton className="btn g" data-act="edit" data-id={habit.id}
            disabled={busy} onClick={() => setEditing(true)}>Изменить</HabitButton>
          <HabitButton className="btn g d" data-act="del" data-id={habit.id}
            disabled={busy} onClick={() => void remove(habit.id)}>Удалить</HabitButton>
        </div>
      </>
    }
  </>;
}

export function HabitsPage() {
  const { habits } = useHabits();
  const [selectedId, setSelectedId] = useState(readSelection);
  const previous = useRef(habits);
  const scroll = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const selected = habits.find(h => h.id === selectedId) ?? habits[0];

  useLayoutEffect(() => {
    const before = previous.current;
    previous.current = habits;
    if (before.length > 0 && habits.length > before.length) {
      // Добавленная запись уже получила идентификатор от сервера.
      setSelectedId(habits[habits.length - 1].id);
      if (scroll.current) scroll.current.scrollTop = scroll.current.scrollHeight;
    } else if (habits.length < before.length) {
      const index = before.findIndex(h => h.id === selectedId);
      setSelectedId(habits[Math.min(index, habits.length - 1)]?.id);
    } else if (selected && selected.id !== selectedId) {
      setSelectedId(selected.id);
    }
  }, [habits, selected, selectedId]);

  useEffect(() => {
    if (selectedId !== undefined) {
      try { sessionStorage.setItem(selectionKey, String(selectedId)); }
      catch { /* Выбор остаётся в состоянии страницы. */ }
    }
  }, [selectedId]);

  function select(id: number) {
    setSelectedId(id);
    if (window.matchMedia('(max-width:760px)').matches) {
      requestAnimationFrame(() => panel.current?.scrollIntoView({ block: 'nearest' }));
    }
  }

  return (
    <div className="ws">
      <div className="tbl">
        <HabitForm />
        <div className="scroll" ref={scroll}>
          <HabitList habits={habits} selectedId={selected?.id} onSelect={select} />
        </div>
      </div>
      <aside className="pan" id="habit-details" ref={panel}>
        <HabitDetails key={selected?.id} habit={selected} />
      </aside>
    </div>
  );
}
