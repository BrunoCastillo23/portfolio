import React, { useState, useEffect } from 'react';
import { useLang } from '../context/LangContext';

// ── Icono sol ──────────────────────────────────────────
const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/>
    <line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/>
    <line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);

// ── Icono luna ─────────────────────────────────────────
const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

const ThemeToggle: React.FC = () => {
  const { lang } = useLang();
  const [dark, setDark] = useState(true);

  // Aplica el tema al montar
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const isDark = saved ? saved === 'dark' : true;
    setDark(isDark);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      aria-label={lang === 'es'
        ? (dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro')
        : (dark ? 'Switch to light mode' : 'Switch to dark mode')}
      title={lang === 'es' ? (dark ? 'Modo claro' : 'Modo oscuro') : (dark ? 'Light mode' : 'Dark mode')}
    >
      <span className={`theme-toggle__icon${dark ? ' active' : ''}`}><MoonIcon /></span>
      <span className={`theme-toggle__icon${!dark ? ' active' : ''}`}><SunIcon /></span>
    </button>
  );
};

export default ThemeToggle;
