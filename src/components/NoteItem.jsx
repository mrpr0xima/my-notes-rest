import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import NoteEditForm from './NoteEditForm.jsx';
import { useNotes } from '../context/NotesContext.jsx';

export default function NoteItem({ note, full = false }) {
  const [isEditing, setIsEditing] = useState(false);
  const { editNote, moveToTrash, toggleImportant, restoreNote, deleteNote, saving, loading } = useNotes();
  const disabled = saving || loading;
  const trashed = Boolean(note.deletedAt);
  async function save(id, title, text, category) {
    if (await editNote(id, title, text, category)) setIsEditing(false);
  }
  return (
    <article className={`note ${note.important ? 'important' : ''}`}>
      <div className="note-meta">
        <span className="category-label">{note.category || 'Інше'}</span>
        {note.important && <strong className="important-label">★ Важлива нотатка</strong>}
        {note.createdAt ? <time dateTime={note.createdAt}>Створено: {new Date(note.createdAt).toLocaleString('uk-UA', { dateStyle: 'medium', timeStyle: 'short' })}</time> : <span>Дата створення невідома</span>}
        {trashed && <time dateTime={note.deletedAt}>У кошику з: {new Date(note.deletedAt).toLocaleString('uk-UA')}</time>}
      </div>
      {isEditing && !trashed ? (
        <NoteEditForm note={note} onSave={save} disabled={disabled} onCancel={() => setIsEditing(false)} />
      ) : <>
        {full ? <h2 className="note-title">{note.title}</h2> : <h3 className="note-title"><Link to={`/notes/${encodeURIComponent(note.id)}`}>{note.title}</Link></h3>}
        <p className={`note-text ${full ? '' : 'note-preview'}`}>{note.text}</p>
        <div className="actions">
          {!full && <Link className="secondary-button action-link" to={`/notes/${encodeURIComponent(note.id)}`}>Переглянути</Link>}
          {trashed ? <>
            <button className="add-button" disabled={disabled} onClick={() => restoreNote(note.id)}>Відновити</button>
            <button className="delete-button" disabled={disabled} onClick={() => deleteNote(note.id)}>Видалити остаточно</button>
          </> : <>
            <button className="important-button" disabled={disabled} aria-pressed={Boolean(note.important)} onClick={() => toggleImportant(note)}>{note.important ? '★ Важлива' : '☆ Важливо'}</button>
            <button className="secondary-button" disabled={disabled} onClick={() => setIsEditing(true)}>Редагувати</button>
            <button className="delete-button" disabled={disabled} onClick={() => moveToTrash(note.id)}>До кошика</button>
          </>}
        </div>
      </>}
    </article>
  );
}
