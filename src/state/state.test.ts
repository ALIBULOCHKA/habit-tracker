import { calculateStats } from './statsCalculations';
import { habitsReducer } from './habitsReducer';

const read = { id: 1, name: 'Читать', progress: 60 };
const walk = { id: 2, name: 'Гулять', progress: 100 };

test('пустая статистика не даёт NaN', () => {
  expect(calculateStats([])).toEqual({ count: 0, average: 0, completed: 0, best: null, streak: 0 });
});
test('считает среднее, завершение, лидера и условную серию', () => {
  expect(calculateStats([read, walk])).toEqual({ count: 2, average: 80, completed: 1, best: walk, streak: 5 });
});
test('округляет среднее и серию по правилам практики', () => {
  expect(calculateStats([read, walk, {id: 3, name: 'Бегать', progress: 0}])).toMatchObject({ average: 53, streak: 3 });
});
test('обрабатывает загрузку, добавление, прогресс, переименование и удаление', () => {
  let state = habitsReducer([], {type: 'SET_HABITS', habits: [read]});
  state = habitsReducer(state, {type: 'ADD_HABIT', habit: walk});
  state = habitsReducer(state, {type: 'UPDATE_HABIT', habit: {...read, progress: 70}});
  state = habitsReducer(state, {type: 'EDIT_HABIT_NAME', habit: {...state[0], name: 'Читать книгу'}});
  expect(habitsReducer(state, {type: 'DELETE_HABIT', id: 2})).toEqual([{id: 1, name: 'Читать книгу', progress: 70}]);
  expect(read.progress).toBe(60);
});

test('при равном прогрессе первой остаётся более ранняя привычка', () => {
  const second = { ...walk, progress: read.progress };
  expect(calculateStats([read, second]).best).toEqual(read);
});

test('при завершении одной привычки из трёх показывает серию 3 из 10', () => {
  const list = [0, 50, 100].map((progress, id) => ({ id, progress, name: String(id) }));
  expect(calculateStats(list)).toEqual({
    count: 3, completed: 1, average: 50, streak: 3, best: list[2],
  });
});

test('после удаления последней записи список пуст', () => {
  const state = habitsReducer([read], { type: 'DELETE_HABIT', id: read.id });
  expect(state).toEqual([]);
  expect(calculateStats(state).average).toBe(0);
});
