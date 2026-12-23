import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import { CAFE_INFO, GUEST_QUOTES, REVIEW_TOPICS } from '../data/cafeData';
import { BotanicalLeafHalo } from './BotanicalAccents';

export const GuestVoices: React.FC = () => {
  return (
    <section className="relative bg-cream py-24 md:py-32 overflow-hidden">
      <BotanicalLeafHalo className="hidden lg:block absolute -right-16 bottom-8 w-64 text-sage opacity-[0.1]" />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Rating lockup & heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-espresso/12">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-8 bg-sage" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-[0.24em] uppercase text-sage">
                Guest Voices
              </span>
            </div>
            <h2 className="font-serif font-normal text-ink-dark leading-[1.06] text-[clamp(2.2rem,4.4vw,3.6rem)]">
              Warm words from our <em className="italic text-terracotta-deep">tables.</em>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-serif text-[44px] leading-none text-espresso tabular-nums">
              {CAFE_INFO.rating}
            </span>
            <div className="flex flex-col">
              <div className="flex items-center gap-0.5 text-bronze" aria-label="4.4 out of 5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 stroke-[1.5] ${
                      i < 4 ? 'fill-bronze text-bronze' : 'fill-bronze/40 text-bronze'
                    }`}
                  />
                ))}
              </div>
              <span className="mt-1 text-[11.5px] tracking-[0.12em] uppercase text-ink-muted tabular-nums">
                {CAFE_INFO.reviewCount} Google Reviews
              </span>
              <a
                href={CAFE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 text-[11.5px] font-medium text-terracotta-deep hover:text-espresso transition-colors"
              >
                <span>View on Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" />
              </a>
            </div>
          </div>
        </div>

        {/* Real Google review topic chips */}
        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          <span className="text-[11px] tracking-[0.18em] uppercase text-ink-muted mr-2">
            Frequently praised:
          </span>
          {REVIEW_TOPICS.map((topic) => (
            <span
              key={topic.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-espresso/15 bg-alabaster px-3.5 py-1.5 text-[12px] text-ink-dark"
            >
              <span>{topic.label}</span>
              {topic.count !== undefined && (
                <span className="text-[10.5px] text-terracotta-deep font-medium tabular-nums">
                  · {topic.count}
                </span>
              )}
            </span>
          ))}
        </div>

        {/* 3 balanced editorial pull-quotes */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {GUEST_QUOTES.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`flex flex-col justify-between ${
                idx > 0 ? 'md:border-l md:border-espresso/12 md:pl-8 lg:pl-10' : ''
              }`}
            >
              <blockquote className="font-serif text-[21px] md:text-[22px] leading-[1.45] text-ink-dark font-normal">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-6 pt-4 border-t border-espresso/10">
                <p className="text-[12.5px] font-medium text-ink-dark">{item.author}</p>
                <p className="text-[11px] tracking-[0.14em] uppercase text-ink-muted mt-0.5">
                  {item.detail}
                </p>
                <p className="text-[12px] italic font-serif text-terracotta-deep mt-2">
                  {item.dishNote}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};
