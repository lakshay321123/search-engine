'use client';
import { useEffect, useRef } from 'react';

export default function AnswerStream({ content }: { content: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [content]);

  return (
    <div ref={ref} className="prose max-h-96 overflow-y-auto border p-4">
      {content}
    </div>
  );
}
