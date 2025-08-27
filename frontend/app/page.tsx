'use client';
import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import AnswerStream from '../components/AnswerStream';
import SourceDrawer, { Source } from '../components/SourceDrawer';
import ControlsBar from '../components/ControlsBar';

export default function Page() {
  const [answer, setAnswer] = useState('');
  const [sources] = useState<Source[]>([]);

  return (
    <main className="flex">
      <div className="flex-1 space-y-4">
        <ControlsBar />
        <SearchBar onSearch={(q) => setAnswer(`Searching for: ${q}`)} />
        <AnswerStream content={answer} />
      </div>
      <SourceDrawer sources={sources} />
    </main>
  );
}
