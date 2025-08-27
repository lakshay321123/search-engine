'use client';
import { useState } from 'react';

export default function SearchBar({ onSearch }: { onSearch: (q: string) => void }) {
  const [query, setQuery] = useState('');

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(query);
      }}
      className="flex gap-2"
    >
      <input
        aria-label="Search query"
        className="flex-1 border p-2"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Ask anything"
      />
      <button type="submit" className="border px-4">Go</button>
    </form>
  );
}
