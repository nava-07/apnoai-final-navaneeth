import React, { useState } from 'react';
import { Instagram, Facebook, X } from 'lucide-react';
import Logo from './Logo.jsx';
import { BUSINESS_INFO } from '../data/businessConfig.js';

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="bg-espresso-950 text-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-cream-200/15">
          {/* Brand */}
          <div>
            <a href="#home" aria-label="Brew & Bloom home" className="inline-block">
              <Logo light />
            </a>
            <p className="mt-4 text-sm text-cream-200/75 leading-relaxed max-w-xs">
              Specialty coffee, slow-fermented sourdough, and warm hospitality crafted for everyday
              moments.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-cream-200/20 flex items-center justify-center text-cream-200 hover:bg-cream-50/10 hover:text-cream-50 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_INFO.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-cream-200/20 flex items-center justify-center text-cream-200 hover:bg-cream-50/10 hover:text-cream-50 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs font-sans uppercase tracking-[0.2em] text-cream-300 font-semibold mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-cream-200/80">
              <li><a href="#home" className="hover:text-cream-50 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-cream-50 transition-colors">About Us</a></li>
              <li><a href="#menu" className="hover:text-cream-50 transition-colors">Menu</a></li>
              <li><a href="#gallery" className="hover:text-cream-50 transition-colors">Gallery</a></li>
              <li><a href="#reserve" className="hover:text-cream-50 transition-colors">Reserve a Table</a></li>
              <li><a href="#faq" className="hover:text-cream-50 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-sans uppercase tracking-[0.2em] text-cream-300 font-semibold mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-cream-200/80">
              <li>{BUSINESS_INFO.address}</li>
              <li>
                <a href={BUSINESS_INFO.phoneHref} className="hover:text-cream-50 transition-colors">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-cream-50 break-all transition-colors">
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-xs font-sans uppercase tracking-[0.2em] text-cream-300 font-semibold mb-4">
              Hours
            </h3>
            <ul className="space-y-2.5 text-sm text-cream-200/80">
              {BUSINESS_INFO.hours.map((h) => (
                <li key={h.day}>
                  <span className="block text-cream-100 font-medium">{h.day}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-200/70">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
            <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="underline underline-offset-2 hover:text-cream-50 transition-colors"
            >
              Privacy Information
            </button>
          </div>
          <p className="text-center sm:text-right">{BUSINESS_INFO.developerCredit}</p>
        </div>
      </div>

      {/* Privacy Notice Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Privacy Information"
          className="fixed inset-0 z-50 bg-espresso-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="bg-cream-50 text-espresso-900 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-elevated relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              aria-label="Close privacy information"
              className="absolute top-4 right-4 text-espresso-600 hover:text-espresso-950 p-1 rounded"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-serif text-3xl font-semibold text-espresso-950 mb-3">
              Privacy Information
            </h3>
            <p className="text-sm text-espresso-700 leading-relaxed mb-3">
              This website is a demonstration business project built for the ApnoAI Web Development
              Internship. When Formspree endpoints are configured by the site owner, enquiry details
              (name, email, phone, and message) are used solely to respond to table reservations or
              customer questions.
            </p>
            <p className="text-sm text-espresso-700 leading-relaxed">
              No payment information is collected on this website, and no reservation is confirmed
              until the café team replies directly.
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
