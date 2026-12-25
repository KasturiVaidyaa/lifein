import { useState } from 'react';
import { ImageIcon } from 'lucide-react';
import { GALLERY_STRIP_IMAGES } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

/**
 * Expanding Horizontal Image Gallery Strip
 */
export default function GalleryStrip() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState({});

  const markFailed = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section aria-label={t.gallery.sectionAria} className="bg-surface-tint pb-14 sm:pb-16 pt-2">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-4 sm:p-6 shadow-soft border border-surface-border/80">
          {/* Desktop & Tablet Accordion Strip */}
          <div className="hidden md:flex items-stretch gap-3 lg:gap-4 h-[310px] lg:h-[360px]">
            {GALLERY_STRIP_IMAGES.map((item, idx) => {
              const caption = t.gallery.captions[item.id] || item.caption;
              const isActive = idx === activeIndex;
              const isFailed = failedImages[item.id];

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-label={`${t.gallery.viewPhotoPrefix} ${caption}`}
                  className={`gallery-card relative overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? 'flex-[3.4] ring-2 ring-blue-300 shadow-card'
                      : 'flex-[0.85] hover:flex-[1.1] opacity-95 hover:opacity-100'
                  }`}
                >
                  {isFailed ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-surface-muted p-4 text-center text-ink-subtle">
                      <ImageIcon className="h-7 w-7 mb-2 opacity-60" />
                      {isActive && (
                        <span className="text-xs font-medium">
                          {caption} {t.gallery.placeholderSuffix}
                        </span>
                      )}
                    </div>
                  ) : (
                    <img
                      src={item.src}
                      alt={caption}
                      onError={() => markFailed(item.id)}
                      className="h-full w-full object-cover object-center"
                    />
                  )}
                  <div
                    className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/65 via-navy/20 to-transparent p-4 text-left transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <p className="text-xs sm:text-sm font-semibold text-white">{caption}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile Responsive Horizontal Grid */}
          <div className="grid grid-cols-2 gap-3 md:hidden">
            {GALLERY_STRIP_IMAGES.map((item, idx) => {
              const caption = t.gallery.captions[item.id] || item.caption;
              const isFirst = idx === 0;
              const isFailed = failedImages[item.id];

              return (
                <div
                  key={item.id}
                  className={`relative overflow-hidden rounded-2xl bg-surface-muted ${
                    isFirst ? 'col-span-2 aspect-[16/10]' : 'aspect-[4/5]'
                  }`}
                >
                  {isFailed ? (
                    <div className="flex h-full w-full flex-col items-center justify-center p-3 text-center text-ink-subtle">
                      <ImageIcon className="h-6 w-6 mb-1 opacity-60" />
                      <span className="text-[11px] font-medium">{caption}</span>
                    </div>
                  ) : (
                    <img
                      src={item.src}
                      alt={caption}
                      onError={() => markFailed(item.id)}
                      className="h-full w-full object-cover object-center"
                    />
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/65 to-transparent p-2.5">
                    <p className="text-[11px] font-semibold text-white">{caption}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
