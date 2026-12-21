import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HabitButton } from '../components/HabitButton';

export function HomePage() {
  const navigate = useNavigate();
  return (
    <div className="page">
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Трекер привычек</motion.h1>
      <p>Выберите привычку в таблице, чтобы отметить прогресс или изменить название. Каждый шаг добавляет 10%.</p>
      <HabitButton className="btn" data-act="go" onClick={() => navigate('/habits')}>
        Перейти к привычкам
      </HabitButton>
      <div className="sec">
        <Link to="/habits">Привычки<span>таблица</span></Link>
        <Link to="/stats">Статистика<span>итоги</span></Link>
      </div>
    </div>
  );
}
