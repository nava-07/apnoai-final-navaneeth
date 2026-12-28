import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled || mobileOpen
          ? 'bg-cream-50/95 backdrop-blur-md border-b border-cream-200/90 shadow-sm'
          : 'bg-gradient-to-b from-espresso-950/60 via-espresso-950/25 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={handleLinkClick}
          aria-label="Brew & Bloom home"
          className="flex-shrink-0 rounded-md"
        >
          <Logo light={!isScrolled && !mobileOpen} />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  isScrolled
                    ? isActive
                      ? 'text-espresso-950'
                      : 'text-espresso-600 hover:text-espresso-950'
                    : isActive
                    ? 'text-cream-50'
                    : 'text-cream-100/85 hover:text-cream-50'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] ${
                      isScrolled ? 'bg-olive-600' : 'bg-cream-200'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#reserve"
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
              isScrolled
                ? 'bg-espresso-900 text-cream-50 hover:bg-olive-700'
                : 'bg-cream-50 text-espresso-950 hover:bg-cream-200'
            }`}
          >
            Reserve a Table
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
            isScrolled || mobileOpen
              ? 'text-espresso-900 hover:bg-cream-100'
              : 'text-cream-50 hover:bg-white/15'
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden bg-cream-50 border-b border-cream-200 px-4 pt-2 pb-6 shadow-elevated"
        >
          <ul className="flex flex-col divide-y divide-cream-200/70">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={handleLinkClick}
                    className={`block py-3.5 text-base font-medium transition-colors ${
                      isActive ? 'text-olive-700' : 'text-espresso-800 hover:text-espresso-950'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#reserve"
            onClick={handleLinkClick}
            className="mt-4 block w-full text-center px-5 py-3 rounded-full bg-espresso-900 text-cream-50 text-sm font-medium hover:bg-olive-700 transition-colors"
          >
            Reserve a Table
          </a>
        </nav>
      )}
    </header>
  );
}
