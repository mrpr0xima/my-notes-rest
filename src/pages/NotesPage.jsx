import React, { useState } from 'react';
import { useNotes } from '../context/NotesContext.jsx';
import NoteForm from '../components/NoteForm.jsx';
import NoteList from '../components/NoteList.jsx';
import NoteStats from '../components/NoteStats.jsx';
import NoteToolbar from '../components/NoteToolbar.jsx';
import { getVisibleNotes } from '../notes.js';

export default function NotesPage({ trash = false }) {
  const { activeNotes, trashedNotes, addNote, loading, saving } = useNotes();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('newest');
  const notes = trash ? trashedNotes : activeNotes;
  const visible = getVisibleNotes(notes, search, filter, sort, category);
  return <>
    <NoteStats total={notes.length} important={notes.filter(note => note.important).length} />
    {!trash && <section className="form-section"><h2>Нова нотатка</h2><NoteForm onAdd={addNote} disabled={saving || loading} /></section>}
    <section className="notes-section">
      <h2>{trash ? 'Кошик' : 'Нотатки'}</h2>
      {trash && <p>Відновіть потрібні нотатки або видаліть їх остаточно.</p>}
      <NoteToolbar {...{ search, setSearch, filter, setFilter, sort, setSort, category, setCategory }} />
      <p className="results-count" aria-live="polite">Показано: {visible.length} з {notes.length}</p>
      <NoteList notes={visible} hasNotes={notes.length > 0} trash={trash} />
    </section>
  </>;
}
