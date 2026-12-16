import React from 'react';

export default function NoteStats({ total, important }) {
  return (
    <section className="stats" aria-label="Статистика нотаток" aria-live="polite">
      <div className="stat"><span>Усього нотаток</span><strong>{total}</strong></div>
      <div className="stat stat-important"><span>Важливі нотатки</span><strong>{important}</strong></div>
    </section>
  );
}
