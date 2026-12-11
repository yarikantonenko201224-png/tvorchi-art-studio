'use client';

import { pickShift } from './WinterPicker';

export default function WinterShiftButton({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <button type="button" className="wc-ticket-btn" onClick={() => pickShift(id)}>
      {children}
    </button>
  );
}
