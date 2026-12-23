import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Instagram, Leaf, MapPin, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { ReservationForm } from './ReservationForm';

export const ReserveVisit: React.FC = () => {
  return (
    <section id="visit" className="relative bg-beverages-bg/70 py-24 md:py-32 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14">
          <div className="flex items-center gap-4 mb-4">
            <span className="h-px w-8 bg-terracotta" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.24em] uppercase text-terracotta-deep">
              Reserve &amp; Visit Us
            </span>
          </div>
          <h2 className="font-serif font-normal text-ink-dark leading-[1.06] text-[clamp(2.2rem,4.4vw,3.6rem)]">
            Save a seat beneath the <em className="italic text-terracotta-deep">rattan</em> light.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Tactile Reservation Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 bg-alabaster border border-espresso/12 p-7 md:p-10 rounded-sm"
          >
            <div className="pb-5 mb-6 border-b border-espresso/10">
              <h3 className="font-serif text-[28px] leading-tight text-ink-dark">
                Table Reservation
              </h3>
              <p className="text-[13.5px] font-light text-ink-muted mt-1">
                Book your preferred hour for a quiet table in Market Yard, Pune.
              </p>
            </div>
            <ReservationForm />
            <div className="mt-7 pt-5 border-t border-espresso/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] font-light text-ink-muted">
              <span>Groups of 8 or more? Please call ahead so we can arrange seating.</span>
              <a
                href={CAFE_INFO.phoneHref}
                className="font-medium text-terracotta-deep hover:text-espresso transition-colors tabular-nums shrink-0"
              >
                {CAFE_INFO.phoneDisplay}
              </a>
            </div>
          </motion.div>

          {/* Right: Visit Card & Styled Market Yard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col justify-between bg-espresso text-ink-cream p-7 md:p-10 rounded-sm relative overflow-hidden"
          >
            {/* Subtle botanical radial warmth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-terracotta/20 blur-3xl"
            />

            <div className="relative z-10">
              <p className="text-[10.5px] font-medium tracking-[0.24em] uppercase text-bronze-light mb-2">
                Find Us in South Pune
              </p>
              <h3 className="font-serif text-[30px] leading-tight text-ink-cream">
                {CAFE_INFO.wordmark}
                <span className="block font-sans text-[11px] tracking-[0.22em] uppercase text-bronze-light/85 mt-1 font-normal">
                  Cafe &amp; Kitchen
                </span>
              </h3>

              <div className="mt-7 space-y-5 text-[14px] leading-relaxed">
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 stroke-[1.5] text-bronze-light shrink-0 mt-1" />
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.18em] text-ink-cream/55 mb-0.5">
                      Address
                    </p>
                    <p className="text-ink-cream/90 font-light">{CAFE_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="h-4 w-4 stroke-[1.5] text-bronze-light shrink-0 mt-1" />
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.18em] text-ink-cream/55 mb-0.5">
                      Hours
                    </p>
                    <p className="text-ink-cream/90 font-light">
                      Open daily · <span className="tabular-nums">{CAFE_INFO.hoursDisplay}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="h-4 w-4 stroke-[1.5] text-bronze-light shrink-0 mt-1" />
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.18em] text-ink-cream/55 mb-0.5">
                      Phone
                    </p>
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="text-ink-cream hover:text-bronze-light transition-colors tabular-nums"
                    >
                      {CAFE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram className="h-4 w-4 stroke-[1.5] text-bronze-light shrink-0 mt-1" />
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.18em] text-ink-cream/55 mb-0.5">
                      Instagram
                    </p>
                    <a
                      href={CAFE_INFO.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-ink-cream hover:text-bronze-light transition-colors"
                    >
                      {CAFE_INFO.instagramLabel}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Leaf className="h-4 w-4 stroke-[1.5] text-sage-soft shrink-0 mt-1" />
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.18em] text-ink-cream/55 mb-1.5">
                      Services &amp; Good to Know
                    </p>
                    <p className="text-ink-cream/85 font-light">
                      Dine-in · Takeaway · Reservations · Indoor &amp; Outdoor Seating ·
                      Work-friendly · Kid-friendly
                    </p>
                    <p className="text-ink-cream/70 font-light mt-1 text-[12.5px]">
                      100% Pure Veg · Jain &amp; Vegan options · Inclusive of all genders · Street
                      parking available
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Styled architectural Pune location preview card — interactive Google Maps link */}
            <div className="relative z-10 mt-9 pt-6 border-t border-ink-cream/15">
              <a
                href={CAFE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open The Loma in Google Maps"
                className="group block relative rounded-sm border border-bronze/25 bg-[#26221E] p-5 overflow-hidden cursor-pointer transition-all duration-300 ease-ceramic hover:border-bronze-light/65 hover:bg-[#2C2722]"
              >
                <svg
                  viewBox="0 0 320 90"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full opacity-20 transition-opacity duration-300 group-hover:opacity-30"
                >
                  <path d="M0 30H320M0 62H320M75 0V90M170 0V90M255 0V90" stroke="#C29B6B" strokeWidth="0.7" />
                  <path d="M25 85L170 42L305 15" stroke="#D7B48A" strokeWidth="1.2" strokeDasharray="3 4" />
                </svg>

                <div className="relative flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-bronze-light">
                      Market Yard · 411037
                    </p>
                    <p className="font-serif text-[20px] text-ink-cream leading-snug mt-0.5 group-hover:text-bronze-light transition-colors">
                      Kanchanganga Society
                    </p>
                  </div>
                  <span className="h-3 w-3 rounded-full bg-terracotta ring-4 ring-terracotta/30 shrink-0 transition-transform duration-300 ease-ceramic group-hover:scale-125 group-hover:ring-terracotta/45" />
                </div>
              </a>

              <a
                href={CAFE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full border border-bronze-light/55 text-bronze-light py-3 text-[12px] font-medium tracking-[0.1em] uppercase transition-all duration-300 ease-ceramic hover:bg-bronze-light hover:text-espresso"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="h-4 w-4 stroke-[1.5]" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
