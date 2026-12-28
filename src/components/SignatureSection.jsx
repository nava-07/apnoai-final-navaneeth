import React from 'react';
import { motion } from 'framer-motion';
import { SIGNATURE_PRODUCTS } from '../data/businessConfig.js';

export default function SignatureSection() {
  return (
    <section
      aria-labelledby="signature-heading"
      className="py-20 sm:py-24 bg-cream-100/70 border-y border-cream-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-olive-600 font-medium mb-2.5">
              From the Counter
            </p>
            <h2
              id="signature-heading"
              className="font-serif text-4xl sm:text-5xl font-semibold text-espresso-950 leading-tight"
            >
              House Signatures
            </h2>
          </div>
          <a
            href="#menu"
            className="text-sm font-medium text-espresso-800 border-b border-espresso-800/40 hover:border-espresso-950 hover:text-espresso-950 pb-0.5 self-start md:self-auto transition-colors"
          >
            View full menu
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SIGNATURE_PRODUCTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-cream-200 mb-5">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[11px] uppercase tracking-[0.2em] text-olive-600 font-medium">
                  {item.label}
                </span>
                <span className="text-sm font-semibold text-espresso-900">{item.price}</span>
              </div>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-espresso-950">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-espresso-600 leading-relaxed">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
