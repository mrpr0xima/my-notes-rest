import React, { useState } from 'react';
import CategorySelect from './CategorySelect.jsx';
import { isValidNote } from '../notes.js';

export default function NoteForm({ onAdd, disabled }) {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [category, setCategory] = useState('Інше');
  const valid = isValidNote(title, text);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!valid || disabled) return;
    if (!await onAdd(title, text, category)) return;
    setTitle('');
    setText('');
    setCategory('Інше');
  }

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <label htmlFor="note-title">Заголовок</label>
      <input id="note-title" disabled={disabled} value={title} onChange={event => setTitle(event.target.value)} placeholder="Назва нотатки" required />
      <label htmlFor="note-text">Текст нотатки</label>
      <textarea id="note-text" disabled={disabled} value={text} onChange={event => setText(event.target.value)} placeholder="Напишіть щось..." rows={4} required />
      <CategorySelect id="new-category" value={category} onChange={setCategory} disabled={disabled} />
      <p className="form-hint">Заповніть заголовок і текст нотатки.</p>
      <button className="add-button" type="submit" disabled={!valid || disabled}>Додати нотатку</button>
    </form>
  );
}
