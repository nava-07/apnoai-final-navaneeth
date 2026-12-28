import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessConfig.js';

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Welcome to Brew & Bloom"
      className="relative min-h-[92vh] sm:min-h-screen w-full flex items-end overflow-hidden bg-espresso-950"
    >
      {/* Background photograph */}
      <img
        src={BUSINESS_INFO.heroImage}
        alt="Freshly brewed specialty coffee on a warm wooden café table at Brew & Bloom"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        fetchpriority="high"
      />

      {/* Restrained editorial gradient scrim for crisp legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-espresso-950/90 via-espresso-950/45 to-espresso-950/25"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 pb-16 sm:pb-24 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.26em] text-cream-200 font-medium mb-4">
            {BUSINESS_INFO.tagline}
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold text-cream-50 leading-[1.04] tracking-tight text-balance">
            {BUSINESS_INFO.heroHeadline}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-cream-100/90 leading-relaxed max-w-xl">
            {BUSINESS_INFO.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-cream-50 text-espresso-950 text-sm font-medium hover:bg-cream-200 transition-colors"
            >
              Explore Menu
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#reserve"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-cream-200/70 text-cream-50 text-sm font-medium hover:bg-cream-50/15 transition-colors"
            >
              Reserve a Table
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
