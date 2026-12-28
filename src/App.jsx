import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import SignatureSection from './components/SignatureSection.jsx';
import MenuSection from './components/MenuSection.jsx';
import GallerySection from './components/GallerySection.jsx';
import ReservationSection from './components/ReservationSection.jsx';
import ReviewsSection from './components/ReviewsSection.jsx';
import FaqSection from './components/FaqSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import BackToTop from './components/BackToTop.jsx';
import Toast from './components/Toast.jsx';

const OBSERVED_SECTIONS = ['home', 'about', 'menu', 'gallery', 'reserve', 'faq', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(null), 4000);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Track active navigation link while scrolling
  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-cream-50 text-espresso-900">
        <a
          href="#menu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-espresso-950 focus:text-cream-50 focus:text-sm"
        >
          Skip to menu
        </a>

        <Navbar activeSection={activeSection} />

        <main className="flex-1">
          <Hero />
          <About />
          <SignatureSection />
          <MenuSection />
          <GallerySection />
          <ReservationSection onNotify={notify} />
          <ReviewsSection />
          <FaqSection />
          <ContactSection onNotify={notify} />
        </main>

        <Footer />
        <BackToTop />
        <Toast toast={toast} onClose={() => setToast(null)} />
      </div>
    </MotionConfig>
  );
}
