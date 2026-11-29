import React, { useState } from 'react';
import { HelpCircle } from 'lucide-react';

export default function GlossaryTooltip({ term, explanation }) {
  const [open, setOpen] = useState(false);

  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className="inline-flex items-center gap-1 underline decoration-dotted decoration-shield-blue text-shield-blue font-semibold mx-0.5"
      >
        <span>{term}</span>
        <HelpCircle className="w-3.5 h-3.5 inline" />
      </button>
      {open && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 rounded-xl bg-lab-navy text-white text-xs p-3 shadow-xl z-30 leading-relaxed">
          <strong className="block text-teal-300 mb-0.5">{term}</strong>
          {explanation}
        </span>
      )}
    </span>
  );
}
