import { NavLink } from 'react-router-dom';

export function Header() {
  return (
    <header className="title">
      <b>Трекер привычек</b>
      <nav aria-label="Разделы">
        <NavLink to="/" end>Главная</NavLink>
        <NavLink to="/habits">Привычки</NavLink>
        <NavLink to="/stats">Статистика</NavLink>
      </nav>
    </header>
  );
}
