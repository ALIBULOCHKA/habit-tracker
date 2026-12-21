import { motion, useReducedMotion } from 'framer-motion';
import type { Habit } from '../state/types';
import styles from './HabitList.module.scss';

export function tone(progress: number) {
  return progress >= 70 ? 'g' : progress >= 40 ? 'y' : 'r';
}

export function ProgressLine({ progress }: { progress: number }) {
  return <div className="mini" aria-hidden="true">
    <i className={tone(progress)} style={{ width: progress + '%' }} />
  </div>;
}

interface Props {
  habits: Habit[];
  selectedId?: number;
  onSelect: (id: number) => void;
}

export function HabitList({ habits, selectedId, onSelect }: Props) {
  const reduced = useReducedMotion();
  return (
    <table aria-label="Привычки">
      <thead>
        <tr>
          <th scope="col">Привычка</th>
          <th scope="col" className="p">Прогресс</th>
          <th scope="col" className={styles.percent}>%</th>
          <th scope="col" className="st">Статус</th>
        </tr>
      </thead>
      <tbody>
        {habits.length === 0 && (
          <tr><td colSpan={4} className={styles.empty}>Таблица пуста. Добавьте привычку.</td></tr>
        )}
        {habits.map(({ id, name, progress }, index) => (
          <motion.tr key={id} data-id={id} data-act="sel"
            className={selectedId === id ? 'sel' : ''}
            aria-selected={selectedId === id} aria-controls="habit-details" tabIndex={0}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.14, delay: Math.min(index, 6) * 0.035 }}
            onClick={() => onSelect(id)}
            onKeyDown={event => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onSelect(id);
              }
            }}>
            <td className="n">{name}</td>
            <td className="p"><ProgressLine progress={progress} /></td>
            <td className="v">{progress}%</td>
            <td className="st">
              {progress >= 100 ? <span className="ok">Выполнено</span> : 'В процессе'}
            </td>
          </motion.tr>
        ))}
      </tbody>
    </table>
  );
}
