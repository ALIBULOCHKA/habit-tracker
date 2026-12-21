import { motion } from 'framer-motion';
import { useHabits } from '../state/HabitsContext';
import { ProgressRing } from '../components/ProgressRing';

export function StatsPage() {
  const { count, completed, average, best, streak } = useHabits().stats;
  const rows = [
    { label: 'Всего привычек', value: count },
    { label: 'Выполнено', value: completed },
    { label: 'Средний прогресс', value: average + '%' },
    { label: 'Лучшая привычка', value: best ? best.name : '—' },
    { label: 'Серия успехов', value: (
      <>
        <span className="sbar" aria-hidden="true"><i style={{ width: streak * 10 + '%' }} /></span>
        {streak} / 10
      </>
    ) },
  ];
  return (
    <div className="page">
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Статистика</motion.h1>
      <div className="stg">
        <ProgressRing progress={average} />
        <div className="kv">
          {rows.map(({ label, value }) => (
            <div key={label}><span>{label}</span><b>{value}</b></div>
          ))}
        </div>
      </div>
    </div>
  );
}
