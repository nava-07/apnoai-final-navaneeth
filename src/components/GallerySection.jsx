import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/businessConfig.js';

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const currentImage = isOpen ? GALLERY_IMAGES[activeIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-20 sm:py-28 bg-cream-100/70 border-y border-cream-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.24em] text-olive-600 font-medium mb-2.5">
            Gallery
          </p>
          <h2
            id="gallery-heading"
            className="font-serif text-4xl sm:text-5xl font-semibold text-espresso-950 leading-tight"
          >
            Moments at Brew &amp; Bloom
          </h2>
          <p className="mt-3 text-espresso-600 text-base">
            Select any photograph to view it in full screen.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_IMAGES.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open full preview of ${photo.title}`}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-cream-200 text-left focus-visible:ring-2 focus-visible:ring-olive-600"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <span className="text-[11px] uppercase tracking-[0.2em] text-cream-200">
                  {photo.category}
                </span>
                <span className="font-serif text-xl text-cream-50 font-semibold">
                  {photo.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {currentImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentImage.title}
          className="fixed inset-0 z-50 bg-espresso-950/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close image preview"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-cream-50/10 text-cream-50 hover:bg-cream-50/20 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
              );
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-cream-50/10 text-cream-50 hover:bg-cream-50/20 flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <figure
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentImage.src}
              alt={currentImage.alt}
              className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            <figcaption className="mt-4 text-center">
              <p className="font-serif text-2xl text-cream-50">{currentImage.title}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-cream-200/80 mt-1">
                {currentImage.category} · {activeIndex + 1} / {GALLERY_IMAGES.length}
              </p>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-cream-50/10 text-cream-50 hover:bg-cream-50/20 flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
