import React from 'react';
import { ArrowUpRight, Instagram, MapPin, Phone } from 'lucide-react';
import { LomaLogo } from './LomaLogo';
import { CAFE_INFO } from '../data/cafeData';

interface FooterProps {
  onOpenReserve: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenReserve }) => {
  return (
    <footer className="bg-espresso text-ink-cream pt-20 pb-12 border-t border-bronze/20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-ink-cream/12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <LomaLogo tone="light" size="md" />
            <p className="mt-4 max-w-sm text-[14px] leading-[1.75] font-light text-ink-cream/70">
              Pure-vegetarian neighborhood botanical bistro &amp; specialty coffee bar in Market
              Yard, Gultekadi, Pune. Thoughtful Jain &amp; Vegan comfort plates served daily.
            </p>
            <button
              type="button"
              onClick={onOpenReserve}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-bronze-light/45 text-bronze-light px-5 py-2.5 text-[11.5px] font-medium tracking-[0.12em] uppercase transition-colors hover:bg-bronze-light hover:text-espresso"
            >
              Reserve a Table
            </button>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <p className="text-[10.5px] font-medium tracking-[0.24em] uppercase text-bronze-light mb-5">
              Explore
            </p>
            <ul className="space-y-3 text-[14px] font-light text-ink-cream/80">
              <li>
                <a href="#story" className="hover:text-bronze-light transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#signatures" className="hover:text-bronze-light transition-colors">
                  Signatures
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-bronze-light transition-colors">
                  Menu (3 Chapters)
                </a>
              </li>
              <li>
                <a href="#spaces" className="hover:text-bronze-light transition-colors">
                  The Spaces
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:text-bronze-light transition-colors">
                  Visit &amp; Reserve
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[10.5px] font-medium tracking-[0.24em] uppercase text-bronze-light mb-5">
              Visit &amp; Contact
            </p>
            <a
              href={CAFE_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 text-[13.5px] font-light text-ink-cream/80 hover:text-bronze-light transition-colors"
            >
              <MapPin className="h-4 w-4 stroke-[1.5] shrink-0 mt-0.5 text-bronze-light" />
              <span className="leading-relaxed">{CAFE_INFO.address}</span>
            </a>

            <a
              href={CAFE_INFO.phoneHref}
              className="flex items-center gap-3 text-[13.5px] font-light text-ink-cream/80 hover:text-bronze-light transition-colors tabular-nums"
            >
              <Phone className="h-4 w-4 stroke-[1.5] shrink-0 text-bronze-light" />
              <span>{CAFE_INFO.phoneDisplay}</span>
            </a>

            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-[13.5px] font-light text-ink-cream/80 hover:text-bronze-light transition-colors"
            >
              <Instagram className="h-4 w-4 stroke-[1.5] shrink-0 text-bronze-light" />
              <span>{CAFE_INFO.instagramLabel}</span>
            </a>

            <div className="pt-2 text-[12.5px] text-ink-cream/65">
              <span className="uppercase tracking-[0.14em] text-ink-cream/45 mr-2">Hours</span>
              <span className="tabular-nums">{CAFE_INFO.hoursDisplay} Daily</span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] font-light text-ink-cream/55">
          <p>&copy; 2026 {CAFE_INFO.brandName}, Pune. All rights reserved.</p>
          <a
            href={CAFE_INFO.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-bronze-light transition-colors"
          >
            <span>Google Maps Directions</span>
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" />
          </a>
        </div>
      </div>
    </footer>
  );
};
