import React from 'react';
import NoteItem from './NoteItem.jsx';

export default function NoteList({ notes, hasNotes, trash = false }) {
  if (!notes.length) return <p className="empty">{hasNotes ? 'За заданими умовами нотаток не знайдено.' : trash ? 'Кошик порожній.' : 'Нотаток поки немає. Створіть першу!'}</p>;
  return <ul className="note-list">{notes.map(note => <li key={note.id}><NoteItem note={note} /></li>)}</ul>;
}
