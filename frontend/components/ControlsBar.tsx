'use client';

export default function ControlsBar() {
  return (
    <div className="flex gap-2 border-b p-2">
      <button className="border px-2">Quick</button>
      <button className="border px-2">Standard</button>
      <button className="border px-2">Deep</button>
    </div>
  );
}
