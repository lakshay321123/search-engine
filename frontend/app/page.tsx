'use client';
import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import AnswerStream from '../components/AnswerStream';
import SourceDrawer, { Source } from '../components/SourceDrawer';
import ControlsBar from '../components/ControlsBar';

export default function Page() {
  const [answer, setAnswer] = useState('');
  const [sources, setSources] = useState<Source[]>([]);

  const handleSearch = async (q: string) => {
    setAnswer('');
    setSources([]);
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/ask`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q }),
      },
    );
    const reader = res.body?.getReader();
    if (!reader) return;
    const decoder = new TextDecoder();
    let buffer = '';
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const parts = buffer.split('\n\n');
      buffer = parts.pop() || '';
      for (const part of parts) {
        if (part.startsWith('data: ')) {
          const data = JSON.parse(part.slice(6));
          if (data.event === 'token') {
            setAnswer((prev) => prev + data.text);
          } else if (data.event === 'cite') {
            setSources((prev) => [...prev, data]);
          }
        }
      }
    }
  };

  return (
    <main className="flex">
      <div className="flex-1 space-y-4">
        <ControlsBar />
        <SearchBar onSearch={handleSearch} />
        <AnswerStream content={answer} />
      </div>
      <SourceDrawer sources={sources} />
    </main>
  );
}
