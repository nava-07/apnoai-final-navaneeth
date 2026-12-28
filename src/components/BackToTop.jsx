import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-5 right-5 z-30 w-11 h-11 rounded-full bg-espresso-900 text-cream-50 border border-cream-200/20 shadow-elevated flex items-center justify-center hover:bg-olive-700 transition-colors"
    >
      <ArrowUp className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
