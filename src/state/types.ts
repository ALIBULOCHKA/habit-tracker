export interface Habit {
  id: number;
  name: string;
  progress: number;
}
export type HabitAction =
  | { type: 'SET_HABITS'; habits: Habit[] }
  | { type: 'ADD_HABIT'; habit: Habit }
  | { type: 'UPDATE_HABIT'; habit: Habit }
  | { type: 'EDIT_HABIT_NAME'; habit: Habit }
  | { type: 'DELETE_HABIT'; id: number };
