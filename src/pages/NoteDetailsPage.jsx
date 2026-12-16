import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useNotes } from '../context/NotesContext.jsx';
import NoteItem from '../components/NoteItem.jsx';

export default function NoteDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notes } = useNotes();
  const note = notes.find(item => String(item.id) === id);
  return <section className="notes-section">
    <button className="secondary-button back-button" onClick={() => navigate(note?.deletedAt ? '/trash' : '/')}>← До {note?.deletedAt ? 'кошика' : 'нотаток'}</button>
    {note ? <NoteItem key={note.id} note={note} full /> : <><h2>Нотатку не знайдено</h2><p>Можливо, її остаточно видалено.</p><Link to="/">До всіх нотаток</Link></>}
  </section>;
}
