import React from 'react';
import { motion } from 'framer-motion';
import { LomaLogo } from './LomaLogo';
import { CAFE_INFO } from '../data/cafeData';

export const TaglineBand: React.FC = () => {
  return (
    <section
      aria-label="Brand wall tagline"
      className="relative bg-espresso text-ink-cream py-28 md:py-36 overflow-hidden"
    >
      {/* Warm amber pendant radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 60% at 50% 45%, rgba(194, 155, 107, 0.16) 0%, rgba(158, 60, 43, 0.08) 42%, rgba(31, 27, 24, 0) 75%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-bronze-light/80 mb-7">
          Behind Our Terracotta Bar
        </p>

        <blockquote className="font-serif italic font-normal text-bronze-light leading-[1.06] tracking-[-0.01em] text-[clamp(3rem,7.2vw,5.75rem)]">
          {CAFE_INFO.taglineLine1}
          <br />
          <span className="text-ink-cream">{CAFE_INFO.taglineLine2}</span>
        </blockquote>

        <div className="mt-12 flex items-center justify-center gap-5">
          <span className="h-px w-12 md:w-20 bg-bronze/40" aria-hidden="true" />
          <LomaLogo tone="bronze" size="sm" showText={false} />
          <span className="h-px w-12 md:w-20 bg-bronze/40" aria-hidden="true" />
        </div>

        <p className="mt-5 text-[11px] font-wordmark font-light tracking-[0.28em] uppercase text-ink-cream/65">
          Market Yard &nbsp;·&nbsp; Gultekadi &nbsp;·&nbsp; Pune
        </p>
      </motion.div>
    </section>
  );
};
