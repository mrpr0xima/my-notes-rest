import React from 'react';
import SearchBar from './SearchBar.jsx';
import NoteFilter from './NoteFilter.jsx';
import NoteSort from './NoteSort.jsx';
import CategorySelect from './CategorySelect.jsx';

export default function NoteToolbar({ search, setSearch, filter, setFilter, sort, setSort, category, setCategory }) {
  return <div className="toolbar">
    <SearchBar value={search} onChange={setSearch} />
    <NoteFilter value={filter} onChange={setFilter} />
    <CategorySelect id="filter-category" value={category} onChange={setCategory} all />
    <NoteSort value={sort} onChange={setSort} />
  </div>;
}
