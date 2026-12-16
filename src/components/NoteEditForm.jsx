import React, { useState, useId } from 'react';
import CategorySelect from './CategorySelect.jsx';
import { isValidNote } from '../notes.js';

export default function NoteEditForm({ note, onSave, onCancel, disabled }) {
  const [title, setTitle] = useState(note.title);
  const [text, setText] = useState(note.text);
  const [category, setCategory] = useState(note.category || 'Інше');
  const id = useId();
  const valid = isValidNote(title, text);

  async function handleSubmit(event) {
    event.preventDefault();
    if (valid && !disabled) await onSave(note.id, title, text, category);
  }

  return (
    <form className="note-form edit-form" onSubmit={handleSubmit}>
      <label htmlFor={`${id}-title`}>Заголовок</label>
      <input id={`${id}-title`} autoFocus disabled={disabled} value={title} onChange={event => setTitle(event.target.value)} required />
      <label htmlFor={`${id}-text`}>Текст нотатки</label>
      <textarea id={`${id}-text`} disabled={disabled} value={text} onChange={event => setText(event.target.value)} rows={4} required />
      <CategorySelect id={`${id}-category`} value={category} onChange={setCategory} disabled={disabled} />
      {!valid && <p className="form-hint">Заголовок і текст не можуть бути порожніми.</p>}
      <div className="actions">
        <button className="add-button" type="submit" disabled={!valid || disabled}>Зберегти</button>
        <button className="secondary-button" type="button" disabled={disabled} onClick={onCancel}>Скасувати</button>
      </div>
    </form>
  );
}
