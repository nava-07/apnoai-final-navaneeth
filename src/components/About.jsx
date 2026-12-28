import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Wheat, Leaf } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessConfig.js';

const PILLARS = [
  {
    icon: Coffee,
    title: 'Small-Batch Roasting',
    description:
      'Beans sourced from Indian estates and brewed thoughtfully for clarity, sweetness, and balance.',
  },
  {
    icon: Wheat,
    title: 'Morning Bakehouse',
    description:
      'Laminated pastries and naturally leavened sourdough shaped daily using simple, unhurried methods.',
  },
  {
    icon: Leaf,
    title: 'Seasonal Pantry',
    description:
      'Whole spices, regional produce, and honest ingredients chosen for flavour rather than shortcuts.',
  },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 sm:py-28 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial imagery */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-cream-200 shadow-soft">
              <img
                src={BUSINESS_INFO.aboutImage}
                alt="Sunlit interior of Brew & Bloom café with timber tables and warm seating"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-8 -right-6 w-48 aspect-square rounded-2xl overflow-hidden border-4 border-cream-50 shadow-elevated bg-cream-200">
              <img
                src={BUSINESS_INFO.aboutDetailImage}
                alt="Freshly baked artisan sourdough loaves resting on a wooden board"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Brand story */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 lg:pl-4"
          >
            <p className="text-xs uppercase tracking-[0.24em] text-olive-600 font-medium mb-3">
              Our Story
            </p>
            <h2
              id="about-heading"
              className="font-serif text-4xl sm:text-5xl font-semibold text-espresso-950 leading-[1.1] text-balance"
            >
              A quiet corner built around coffee, grain, and conversation.
            </h2>

            <p className="mt-6 text-espresso-600 leading-relaxed text-base">
              Brew &amp; Bloom was imagined as a neighborhood café where mornings unfold without
              rush. From the aroma of freshly ground beans to the crackle of warm sourdough pulled
              from the oven, every detail is designed to feel welcoming and unpretentious.
            </p>
            <p className="mt-4 text-espresso-600 leading-relaxed text-base">
              We focus on transparent sourcing, careful preparation, and a calm dining room — whether
              you are stopping in for a quick pour-over, catching up over brunch, or lingering with
              a book.
            </p>

            {/* Craft pillars */}
            <div className="mt-10 grid sm:grid-cols-3 gap-6 pt-8 border-t border-cream-200">
              {PILLARS.map(({ icon: Icon, title, description }) => (
                <div key={title}>
                  <Icon className="w-5 h-5 text-olive-600 mb-3" strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="font-serif text-xl font-semibold text-espresso-950">{title}</h3>
                  <p className="mt-1.5 text-sm text-espresso-600 leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
