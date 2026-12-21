import type { Habit, HabitAction } from './types';

export function habitsReducer(state: Habit[], action: HabitAction): Habit[] {
  switch (action.type) {
    case 'SET_HABITS': return action.habits;
    case 'ADD_HABIT': return [...state, action.habit];
    case 'UPDATE_HABIT':
    case 'EDIT_HABIT_NAME': return state.map(h => h.id === action.habit.id ? action.habit : h);
    case 'DELETE_HABIT': return state.filter(h => h.id !== action.id);
  }
}
