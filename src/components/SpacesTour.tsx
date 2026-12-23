import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CAFE_INFO, CAFE_PHOTOS, type CafePhoto } from '../data/cafeData';

const GALLERY_ROWS: (1 | 2 | 3)[] = [1, 2, 3];

export const SpacesTour: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activePhoto = activeIndex !== null ? CAFE_PHOTOS[activeIndex] : null;

  const handleClose = useCallback(() => setActiveIndex(null), []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + CAFE_PHOTOS.length) % CAFE_PHOTOS.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % CAFE_PHOTOS.length));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  // Mobile ordering: 3 full-width landscapes paired cleanly with 4 two-up portrait pairs (zero orphans)
  const landscapes = CAFE_PHOTOS.filter((p) => p.aspectRatio > 1.2);
  const portraits = CAFE_PHOTOS.filter((p) => p.aspectRatio <= 1.2);
  const mobileOrdered: CafePhoto[] = [
    landscapes[0],
    portraits[0],
    portraits[1],
    landscapes[1],
    portraits[2],
    portraits[3],
    landscapes[2],
    portraits[4],
    portraits[5],
    portraits[6],
    portraits[7],
  ].filter(Boolean);

  const renderTile = (photo: CafePhoto, idx: number, extraClassName = '', style?: React.CSSProperties) => {
    const globalIndex = CAFE_PHOTOS.findIndex((p) => p.id === photo.id);
    return (
      <motion.button
        key={photo.id}
        type="button"
        onClick={() => setActiveIndex(globalIndex)}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          duration: 0.65,
          delay: Math.min(idx * 0.06, 0.3),
          ease: [0.22, 1, 0.36, 1],
        }}
        style={style}
        aria-label={`View ${photo.caption}`}
        className={`group relative overflow-hidden bg-beverages-bg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-deep focus-visible:ring-offset-2 focus-visible:ring-offset-alabaster ${extraClassName}`}
      >
        <img
          src={photo.image}
          alt={photo.alt}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-ceramic group-hover:scale-[1.045]"
        />
        {/* Subtle editorial caption scrim revealed on hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/15 to-transparent opacity-0 transition-opacity duration-500 ease-ceramic group-hover:opacity-100" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 translate-y-2 opacity-0 transition-all duration-500 ease-ceramic group-hover:translate-y-0 group-hover:opacity-100">
          <div>
            <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-bronze-light">
              {photo.category}
            </p>
            <p className="font-serif text-[19px] leading-tight text-ink-cream mt-0.5">
              {photo.caption}
            </p>
          </div>
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-cream/40 text-ink-cream">
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" />
          </span>
        </div>
      </motion.button>
    );
  };

  return (
    <section
      id="spaces"
      className="relative bg-alabaster py-24 md:py-32 scroll-mt-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-8 bg-terracotta" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-[0.24em] uppercase text-terracotta-deep">
                Inside The Loma
              </span>
            </div>
            <h2 className="font-serif font-normal text-ink-dark leading-[1.06] text-[clamp(2.2rem,4.4vw,3.6rem)]">
              Find your <em className="italic text-sage">corner</em> of The Loma.
            </h2>
          </div>

          <a
            href={CAFE_INFO.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-espresso/20 px-5 py-2.5 text-[11.5px] font-medium tracking-[0.1em] uppercase text-espresso transition-colors hover:border-terracotta-deep hover:text-terracotta-deep"
          >
            <span>More Photos on Google Maps</span>
            <ArrowUpRight className="h-4 w-4 stroke-[1.5]" />
          </a>
        </div>

        {/* Desktop: 3 justified editorial rows — every photo stays at its exact natural aspect ratio */}
        <div className="hidden md:flex flex-col gap-4 lg:gap-5">
          {GALLERY_ROWS.map((rowNum) => {
            const rowPhotos = CAFE_PHOTOS.filter((p) => p.row === rowNum);
            return (
              <div key={rowNum} className="flex w-full gap-4 lg:gap-5">
                {rowPhotos.map((photo, idx) =>
                  renderTile(photo, idx + (rowNum - 1) * 2, 'min-w-0', {
                    flex: `${photo.aspectRatio} 1 0%`,
                    aspectRatio: `${photo.aspectRatio}`,
                  })
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile: Balanced 2-column grid with full-width landscapes and paired portraits */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {mobileOrdered.map((photo, idx) => {
            const isLandscape = photo.aspectRatio > 1.2;
            return renderTile(
              photo,
              idx,
              isLandscape ? 'col-span-2 aspect-[3/2] w-full' : 'aspect-[4/5] w-full'
            );
          })}
        </div>

        <p className="mt-6 text-right text-[11px] tracking-[0.18em] uppercase text-ink-muted">
          11 photographs · Click any frame to inspect
        </p>
      </div>

      {/* Editorial full-screen lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={handleClose}
            className="fixed inset-0 z-[90] bg-espresso/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Top bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between text-ink-cream"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-bronze-light tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(CAFE_PHOTOS.length).padStart(2, '0')}
                </span>
                <span className="text-ink-cream/30">·</span>
                <span className="text-[11px] tracking-[0.18em] uppercase text-ink-cream/70">
                  {activePhoto.category}
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close gallery lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-cream/25 text-ink-cream hover:border-bronze-light hover:text-bronze-light transition-colors"
              >
                <X className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Center image with prev/next buttons */}
            <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Previous photograph"
                className="absolute left-0 sm:left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-cream/25 bg-espresso/50 text-ink-cream hover:border-bronze-light hover:text-bronze-light transition-colors"
              >
                <ChevronLeft className="h-5 w-5 stroke-[1.5]" />
              </button>

              <motion.img
                key={activePhoto.id}
                src={activePhoto.image}
                alt={activePhoto.alt}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-full max-w-[calc(100%-6rem)] object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Next photograph"
                className="absolute right-0 sm:right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-cream/25 bg-espresso/50 text-ink-cream hover:border-bronze-light hover:text-bronze-light transition-colors"
              >
                <ChevronRight className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Bottom caption */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="text-center max-w-2xl mx-auto"
            >
              <p className="font-serif text-[24px] sm:text-[28px] leading-tight text-ink-cream">
                {activePhoto.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
