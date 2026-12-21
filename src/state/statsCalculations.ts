import type { Habit } from './types';

export interface Stats {
  count: number;
  completed: number;
  average: number;
  streak: number;
  best: Habit | null;
}

export function calculateStats(habits: Habit[]): Stats {
  const count = habits.length;
  const completed = habits.filter(h => h.progress >= 100).length;
  return {
    count,
    average: count ? Math.round(habits.reduce((sum, h) => sum + h.progress, 0) / count) : 0,
    completed,
    best: habits.reduce<Habit | null>((best, h) => !best || best.progress < h.progress ? h : best, null),
    streak: count ? Math.floor(10 * completed / count) : 0,
  };
}
