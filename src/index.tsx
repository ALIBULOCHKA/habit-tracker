import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/cyrillic-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/cyrillic-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/cyrillic-600.css';
import './global.scss';
import App from './App';

// Ранее сохранённые ссылки на разделы HTML-версии.
const oldPath = window.location.hash.match(/^#\/(home|habits|stats)\/?$/);
if (oldPath) window.history.replaceState(null, '', oldPath[1] === 'home' ? '/' : '/' + oldPath[1]);

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
