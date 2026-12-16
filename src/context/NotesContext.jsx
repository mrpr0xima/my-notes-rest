import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { request } from '../api.js';
import { isValidNote, CATEGORIES } from '../notes.js';

const NotesContext = createContext(null);
const THEME_KEY = 'my-notes-theme';

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'; }
    catch { return 'light'; }
  });
  const busy = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await request('', { signal: controller.signal });
        if (!Array.isArray(data)) throw new Error('Некоректна відповідь сервера');
        if (!controller.signal.aborted) {
          setNotes(data);
          setLoaded(true);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(`Не вдалося завантажити нотатки (${err.message}). Перевірте, чи запущено npm run server.`);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [reload]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* Тема діє до перезавантаження. */ }
  }, [theme]);

  // Стан змінюємо лише після успішної відповіді сервера.
  async function mutate(action) {
    if (busy.current || loading || !loaded) return false;
    busy.current = true;
    setSaving(true);
    setError('');
    try {
      await action();
      return true;
    } catch (err) {
      setError(`Не вдалося виконати дію (${err.message}). Перевірте сервер і повторіть спробу.`);
      return false;
    } finally {
      busy.current = false;
      setSaving(false);
    }
  }

  function addNote(title, text, category) {
    if (!isValidNote(title, text) || !CATEGORIES.includes(category)) return false;
    return mutate(async () => {
      const note = await request('', { method: 'POST', body: {
        id: crypto.randomUUID(), title: title.trim(), text: text.trim(), category,
        important: false, createdAt: new Date().toISOString(), deletedAt: null,
      }});
      setNotes(previous => [...previous, note]);
    });
  }

  function patchNote(id, changes) {
    return mutate(async () => {
      const updated = await request(`/${encodeURIComponent(id)}`, { method: 'PATCH', body: changes });
      setNotes(previous => previous.map(note => String(note.id) === String(id) ? updated : note));
    });
  }

  function editNote(id, title, text, category) {
    if (!isValidNote(title, text) || !CATEGORIES.includes(category)) return false;
    return patchNote(id, { title: title.trim(), text: text.trim(), category });
  }

  function toggleImportant(note) { return patchNote(note.id, { important: !note.important }); }
  function moveToTrash(id) {
    if (!window.confirm('Перемістити нотатку до кошика? Її можна буде відновити.')) return false;
    return patchNote(id, { deletedAt: new Date().toISOString() });
  }
  function restoreNote(id) { return patchNote(id, { deletedAt: null }); }
  function deleteNote(id) {
    if (!notes.some(note => String(note.id) === String(id) && note.deletedAt)) return false;
    if (!window.confirm('Остаточно видалити нотатку? Цю дію неможливо скасувати.')) return false;
    return mutate(async () => {
      await request(`/${encodeURIComponent(id)}`, { method: 'DELETE' });
      setNotes(previous => previous.filter(note => String(note.id) !== String(id)));
    });
  }

  const activeNotes = notes.filter(note => !note.deletedAt);
  const trashedNotes = notes.filter(note => note.deletedAt);
  return <NotesContext.Provider value={{ notes, activeNotes, trashedNotes, loading, loaded, saving, error,
    retry: () => { if (!busy.current) setReload(value => value + 1); },
    theme, toggleTheme: () => setTheme(value => value === 'light' ? 'dark' : 'light'),
    addNote, editNote, toggleImportant, moveToTrash, restoreNote, deleteNote,
  }}>{children}</NotesContext.Provider>;
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (!context) throw new Error('useNotes потребує NotesProvider');
  return context;
}
