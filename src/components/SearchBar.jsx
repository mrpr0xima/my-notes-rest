import React from 'react';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="control search-control">
      <label htmlFor="note-search">Пошук</label>
      <div className="search-row">
        <input id="note-search" type="search" value={value} onChange={event => onChange(event.target.value)} placeholder="Заголовок або текст…" />
        {value && <button type="button" className="secondary-button clear-button" onClick={() => onChange('')} aria-label="Очистити пошук">×</button>}
      </div>
    </div>
  );
}
