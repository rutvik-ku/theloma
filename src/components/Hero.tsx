import React, { useMemo, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

interface HeroProps {
  onOpenReserve: () => void;
}

function getISTOpenStatus(): { isOpen: boolean; label: string } {
  try {
    const now = new Date();
    const istHourStr = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).format(now);
    const [hourPart] = istHourStr.split(':');
    const hour = Number(hourPart) % 24;
    const isOpen = hour >= CAFE_INFO.openHour && hour < CAFE_INFO.closeHour;
    return {
      isOpen,
      label: isOpen ? 'Open Today · 10 AM – 11 PM' : 'Opens at 10 AM',
    };
  } catch {
    return { isOpen: true, label: 'Open Daily · 10 AM – 11 PM' };
  }
}

export const Hero: React.FC<HeroProps> = ({ onOpenReserve }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.25,
  });
  const imageY = useTransform(smoothProgress, [0, 1], ['0%', '12%']);
  const contentOpacity = useTransform(smoothProgress, [0, 0.75], [1, 0.25]);

  const status = useMemo(() => getISTOpenStatus(), []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[92vh] md:min-h-[96vh] w-full overflow-hidden bg-espresso flex flex-col justify-between"
    >
      {/* Parallax atmospheric interior photography */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 -top-6 -bottom-10 will-change-transform"
      >
        <img
          src="/images/hero-main-hall.webp"
          loading="eager"
          decoding="async"
          alt="The Loma double-height warm lime-wash cafe interior with rattan pendant lights and terracotta ceramic plates"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Organic seamless espresso gradient vignette — deepened on mobile so white text stays AA+ over glowing pendants */}
      <div
        className="absolute inset-0 pointer-events-none sm:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(31,27,24,0.72) 0%, rgba(31,27,24,0.62) 45%, rgba(31,27,24,0.78) 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none hidden sm:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(31,27,24,0.88) 0%, rgba(31,27,24,0.62) 42%, rgba(31,27,24,0.18) 78%, rgba(31,27,24,0.08) 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none hidden sm:block"
        style={{
          background:
            'linear-gradient(180deg, rgba(31,27,24,0.46) 0%, rgba(31,27,24,0.0) 28%, rgba(31,27,24,0.0) 64%, rgba(31,27,24,0.72) 100%)',
        }}
      />

      {/* Top spacer for fixed navbar */}
      <div className="h-24 md:h-28 shrink-0" aria-hidden="true" />

      {/* Main editorial headline block */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10 py-12 md:py-16"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-start sm:items-center gap-3.5 sm:gap-4 mb-6"
          >
            <span className="h-px w-8 sm:w-10 mt-2 sm:mt-0 shrink-0 bg-bronze-light/80" aria-hidden="true" />
            <span className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2.5 text-[10.5px] sm:text-[11px] font-medium tracking-[0.22em] sm:tracking-[0.24em] uppercase text-ink-cream/90 leading-snug">
              <span className="whitespace-nowrap">Pure Vegetarian</span>
              <span className="hidden sm:inline text-ink-cream/55" aria-hidden="true">·</span>
              <span className="whitespace-nowrap">Market Yard, Pune</span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif font-normal text-ink-cream leading-[1.03] tracking-[-0.015em] text-[clamp(2.85rem,6.4vw,5.4rem)]"
          >
            A warm refuge for
            <br />
            <em className="italic font-normal text-bronze-light">slow</em> coffee &amp; real plates.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-[15.5px] md:text-[17px] leading-[1.68] font-light text-ink-cream/85"
          >
            Hand-whisked ceremonial matcha, 18-hour cold brews, and soulful vegetarian,
            Vegan &amp; Jain comfort food beneath rattan light.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#menu"
              className="group inline-flex items-center gap-2.5 rounded-full bg-cream text-espresso px-7 py-3.5 text-[12.5px] font-medium tracking-[0.08em] uppercase transition-all duration-300 ease-ceramic hover:bg-bronze-light"
            >
              <span>Explore the Menu</span>
              <ArrowRight className="h-4 w-4 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={onOpenReserve}
              className="inline-flex items-center justify-center rounded-full border border-ink-cream/45 text-ink-cream px-7 py-3.5 text-[12.5px] font-medium tracking-[0.08em] uppercase transition-all duration-300 ease-ceramic hover:border-bronze-light hover:text-bronze-light hover:bg-espresso/25"
            >
              Reserve a Table
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom status indicator & delicate scroll cue */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10 pb-8 md:pb-10 flex items-end justify-between gap-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.65 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-[#F7F1E8]/30 bg-[#1F1B18]/75 backdrop-blur-md px-4 py-2 text-[11.5px] font-medium tracking-[0.06em] text-[#F7F1E8] shadow-[0_4px_16px_rgba(0,0,0,0.22)]"
        >
          <span
            className={`h-2 w-2 rounded-full shrink-0 ${
              status.isOpen ? 'bg-[#7FB069]' : 'bg-[#E5B87A]'
            }`}
          />
          <span>{status.label}</span>
        </motion.div>

        <a
          href="#story"
          aria-label="Scroll to Our Story"
          className="hidden sm:flex flex-col items-center gap-2 text-ink-cream/70 hover:text-bronze-light transition-colors"
        >
          <span className="text-[10px] tracking-[0.26em] uppercase">Scroll</span>
          <span className="relative h-9 w-[18px] rounded-full border border-ink-cream/35 flex justify-center pt-1.5 overflow-hidden">
            <motion.span
              animate={{ y: [0, 12, 0], opacity: [0.9, 0.25, 0.9] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2.5 w-[1.5px] rounded-full bg-bronze-light"
            />
          </span>
        </a>
      </div>
    </section>
  );
};
