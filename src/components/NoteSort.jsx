import React from 'react';

export default function NoteSort({ value, onChange }) {
  return (
    <div className="control">
      <label htmlFor="note-sort">Сортування</label>
      <select id="note-sort" value={value} onChange={event => onChange(event.target.value)}>
        <option value="newest">Спочатку нові</option>
        <option value="oldest">Спочатку старі</option>
        <option value="title-asc">За назвою (А–Я)</option>
        <option value="title-desc">За назвою (Я–А)</option>
      </select>
    </div>
  );
}
