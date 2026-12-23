import React from 'react';
import { motion } from 'framer-motion';
import { CAFE_INFO, STORY_HIGHLIGHTS } from '../data/cafeData';
import { BotanicalBranchRight } from './BotanicalAccents';

export const StorySection: React.FC = () => {
  return (
    <section id="story" className="relative bg-cream py-24 md:py-32 scroll-mt-16 overflow-hidden">
      <BotanicalBranchRight className="hidden lg:block absolute -right-10 top-12 w-48 text-sage opacity-[0.14]" />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Tall arched-top image overlapping a subtle terracotta hairline accent */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex justify-center lg:justify-start"
          >
            <div className="w-full max-w-[440px]">
              {/* Concentric arched frame wrapper: uniform p-3 keeps the hairline arch evenly spaced all around */}
              <div className="relative p-3">
                {/* Decorative concentric terracotta arch outline — exact same semicircle center as the photo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-t-full border border-[#B85A3A]/40"
                />
                <div className="relative z-10 overflow-hidden rounded-t-full aspect-[4/5] w-full bg-beverages-bg">
                  <img
                    src="/images/real-mezzanine.webp"
                    loading="eager"
                    decoding="async"
                    alt="Mezzanine seating at The Loma with macramé plants and sage-green cane chairs"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-ceramic hover:scale-105"
                  />
                </div>
              </div>

              {/* Caption row completely outside and below the arched frame wrapper */}
              <div className="mt-8 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-ink-muted">
                <span>Mezzanine Loft</span>
                <span>Market Yard · Est. Pune</span>
              </div>
            </div>
          </motion.div>

          {/* Editorial storytelling copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 lg:pl-6"
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-8 bg-terracotta" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-[0.24em] uppercase text-terracotta-deep">
                Our Story
              </span>
            </div>

            <h2 className="font-serif font-normal text-ink-dark leading-[1.08] tracking-[-0.01em] text-[clamp(2.2rem,4.4vw,3.6rem)]">
              Crafted for unhurried <em className="italic text-terracotta-deep">mornings</em> &amp;
              late conversations.
            </h2>

            <div className="mt-7 space-y-5 text-[15.5px] md:text-[16px] leading-[1.78] font-light text-ink-muted max-w-[60ch]">
              <p>
                Tucked inside Kanchanganga Society in the heart of Market Yard, Gultekadi,{' '}
                <strong className="font-medium text-ink-dark">{CAFE_INFO.brandName}</strong> is a
                neighborhood botanical bistro built by {CAFE_INFO.owner} around a simple rhythm:
                real ingredients, slower pours, and rooms that let you exhale the moment the door
                closes behind you.
              </p>
              <p>
                From 18-hour steeped cold brews and hand-whisked Japanese ceremonial matcha behind
                our terracotta counter to sourdough thecha avocado toast and flaky Pune khari
                bruschetta, our kitchen is 100% pure vegetarian—thoughtfully crafted so{' '}
                <span className="text-ink-dark font-normal">Jain (J)</span> and{' '}
                <span className="text-ink-dark font-normal">Vegan (V)</span> guests never feel
                like an afterthought.
              </p>
              <p>
                Inclusive of all genders and warmed by woven rattan light, sage stoneware, and
                quiet upstairs macramé corners, The Loma is made to feel like your favorite living
                room in South Pune.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3 text-sm text-ink-dark">
              <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-terracotta-deep">
                Cafe &amp; Kitchen
              </span>
              <span className="text-ink-muted/40">·</span>
              <span className="text-[12.5px] text-ink-muted">Avg {CAFE_INFO.avgCost}</span>
            </div>
          </motion.div>
        </div>

        {/* Single refined horizontal hairline-separated highlight strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 pt-10 pb-2 border-t border-espresso/12"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-8 gap-x-6">
            {STORY_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.label}
                className={`flex flex-col ${
                  idx > 0 ? 'lg:border-l lg:border-espresso/10 lg:pl-7' : ''
                }`}
              >
                <span className="font-serif text-[28px] md:text-[32px] leading-none text-espresso tabular-nums">
                  {item.value}
                </span>
                <span className="mt-2 text-[11px] font-medium tracking-[0.16em] uppercase text-ink-muted">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
