import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { HabitsProvider, useHabits } from './state/HabitsContext';
import { Header } from './components/Header';
import { Splash } from './components/Splash';
import { HomePage } from './pages/HomePage';
import { HabitsPage } from './pages/HabitsPage';
import { StatsPage } from './pages/StatsPage';

function Content() {
  const { loading, error, loadError, retry } = useHabits();
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const section = pathname === '/stats' ? 'Статистика' : pathname === '/habits' ? 'Привычки' : 'Главная';
    document.title = section + ' — Трекер привычек';
  }, [pathname]);

  if (pathname !== '/' && loading) return <p className="api-message" role="status">Загрузка привычек…</p>;
  if (pathname !== '/' && loadError) return (
    <div className="api-message" role="alert">
      Не удалось загрузить список привычек.
      <button className="btn" onClick={retry}>Повторить</button>
    </div>
  );
  return (
    <>
      {error && <div role="alert" className="api-message">{error}</div>}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/habits" element={<HabitsPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

function Pages() {
  const { pathname } = useLocation();
  return (
    <>
      <Header />
      <main id="app" className="enter" key={pathname}><Content /></main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <HabitsProvider>
          <Splash />
          <Pages />
        </HabitsProvider>
      </MotionConfig>
    </BrowserRouter>
  );
}
