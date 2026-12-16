import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { NotesProvider, useNotes } from './context/NotesContext.jsx';
import NotesPage from './pages/NotesPage.jsx';
import NoteDetailsPage from './pages/NoteDetailsPage.jsx';

function Layout() {
  const { theme, toggleTheme, trashedNotes, loading, loaded, saving, error, retry } = useNotes();
  const { pathname } = useLocation();
  return <>
    <header className="header"><div className="container">
      <h1>Мої нотатки</h1><p>Записуйте думки, ідеї та важливі справи.</p>
      <nav className="navigation" aria-label="Головна навігація">
        <Link to="/" aria-current={pathname === '/' ? 'page' : undefined}>Нотатки</Link>
        <Link to="/trash" aria-current={pathname === '/trash' ? 'page' : undefined}>Кошик ({trashedNotes.length})</Link>
        <button className="secondary-button theme-button" onClick={toggleTheme} aria-pressed={theme === 'dark'}>{theme === 'dark' ? '☀ Світла тема' : '☾ Темна тема'}</button>
      </nav>
    </div></header>
    <main className="container">
      {error && <div className="storage-error" role="alert"><p>{error}</p><button className="secondary-button" disabled={loading || saving} onClick={retry}>Оновити дані з сервера</button></div>}
      {loading && <p className="loading" role="status"><span className="spinner" /> Завантаження нотаток…</p>}
      {saving && <p className="loading" role="status"><span className="spinner" /> Збереження змін…</p>}
      {loaded && <Routes>
        <Route path="/" element={<NotesPage key="active" />} />
        <Route path="/notes/:id" element={<NoteDetailsPage />} />
        <Route path="/trash" element={<NotesPage key="trash" trash />} />
        <Route path="*" element={<section className="notes-section"><h2>Сторінку не знайдено</h2><Link to="/">На головну</Link></section>} />
      </Routes>}
    </main>
  </>;
}

export default function App() {
  return <BrowserRouter><NotesProvider><Layout /></NotesProvider></BrowserRouter>;
}
