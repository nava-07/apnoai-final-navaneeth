import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/businessConfig.js';

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-20 sm:py-28 bg-cream-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.24em] text-olive-600 font-medium mb-2.5">
            Good to Know
          </p>
          <h2
            id="faq-heading"
            className="font-serif text-4xl sm:text-5xl font-semibold text-espresso-950"
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-cream-200 border-y border-cream-200">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-serif text-2xl font-semibold text-espresso-950">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-olive-600 flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-6 text-sm sm:text-base text-espresso-600 leading-relaxed max-w-3xl"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
