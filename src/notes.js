export const CATEGORIES = ['Навчання', 'Робота', 'Особисте', 'Інше'];

export function isValidNote(title, text) {
  return Boolean(title.trim() && text.trim());
}

export function getVisibleNotes(notes, search, filter, sort, category = 'all') {
  const query = search.trim().toLocaleLowerCase('uk-UA');
  return notes
    .filter(note => note.title.toLocaleLowerCase('uk-UA').includes(query)
      || note.text.toLocaleLowerCase('uk-UA').includes(query))
    .filter(note => filter === 'all' || (filter === 'important' ? note.important : !note.important))
    .filter(note => category === 'all' || note.category === category)
    .sort((a, b) => {
      if (sort === 'title-asc') return a.title.localeCompare(b.title, 'uk-UA', { sensitivity: 'base' });
      if (sort === 'title-desc') return b.title.localeCompare(a.title, 'uk-UA', { sensitivity: 'base' });
      // Записи без відомої дати завжди в кінці.
      if (!a.createdAt || !b.createdAt) return Number(!a.createdAt) - Number(!b.createdAt);
      const difference = Date.parse(a.createdAt) - Date.parse(b.createdAt);
      return sort === 'oldest' ? difference : -difference;
    });
}
