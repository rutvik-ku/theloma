import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, MapPin, Menu, Phone, X } from 'lucide-react';
import { LomaLogo } from './LomaLogo';
import { CAFE_INFO } from '../data/cafeData';

interface NavbarProps {
  onOpenReserve: () => void;
}

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Signatures', href: '#signatures' },
  { label: 'Menu', href: '#menu' },
  { label: 'Spaces', href: '#spaces' },
  { label: 'Visit', href: '#visit' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenReserve }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-ceramic ${
          scrolled
            ? 'bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#1F1B18]/12 shadow-[0_2px_18px_rgba(31,27,24,0.06)] py-3.5'
            : 'bg-transparent border-b border-transparent py-5 md:py-6'
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10 flex items-center justify-between gap-6">
          <a
            href="#top"
            aria-label="The Loma - Cafe & Kitchen home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze rounded-sm"
          >
            <LomaLogo tone={scrolled ? 'dark' : 'light'} size="sm" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 lg:gap-10"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[12.5px] font-medium tracking-[0.08em] uppercase transition-colors duration-300 relative group ${
                  scrolled
                    ? 'text-[#1F1B18] hover:text-terracotta-deep'
                    : 'text-ink-cream/95 hover:text-bronze-light'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-[1px] w-0 transition-all duration-300 ease-ceramic group-hover:w-full ${
                    scrolled ? 'bg-terracotta-deep' : 'bg-bronze-light'
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenReserve}
              className={`hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[12px] font-medium tracking-[0.08em] uppercase transition-all duration-300 ease-ceramic ${
                scrolled
                  ? 'bg-espresso text-ink-cream hover:bg-terracotta-deep'
                  : 'bg-cream/95 text-espresso hover:bg-bronze-light hover:text-espresso'
              }`}
            >
              Reserve a Table
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu drawer"
              aria-expanded={mobileOpen}
              className={`md:hidden inline-flex items-center justify-center rounded-full h-10 w-10 transition-colors duration-300 ${
                scrolled
                  ? 'text-espresso hover:bg-espresso/5 border border-espresso/15'
                  : 'text-ink-cream hover:bg-white/10 border border-ink-cream/30'
              }`}
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-height warm cream drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] bg-espresso/40 backdrop-blur-[2px] md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-full max-w-[340px] bg-cream text-ink-dark flex flex-col justify-between p-7 shadow-2xl"
              aria-label="Mobile navigation menu"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-espresso/10">
                  <LomaLogo tone="dark" size="sm" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="h-10 w-10 rounded-full border border-espresso/15 flex items-center justify-center text-espresso hover:bg-espresso/5 transition-colors"
                  >
                    <X className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col">
                  {NAV_LINKS.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.08 + index * 0.05,
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={() => setMobileOpen(false)}
                      className="py-4 border-b border-espresso/10 flex items-baseline justify-between group"
                    >
                      <span className="font-serif text-3xl text-ink-dark group-hover:text-terracotta-deep transition-colors">
                        {link.label}
                      </span>
                      <span className="text-[11px] font-medium tracking-[0.2em] text-ink-muted tabular-nums">
                        0{index + 1}
                      </span>
                    </motion.a>
                  ))}
                </nav>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenReserve();
                  }}
                  className="mt-8 w-full rounded-full bg-espresso text-ink-cream py-3.5 text-[12px] font-medium tracking-[0.12em] uppercase hover:bg-terracotta-deep transition-colors"
                >
                  Reserve a Table
                </button>
              </div>

              <div className="pt-6 border-t border-espresso/10 space-y-3 text-sm text-ink-muted">
                <a
                  href={CAFE_INFO.phoneHref}
                  className="flex items-center gap-2.5 text-ink-dark hover:text-terracotta-deep transition-colors"
                >
                  <Phone className="h-4 w-4 stroke-[1.5]" />
                  <span className="tabular-nums">{CAFE_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={CAFE_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-ink-dark hover:text-terracotta-deep transition-colors"
                >
                  <Instagram className="h-4 w-4 stroke-[1.5]" />
                  <span>{CAFE_INFO.instagramLabel}</span>
                </a>
                <a
                  href={CAFE_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2.5 hover:text-ink-dark transition-colors"
                >
                  <MapPin className="h-4 w-4 stroke-[1.5] shrink-0 mt-0.5" />
                  <span className="leading-snug">{CAFE_INFO.address}</span>
                </a>
                <p className="text-xs text-ink-muted pt-1">{CAFE_INFO.hoursShort}</p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
