import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SIGNATURE_ITEMS, type SignatureItem } from '../data/cafeData';
import type { ChapterId } from '../data/menuData';

interface SignatureGalleryProps {
  onJumpToMenuItem: (chapterId: ChapterId, itemId: string) => void;
}

export const SignatureGallery: React.FC<SignatureGalleryProps> = ({ onJumpToMenuItem }) => {
  return (
    <section id="signatures" className="relative bg-alabaster py-24 md:py-32 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-8 bg-sage" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-[0.24em] uppercase text-sage">
                Straight From The Loma
              </span>
            </div>
            <h2 className="font-serif font-normal text-ink-dark leading-[1.06] text-[clamp(2.2rem,4.4vw,3.6rem)]">
              Real pours, loved by <em className="italic text-terracotta-deep">Pune</em> regulars.
            </h2>
          </div>

          <p className="max-w-sm text-[14.5px] leading-[1.7] font-light text-ink-muted">
            Select any pour or plate below to inspect its exact spot inside our three-chapter
            printed menu.
          </p>
        </div>

        {/* Asymmetric staggered 3-column editorial gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 lg:gap-y-16 items-start">
          {SIGNATURE_ITEMS.map((item: SignatureItem, index: number) => {
            const staggerClass =
              index % 3 === 1 ? 'lg:mt-12' : index % 3 === 2 ? 'lg:mt-5' : '';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.75,
                  delay: (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={staggerClass}
              >
                <button
                  type="button"
                  onClick={() => onJumpToMenuItem(item.chapterId, item.menuItemId)}
                  className="group w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-sm"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-beverages-bg">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-center brightness-[0.98] contrast-[1.03] saturate-[1.04] sepia-[0.06] transition-transform duration-700 ease-ceramic group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-[#B85A3A]/[0.04] mix-blend-multiply" />
                    <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/12 transition-colors duration-500" />
                    <span className="absolute top-4 right-4 h-9 w-9 rounded-full bg-cream/90 text-espresso flex items-center justify-center opacity-0 translate-y-1 transition-all duration-300 ease-ceramic group-hover:opacity-100 group-hover:translate-y-0">
                      <ArrowUpRight className="h-4 w-4 stroke-[1.5]" />
                    </span>
                  </div>

                  <div className="pt-4 pb-2 border-b border-espresso/12 flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-[23px] leading-tight text-ink-dark group-hover:text-terracotta-deep transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-[14px] font-medium text-ink-dark tabular-nums shrink-0">
                      {item.price}
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-3">
                    <p className="text-[13px] font-light text-ink-muted leading-snug">
                      {item.note}
                    </p>
                    <span className="text-[10.5px] font-medium tracking-[0.16em] uppercase text-sage shrink-0">
                      View
                    </span>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
