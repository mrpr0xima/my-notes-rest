import React from 'react';
import { CATEGORIES } from '../notes.js';

export default function CategorySelect({ id, value, onChange, all = false, disabled = false }) {
  return <div className="control category-control">
    <label htmlFor={id}>Категорія</label>
    <select id={id} value={value} disabled={disabled} onChange={event => onChange(event.target.value)}>
      {all && <option value="all">Усі категорії</option>}
      {CATEGORIES.map(category => <option key={category} value={category}>{category}</option>)}
    </select>
  </div>;
}
