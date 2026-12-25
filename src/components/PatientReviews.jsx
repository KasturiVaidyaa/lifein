import { useState } from 'react';
import { PATIENT_REVIEW_SLIDES } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

export default function PatientReviews() {
  const { t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);

  const visibleReviews = PATIENT_REVIEW_SLIDES[activeSlide] || PATIENT_REVIEW_SLIDES[0];
  const localizedSlide = t.reviews.slides[activeSlide] || [];

  return (
    <section
      id="reviews"
      className="bg-white py-14 sm:py-16 border-t border-surface-border"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-[30px] font-extrabold tracking-tight text-ink">
            {t.reviews.prefix}{' '}
            <span className="text-primary">{t.reviews.accent}</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-ink-muted">{t.reviews.subtitle}</p>
        </div>

        {/* 3-Column Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleReviews.map((review, index) => {
            const localizedReview = localizedSlide[index] || {};
            const meta = localizedReview.meta !== undefined ? localizedReview.meta : review.meta;
            const quote = localizedReview.quote || review.quote;

            return (
              <article
                key={`${activeSlide}-${review.name}-${index}`}
                className="flex flex-col rounded-2xl bg-white border border-surface-border p-6 shadow-soft transition hover:shadow-card"
              >
                <div className="flex items-center gap-3 pb-4 border-b border-surface-border/70">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      review.tone === 'orange'
                        ? 'bg-accent-peach text-accent'
                        : 'bg-primary-light text-primary'
                    }`}
                  >
                    {review.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-ink truncate">{review.name}</h3>
                    {meta && (
                      <p className="text-[11px] text-ink-subtle leading-snug">{meta}</p>
                    )}
                  </div>
                </div>

                <div className="pt-4">
                  <span
                    aria-hidden="true"
                    className="block font-serif text-4xl leading-none text-primary mb-2"
                  >
                    “
                  </span>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-ink-muted">
                    {quote}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Pagination Dots */}
        <div
          className="mt-8 flex items-center justify-center gap-2"
          role="tablist"
          aria-label={t.reviews.pagesAria}
        >
          {PATIENT_REVIEW_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={activeSlide === idx}
              aria-label={`${t.reviews.showPageAria} ${idx + 1}`}
              onClick={() => setActiveSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                activeSlide === idx
                  ? 'w-6 bg-primary'
                  : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
