import React, { useMemo, useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import {
  MENU_CHAPTERS,
  type ChapterId,
  type DietaryFilter,
  type DietaryTag,
  type MenuCategory,
  type MenuItem,
} from '../data/menuData';

interface MenuShowcaseProps {
  activeChapterId: ChapterId;
  onChapterChange: (chapterId: ChapterId) => void;
  highlightedItemId: string | null;
  highlightSeq: number;
  onScrollToElement?: (el: HTMLElement) => void;
  onClearHighlight: () => void;
}

const DIETARY_OPTIONS: { id: DietaryFilter; label: string; short: string }[] = [
  { id: 'ALL', label: 'All', short: 'All' },
  { id: 'J', label: 'Jain (J)', short: 'Jain' },
  { id: 'V', label: 'Vegan (V)', short: 'Vegan' },
  { id: 'R', label: 'Regular (R)', short: 'Regular' },
];

function itemMatchesDietary(item: MenuItem, filter: DietaryFilter): boolean {
  if (filter === 'ALL') return true;
  if (item.tags && item.tags.includes(filter)) return true;
  if (item.variants && item.variants.some((v) => v.tag === filter)) return true;
  return false;
}

function itemMatchesSearch(item: MenuItem, category: MenuCategory, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    item.name.toLowerCase().includes(q) ||
    category.title.toLowerCase().includes(q) ||
    (item.description?.toLowerCase().includes(q) ?? false) ||
    (item.note?.toLowerCase().includes(q) ?? false) ||
    (item.variants?.some((v) => v.label.toLowerCase().includes(q)) ?? false)
  );
}

const TagBadge: React.FC<{
  tag: DietaryTag;
  isDark: boolean;
  chapterId: ChapterId;
}> = ({ tag, isDark, chapterId }) => {
  const titleMap: Record<DietaryTag, string> = {
    J: 'Jain available',
    V: 'Vegan available',
    R: 'Regular',
  };

  let colorClass = 'border-sage/45 text-sage bg-sage-soft/55';
  if (chapterId === 'food') {
    colorClass =
      tag === 'V'
        ? 'border-[#DDE3D7]/60 text-[#F7F1E8] bg-[#5D6B52]/55'
        : tag === 'J'
        ? 'border-[#E8C59B]/65 text-[#F7F1E8] bg-[#1F1B18]/25'
        : 'border-[#F7F1E8]/40 text-[#F7F1E8]/90 bg-transparent';
  } else if (isDark) {
    colorClass =
      tag === 'V'
        ? 'border-[#8FAE7A]/55 text-[#DDE3D7] bg-[#5D6B52]/30'
        : tag === 'J'
        ? 'border-bronze/60 text-bronze-light bg-bronze/10'
        : 'border-[#F7F1E8]/30 text-[#F7F1E8]/80 bg-transparent';
  }

  return (
    <span
      title={titleMap[tag]}
      aria-label={titleMap[tag]}
      className={`inline-flex items-center justify-center rounded-full border px-1.5 py-[1px] text-[9.5px] font-medium tracking-[0.06em] leading-tight shrink-0 ${colorClass}`}
    >
      {tag}
    </span>
  );
};

