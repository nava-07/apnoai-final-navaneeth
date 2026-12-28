import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md"
    >
      <div
        className={`flex items-start gap-3 px-4 py-3.5 rounded-2xl shadow-elevated border text-sm ${
          isError
            ? 'bg-espresso-950 text-cream-50 border-amber-500/40'
            : 'bg-espresso-950 text-cream-50 border-olive-500/40'
        }`}
      >
        {isError ? (
          <Info className="w-4 h-4 text-amber-300 mt-0.5 flex-shrink-0" aria-hidden="true" />
        ) : (
          <CheckCircle2 className="w-4 h-4 text-olive-100 mt-0.5 flex-shrink-0" aria-hidden="true" />
        )}
        <p className="flex-1 leading-snug">{toast.message}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="text-cream-200/70 hover:text-cream-50 p-0.5 rounded"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
