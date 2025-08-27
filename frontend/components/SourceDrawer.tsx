'use client';

export interface Source {
  id: string;
  title: string;
  url: string;
  snippet?: string;
}

export default function SourceDrawer({ sources }: { sources: Source[] }) {
  return (
    <aside className="border-l p-4 w-80 overflow-y-auto">
      <h2 className="font-bold mb-2">Sources</h2>
      <ul className="space-y-4">
        {sources.map((s) => (
          <li key={s.id}>
            <a href={s.url} target="_blank" rel="noreferrer" className="text-blue-600 underline">
              {s.title}
            </a>
            {s.snippet && <p className="text-sm text-gray-600">{s.snippet}</p>}
          </li>
        ))}
      </ul>
    </aside>
  );
}
