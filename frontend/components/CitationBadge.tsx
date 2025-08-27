'use client';

export default function CitationBadge({ index, onClick }: { index: number; onClick?: () => void }) {
  return (
    <sup
      onClick={onClick}
      className="cursor-pointer text-blue-600"
    >
      [{index}]
    </sup>
  );
}