export const MenuShowcase: React.FC<MenuShowcaseProps> = ({
  activeChapterId,
  onChapterChange,
  highlightedItemId,
  highlightSeq,
  onScrollToElement,
  onClearHighlight,
}) => {
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const activeChapter = useMemo(
    () => MENU_CHAPTERS.find((c) => c.id === activeChapterId) ?? MENU_CHAPTERS[0],
    [activeChapterId]
  );

  // Clear filters/search & scroll cleanly to the exact highlighted dish row after chapter switch
  useEffect(() => {
    if (!highlightedItemId || highlightSeq === 0) return;
    setDietaryFilter('ALL');
    setSearchQuery('');

    let attempts = 0;
    let pollTimer = 0;
    const tryScroll = () => {
      const el = document.getElementById(`menu-item-${highlightedItemId}`);
      if (el) {
        if (onScrollToElement) {
          onScrollToElement(el);
        } else {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }
      if (attempts < 10) {
        attempts += 1;
        pollTimer = window.setTimeout(tryScroll, 80);
      }
    };

    const startTimer = window.setTimeout(tryScroll, 380);
    const clearTimer = window.setTimeout(() => {
      onClearHighlight();
    }, 2600);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(pollTimer);
      window.clearTimeout(clearTimer);
    };
  }, [highlightedItemId, highlightSeq, activeChapterId, onScrollToElement, onClearHighlight]);

  // Automatically reset dietary filter when switching to Beverages (no J/V/R tags on printed drinks menu)
  useEffect(() => {
    if (activeChapter.id === 'beverages' && dietaryFilter !== 'ALL') {
      setDietaryFilter('ALL');
    }
  }, [activeChapter.id, dietaryFilter]);

  const trimmedQuery = searchQuery.trim();

  // Live match counts for dietary pills across the active chapter (+ search)
  const filterCounts = useMemo(() => {
    const counts: Record<DietaryFilter, number> = { ALL: 0, J: 0, V: 0, R: 0 };
    for (const cat of activeChapter.categories) {
      for (const item of cat.items) {
        if (!itemMatchesSearch(item, cat, trimmedQuery)) continue;
        counts.ALL += 1;
        if (itemMatchesDietary(item, 'J')) counts.J += 1;
        if (itemMatchesDietary(item, 'V')) counts.V += 1;
        if (itemMatchesDietary(item, 'R')) counts.R += 1;
      }
    }
    return counts;
  }, [activeChapter, trimmedQuery]);

  // Does this chapter use dietary tags (Food & &More do; Beverages does not)
  const chapterHasDietaryTags = activeChapter.id !== 'beverages';

  const filteredCategories = useMemo(() => {
    return activeChapter.categories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) =>
            itemMatchesDietary(item, dietaryFilter) &&
            itemMatchesSearch(item, cat, trimmedQuery)
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeChapter, dietaryFilter, trimmedQuery]);

  // Cross-chapter search helper when current chapter has 0 matches
  const otherChapterMatches = useMemo(() => {
    if (!trimmedQuery && dietaryFilter === 'ALL') return [];
    return MENU_CHAPTERS.filter((c) => c.id !== activeChapter.id)
      .map((c) => {
        const count = c.categories.reduce(
          (sum, cat) =>
            sum +
            cat.items.filter(
              (item) =>
                itemMatchesDietary(item, dietaryFilter) &&
                itemMatchesSearch(item, cat, trimmedQuery)
            ).length,
          0
        );
        return { id: c.id, label: c.label, number: c.number, count };
      })
      .filter((x) => x.count > 0);
  }, [activeChapter.id, dietaryFilter, trimmedQuery]);

  const totalVisibleItems = filteredCategories.reduce((acc, c) => acc + c.items.length, 0);

  return (
    <motion.section
      id="menu"
      animate={{ backgroundColor: activeChapter.bgColor }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative py-20 md:py-28 scroll-mt-16 transition-colors"
      style={{ color: activeChapter.textColor }}
    >
      {/* Decorative oversized vertical chapter label on desktop — honoring the printed menu */}
      <div
        aria-hidden="true"
        className="hidden xl:flex pointer-events-none select-none absolute right-6 top-36 bottom-24 items-start justify-center overflow-hidden"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={activeChapter.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 0.085, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="vertical-chapter-label font-wordmark font-light uppercase text-[8.5rem] leading-none tracking-[0.28em]"
            style={{ color: activeChapter.textColor }}
          >
            {activeChapter.verticalLabel}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Section Heading */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 mb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span
                className="h-px w-8"
                style={{ backgroundColor: activeChapter.accentColor }}
                aria-hidden="true"
              />
              <span
                className="text-[11px] font-medium tracking-[0.24em] uppercase"
                style={{ color: activeChapter.accentColor }}
              >
                The Printed Menu · Three Chapters
              </span>
            </div>
            <h2 className="font-serif font-normal leading-[1.05] text-[clamp(2.3rem,4.6vw,3.9rem)]">
              Turn the <em className="italic">chapter.</em>
            </h2>
          </div>

          <p
            className="max-w-md text-[14.5px] leading-[1.7] font-light"
            style={{ color: activeChapter.mutedColor }}
          >
            100% Pure Vegetarian. Every price, calorie note, and dietary tag mirrors our cafe
            menu directly: <strong className="font-medium">(J)</strong> Jain ·{' '}
            <strong className="font-medium">(V)</strong> Vegan ·{' '}
            <strong className="font-medium">(R)</strong> Regular.
          </p>
        </div>
      </div>

      {/* Sticky Refined Control Bar */}
      <div
        className="sticky top-[62px] md:top-[68px] z-30 border-y backdrop-blur-md transition-colors duration-500"
        style={{
          backgroundColor:
            activeChapter.id === 'beverages'
              ? 'rgba(234, 224, 213, 0.94)'
              : activeChapter.id === 'food'
              ? 'rgba(158, 60, 43, 0.95)'
              : 'rgba(42, 42, 39, 0.95)',
          borderColor: activeChapter.dividerColor,
        }}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-3.5 md:py-4">
          <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
            {/* Chapter tabs with Framer Motion layoutId underline */}
            <div
              role="tablist"
              aria-label="Menu chapters"
              className="flex items-center gap-5 sm:gap-7 md:gap-8 overflow-x-auto no-scrollbar px-1 pt-1 -mx-1 shrink-0"
            >
              {MENU_CHAPTERS.map((chapter) => {
                const isActive = chapter.id === activeChapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      onChapterChange(chapter.id);
                    }}
                    className="relative pb-2 shrink-0 flex items-baseline gap-2 focus:outline-none focus-visible:underline rounded-sm"
                  >
                    <span
                      className="text-[11px] font-medium tracking-[0.18em] tabular-nums transition-opacity"
                      style={{
                        color: isActive ? activeChapter.accentColor : activeChapter.mutedColor,
                      }}
                    >
                      {chapter.number}
                    </span>
                    <span
                      className={`font-wordmark uppercase tracking-[0.18em] text-[12px] md:text-[12.5px] transition-opacity ${
                        isActive ? 'font-medium opacity-100' : 'font-light opacity-70 hover:opacity-100'
                      }`}
                      style={{ color: activeChapter.textColor }}
                    >
                      {chapter.label}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="activeChapterLine"
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 right-0 bottom-0 h-[1.5px]"
                        style={{ backgroundColor: activeChapter.accentColor }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Filters + Search — gracefully wraps on narrow laptops so nothing clips */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 lg:justify-end min-w-0">
              {chapterHasDietaryTags ? (
                <div
                  className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
                  role="group"
                  aria-label="Filter by dietary option"
                >
                  {DIETARY_OPTIONS.map((opt) => {
                    const selected = dietaryFilter === opt.id;
                    const count = filterCounts[opt.id];
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDietaryFilter(opt.id)}
                        className="shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium tracking-[0.04em] border transition-all duration-300 ease-ceramic"
                        style={{
                          backgroundColor: selected
                            ? activeChapter.isDark
                              ? '#F7F1E8'
                              : '#1F1B18'
                            : 'transparent',
                          color: selected
                            ? activeChapter.isDark
                              ? '#1F1B18'
                              : '#F7F1E8'
                            : activeChapter.textColor,
                          borderColor: selected
                            ? activeChapter.isDark
                              ? '#F7F1E8'
                              : '#1F1B18'
                            : activeChapter.dividerColor,
                        }}
                      >
                        <span className="hidden sm:inline">{opt.label}</span>
                        <span className="sm:hidden">{opt.short}</span>
                        <span className="tabular-nums text-[10px] opacity-70">{count}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div
                  className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-light shrink-0"
                  style={{
                    borderColor: activeChapter.dividerColor,
                    color: activeChapter.mutedColor,
                  }}
                >
                  <span className="font-medium" style={{ color: activeChapter.textColor }}>
                    {filterCounts.ALL} pours
                  </span>
                  <span className="opacity-45">·</span>
                  <span>Oat / Almond Milk +₹50</span>
                </div>
              )}

              {/* Minimal underline search input */}
              <div
                className="relative flex items-center border-b pb-1.5 w-full sm:w-[205px] shrink-0"
                style={{ borderColor: activeChapter.dividerColor }}
              >
                <Search
                  className="h-3.5 w-3.5 stroke-[1.5] shrink-0 mr-2 opacity-65"
                  style={{ color: activeChapter.textColor }}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search matcha, panini, pasta…"
                  aria-label="Search menu items"
                  className={`w-full bg-transparent text-[12.5px] font-light focus:outline-none ${
                    activeChapter.isDark
                      ? 'placeholder:text-[#F7F1E8]/75'
                      : 'placeholder:text-[#5C5148]/85'
                  }`}
                  style={{ color: activeChapter.textColor }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="p-0.5 opacity-70 hover:opacity-100 transition-opacity"
                  >
                    <X className="h-3.5 w-3.5 stroke-[1.5]" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Menu Body */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 pt-12 md:pt-16 xl:pr-32">
        {/* Chapter intro + Chalkboard Special callout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeChapter.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-3 pb-8 mb-10 border-b" style={{ borderColor: activeChapter.dividerColor }}>
              <div className="flex items-baseline gap-4">
                <span
                  className="font-wordmark text-[11px] font-medium tracking-[0.26em] uppercase"
                  style={{ color: activeChapter.accentColor }}
                >
                  Chapter {activeChapter.number}
                </span>
                <h3 className="font-serif text-[32px] md:text-[40px] leading-none font-normal">
                  {activeChapter.label}
                </h3>
              </div>
              <p
                className="font-serif italic text-[18px] md:text-[19px]"
                style={{ color: activeChapter.mutedColor }}
              >
                {activeChapter.tagline}
              </p>
            </div>

            {/* Empty State when filter yields zero items */}
            {totalVisibleItems === 0 ? (
              <div
                className="py-16 px-6 text-center border-y"
                style={{ borderColor: activeChapter.dividerColor }}
              >
                <p className="font-serif text-2xl md:text-3xl mb-3">
                  {activeChapter.id === 'beverages' && dietaryFilter !== 'ALL' && !trimmedQuery
                    ? 'All beverages are 100% vegetarian & customizable.'
                    : 'No dishes match this filter in this chapter.'}
                </p>
                <p
                  className="max-w-lg mx-auto text-[14.5px] leading-relaxed font-light"
                  style={{ color: activeChapter.mutedColor }}
                >
                  {activeChapter.id === 'beverages' && dietaryFilter !== 'ALL' && !trimmedQuery
                    ? 'Printed beverage pages do not carry (J), (V), or (R) tags. Swap any coffee, matcha, or shake with Oat Milk or Almond Milk (+₹50), or ask our baristas for Jain-friendly preparations.'
                    : 'Try clearing your search or switching to another chapter below.'}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  {otherChapterMatches.map((match) => (
                    <button
                      key={match.id}
                      type="button"
                      onClick={() => onChapterChange(match.id)}
                      className="rounded-full border px-5 py-2 text-[12px] font-medium tracking-[0.08em] uppercase transition-opacity hover:opacity-80"
                      style={{
                        borderColor: activeChapter.textColor,
                        color: activeChapter.textColor,
                      }}
                    >
                      View {match.number} {match.label} ({match.count})
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setDietaryFilter('ALL');
                      setSearchQuery('');
                    }}
                    className="rounded-full px-5 py-2 text-[12px] font-medium tracking-[0.08em] uppercase transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: activeChapter.isDark ? '#F7F1E8' : '#1F1B18',
                      color: activeChapter.isDark ? '#1F1B18' : '#F7F1E8',
                    }}
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            ) : (
              /* Clean 2-column editorial restaurant-menu layout */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 lg:gap-x-20 gap-y-14">
                {filteredCategories.map((category) => (
                  <div
                    key={category.id}
                    className={category.fullWidth ? 'md:col-span-2' : ''}
                  >
                    <div
                      className="pb-3.5 mb-4 border-b"
                      style={{ borderColor: activeChapter.dividerColor }}
                    >
                      <div className="flex items-center gap-2.5">
                        <h4 className="font-serif text-[27px] md:text-[30px] leading-tight font-normal">
                          {category.title}
                        </h4>
                        {category.titleTag && (
                          <TagBadge
                            tag={category.titleTag}
                            isDark={activeChapter.isDark}
                            chapterId={activeChapter.id}
                          />
                        )}
                      </div>
                      {category.subtitle && (
                        <p
                          className="mt-1 font-serif italic text-[16px] leading-snug"
                          style={{ color: activeChapter.mutedColor }}
                        >
                          {category.subtitle}
                        </p>
                      )}
                    </div>

                    <ul
                      className={
                        category.fullWidth
                          ? 'grid grid-cols-1 md:grid-cols-2 gap-x-14 lg:gap-x-20'
                          : 'flex flex-col'
                      }
                    >
                      {category.items.map((item) => {
                        const isHighlighted = highlightedItemId === item.id;
                        return (
                          <li
                            key={item.id}
                            id={`menu-item-${item.id}`}
                            className={`scroll-mt-28 py-4 border-b transition-all duration-500 ${
                              isHighlighted
                                ? activeChapter.isDark
                                  ? 'px-3 -mx-3 rounded-md bg-bronze/20 ring-1 ring-bronze-light/85 shadow-[0_0_24px_rgba(215,180,138,0.22)] animate-pulse'
                                  : 'px-3 -mx-3 rounded-md bg-terracotta/14 ring-1 ring-terracotta/75 shadow-[0_0_24px_rgba(184,90,58,0.18)] animate-pulse'
                                : ''
                            }`}
                            style={{
                              borderColor: activeChapter.dividerColor,
                              animationIterationCount: isHighlighted ? 2 : undefined,
                            }}
                          >
                            <div className="flex items-baseline justify-between gap-4">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[15px] font-medium leading-snug">
                                  {item.name}
                                </span>
                                {item.note && !item.note.includes('Spread') && !item.note.includes('Wholewheat') && !item.note.includes('Add Cottage') && (
                                  <span
                                    className="font-serif italic text-[14px]"
                                    style={{ color: activeChapter.mutedColor }}
                                  >
                                    ({item.note})
                                  </span>
                                )}
                                {item.tags?.map((tag) => (
                                  <TagBadge
                                    key={tag}
                                    tag={tag}
                                    isDark={activeChapter.isDark}
                                    chapterId={activeChapter.id}
                                  />
                                ))}
                              </div>
                              <span className="text-[14.5px] font-medium tabular-nums shrink-0">
                                {item.price}
                              </span>
                            </div>

                            {(item.description || item.kcal) && (
                              <div className="mt-1.5 flex items-baseline justify-between gap-4">
                                <p
                                  className="text-[13.5px] leading-[1.55] font-light"
                                  style={{ color: activeChapter.mutedColor }}
                                >
                                  {item.description}
                                </p>
                                {item.kcal && (
                                  <span
                                    className="text-[11px] font-light tabular-nums shrink-0 whitespace-nowrap"
                                    style={{ color: activeChapter.mutedColor }}
                                  >
                                    {item.kcal}
                                  </span>
                                )}
                              </div>
                            )}

                            {item.note &&
                              (item.note.includes('Spread') ||
                                item.note.includes('Wholewheat') ||
                                item.note.includes('Add Cottage')) && (
                                <p
                                  className="mt-1.5 text-[12px] italic font-light"
                                  style={{ color: activeChapter.accentColor }}
                                >
                                  {item.note}
                                </p>
                              )}

                            {item.variants && (
                              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
                                {item.variants.map((variant) => (
                                  <span
                                    key={variant.label}
                                    className="inline-flex items-center gap-1.5 text-[12px] font-light"
                                    style={{ color: activeChapter.mutedColor }}
                                  >
                                    <span>· {variant.label}</span>
                                    {variant.tag && (
                                      <TagBadge
                                        tag={variant.tag}
                                        isDark={activeChapter.isDark}
                                        chapterId={activeChapter.id}
                                      />
                                    )}
                                    {variant.priceAdd && (
                                      <span className="tabular-nums opacity-85">
                                        {variant.priceAdd}
                                      </span>
                                    )}
                                  </span>
                                ))}
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>

                    {category.addons && (
                      <div
                        className="mt-5 pt-4 pb-1 px-4 rounded-sm"
                        style={{ backgroundColor: activeChapter.surfaceTint }}
                      >
                        <p
                          className="text-[11px] font-medium tracking-[0.2em] uppercase mb-2.5"
                          style={{ color: activeChapter.accentColor }}
                        >
                          {category.addonsTitle}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 pb-3">
                          {category.addons.map((addon) => (
                            <div
                              key={addon.label}
                              className="flex items-baseline justify-between gap-2 text-[12.5px]"
                            >
                              <span
                                className="font-light"
                                style={{ color: activeChapter.mutedColor }}
                              >
                                {addon.label}
                              </span>
                              <span className="tabular-nums font-medium shrink-0">
                                {addon.price}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {category.footnote && (
                      <div
                        className="mt-6 pt-5 border-t"
                        style={{ borderColor: activeChapter.dividerColor }}
                      >
                        <p
                          className="text-[11px] font-medium tracking-[0.2em] uppercase mb-1.5"
                          style={{ color: activeChapter.accentColor }}
                        >
                          Desserts
                        </p>
                        <p
                          className="font-serif italic text-[17.5px] leading-snug"
                          style={{ color: activeChapter.mutedColor }}
                        >
                          {category.footnote.replace(/^Desserts\s—\s/, '')}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
};
