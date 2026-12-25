import { useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Instagram } from 'lucide-react';
import { INSTAGRAM_REELS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

export default function InstagramReelsStrip({ sectionTitle = '' }) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [notice, setNotice] = useState('');

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? INSTAGRAM_REELS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === INSTAGRAM_REELS.length - 1 ? 0 : prev + 1));
  };

  const handleReelClick = (reel, idx) => {
    const localizedTitle = t.highlights.titles[reel.id] || reel.title;
    if (reel.instagramUrl && reel.instagramUrl.trim() !== '') {
      window.open(reel.instagramUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setActiveIndex(idx);
    setNotice(`${localizedTitle}: ${t.reelsStrip.comingSoonMessage}`);
    setTimeout(() => {
      setNotice((curr) => (curr.startsWith(localizedTitle) ? '' : curr));
    }, 3500);
  };

  const orderedReels = [
    ...INSTAGRAM_REELS.slice(activeIndex),
    ...INSTAGRAM_REELS.slice(0, activeIndex),
  ];

  return (
    <section
      id="reels"
      aria-label={t.reelsStrip.sectionAria}
      className="bg-surface-tint py-12 sm:py-14 border-t border-surface-border/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            {sectionTitle ? (
              <div className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 text-primary" />
                <h3 className="text-base sm:text-lg font-bold text-ink">{sectionTitle}</h3>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-xs font-semibold text-ink-subtle">
                <Instagram className="h-4 w-4 text-primary" />
                <span>{t.reelsStrip.label}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t.reelsStrip.prevAria}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-surface-border text-ink-muted shadow-soft hover:border-primary hover:text-primary transition"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={t.reelsStrip.nextAria}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-surface-border text-ink-muted shadow-soft hover:border-primary hover:text-primary transition"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4 lg:gap-5 overflow-hidden pr-2">
          {orderedReels.map((reel, idx) => {
            const isFeatured = idx === 0;
            const isPeek = idx === 4;
            const hasUrl = Boolean(reel.instagramUrl && reel.instagramUrl.trim());
            const originalIndex = INSTAGRAM_REELS.findIndex((item) => item.id === reel.id);
            const localizedTitle = t.highlights.titles[reel.id] || reel.title;
            const cover = reel.coverImage || reel.thumbnail;

            return (
              <button
                key={reel.id}
                type="button"
                onClick={() => handleReelClick(reel, originalIndex)}
                aria-label={
                  hasUrl
                    ? `${t.reelsStrip.openOnInstagram} ${localizedTitle} ${t.reelsStrip.onInstagram}`
                    : `${localizedTitle} ${t.reelsStrip.comingSoonSuffix}`
                }
                className={`group relative shrink-0 overflow-hidden rounded-2xl bg-surface-muted transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isFeatured
                    ? 'w-[30%] h-[340px] lg:h-[375px] border-2 border-primary/80 shadow-card'
                    : isPeek
                    ? 'w-[12%] h-[250px] lg:h-[280px] border border-slate-300/70 opacity-80'
                    : 'w-[18%] h-[250px] lg:h-[280px] border border-slate-300/80 hover:border-primary/60 hover:shadow-soft'
                }`}
              >
                {cover && (
                  <img
                    src={cover}
                    alt={localizedTitle}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                )}

                {!isPeek && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:text-primary">
                      <Play className="h-4 w-4 ml-0.5 fill-current" />
                    </span>
                  </span>
                )}

                {hasUrl && !isPeek && (
                  <span className="absolute bottom-3 left-3 right-3 rounded-lg bg-navy/75 backdrop-blur px-2.5 py-1.5 text-[11px] font-medium text-white truncate">
                    {localizedTitle} • {t.footer.instagram}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex md:hidden gap-3.5 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory">
          {INSTAGRAM_REELS.map((reel, idx) => {
            const isFeatured = idx === activeIndex;
            const hasUrl = Boolean(reel.instagramUrl && reel.instagramUrl.trim());
            const localizedTitle = t.highlights.titles[reel.id] || reel.title;
            const cover = reel.coverImage || reel.thumbnail;

            return (
              <button
                key={reel.id}
                type="button"
                onClick={() => handleReelClick(reel, idx)}
                className={`relative shrink-0 snap-start overflow-hidden rounded-2xl bg-surface-muted w-[68vw] max-w-[260px] h-[300px] transition ${
                  isFeatured
                    ? 'border-2 border-primary shadow-card'
                    : 'border border-slate-300/80'
                }`}
                aria-label={
                  hasUrl
                    ? `${t.reelsStrip.openOnInstagram} ${localizedTitle} ${t.reelsStrip.onInstagram}`
                    : `${localizedTitle} ${t.reelsStrip.comingSoonSuffix}`
                }
              >
                {cover && (
                  <img
                    src={cover}
                    alt={localizedTitle}
                    className="h-full w-full object-cover object-center"
                  />
                )}
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink shadow-md">
                    <Play className="h-5 w-5 ml-0.5 fill-current" />
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {notice && (
          <div
            role="status"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-white border border-surface-border px-4 py-1.5 text-xs font-medium text-ink-muted shadow-soft"
          >
            <Instagram className="h-3.5 w-3.5 text-primary" />
            <span>{notice}</span>
          </div>
        )}
      </div>
    </section>
  );
}
