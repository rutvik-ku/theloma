import { useState, useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { SignatureGallery } from './components/SignatureGallery';
import { MenuShowcase } from './components/MenuShowcase';
import { SpacesTour } from './components/SpacesTour';
import { TaglineBand } from './components/TaglineBand';
import { GuestVoices } from './components/GuestVoices';
import { ReserveVisit } from './components/ReserveVisit';
import { ReservationModal } from './components/ReservationModal';
import { Footer } from './components/Footer';
import type { ChapterId } from './data/menuData';

function App() {
  const [reserveOpen, setReserveOpen] = useState(false);
  const [activeChapterId, setActiveChapterId] = useState<ChapterId>('beverages');
  const [highlightedItemId, setHighlightedItemId] = useState<string | null>(null);
  const [highlightSeq, setHighlightSeq] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Pause Lenis whenever modals, mobile drawer, or gallery lightbox lock body scroll
    const syncScrollLock = () => {
      if (document.body.style.overflow === 'hidden') {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    syncScrollLock();
    const observer = new MutationObserver(syncScrollLock);
    observer.observe(document.body, { attributes: true, attributeFilter: ['style'] });

    // Smooth inertial navigation for in-page anchor links
    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      if (href === '#top') {
        e.preventDefault();
        lenis.scrollTo(0, { duration: 1.15 });
        return;
      }
      const el = document.querySelector(href) as HTMLElement | null;
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -64, duration: 1.15 });
      }
    };
    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      observer.disconnect();
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleOpenReserve = useCallback(() => setReserveOpen(true), []);
  const handleCloseReserve = useCallback(() => setReserveOpen(false), []);

  const handleJumpToMenuItem = useCallback((chapterId: ChapterId, itemId: string) => {
    setActiveChapterId(chapterId);
    setHighlightedItemId(itemId);
    setHighlightSeq((s) => s + 1);
  }, []);

  const handleScrollToElement = useCallback((el: HTMLElement) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -148, duration: 0.9 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  const handleClearHighlight = useCallback(() => {
    setHighlightedItemId(null);
  }, []);

  return (
    <div className="relative min-h-screen bg-cream text-ink-dark">
      {/* Whisper-subtle fixed lime-wash plaster grain overlay */}
      <div className="plaster-grain" aria-hidden="true" />

      <Navbar onOpenReserve={handleOpenReserve} />

      <main>
        <Hero onOpenReserve={handleOpenReserve} />
        <StorySection />
        <SignatureGallery onJumpToMenuItem={handleJumpToMenuItem} />
        <MenuShowcase
          activeChapterId={activeChapterId}
          onChapterChange={setActiveChapterId}
          highlightedItemId={highlightedItemId}
          highlightSeq={highlightSeq}
          onScrollToElement={handleScrollToElement}
          onClearHighlight={handleClearHighlight}
        />
        <SpacesTour />
        <TaglineBand />
        <GuestVoices />
        <ReserveVisit />
      </main>

      <Footer onOpenReserve={handleOpenReserve} />

      <ReservationModal open={reserveOpen} onClose={handleCloseReserve} />
    </div>
  );
}

export default App;
