import type { Habit } from '../state/types';
const base = process.env.REACT_APP_API_URL || '/api';
const headers = { 'Content-Type': 'application/json' };

async function request(path: string, init?: RequestInit): Promise<Response> {
  const res = await fetch(base + path, { ...init, cache: 'no-store' });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res;
}
const pathFor = (id: number) => '/habits/' + id;
async function patch(id: number, data: Partial<Pick<Habit, 'name' | 'progress'>>): Promise<Habit> {
  return (await request(pathFor(id), { method: 'PATCH', headers, body: JSON.stringify(data) })).json();
}
export async function getHabits(signal: AbortSignal): Promise<Habit[]> {
  return (await request('/habits', { signal })).json();
}
export async function createHabit(name: string): Promise<Habit> {
  return (await request('/habits', { method: 'POST', headers, body: JSON.stringify({ name, progress: 0 }) })).json();
}
export const updateHabitName = (id: number, name: string) => patch(id, { name });
export const updateHabitProgress = (id: number, progress: number) => patch(id, { progress });
export async function deleteHabit(id: number): Promise<void> {
  await request(pathFor(id), { method: 'DELETE' });
}
