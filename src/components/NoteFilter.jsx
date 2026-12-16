import React from 'react';

export default function NoteFilter({ value, onChange }) {
  return (
    <div className="control">
      <label htmlFor="note-filter">Важливість</label>
      <select id="note-filter" value={value} onChange={event => onChange(event.target.value)}>
        <option value="all">Усі</option>
        <option value="important">Важливі</option>
        <option value="regular">Звичайні</option>
      </select>
    </div>
  );
}
