import { Instagram } from 'lucide-react';
import { HOSPITAL_HIGHLIGHTS_REELS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import ReelCard from './ReelCard';

/**
 * Hospital Highlights Section
 * Displays six official Instagram Reel cards from Lifein Multispeciality Hospital.
 * Positioned between the Directors section and Medical Infrastructure.
 */
export default function HospitalHighlights() {
  const { t } = useLanguage();

  return (
    <section
      id="hospital-highlights"
      aria-labelledby="hospital-highlights-heading"
      className="bg-surface-tint pb-14 sm:pb-16 pt-2"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-5 sm:p-8 shadow-soft border border-surface-border/90">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="eyebrow-line-blue" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  {t.highlights.eyebrow}
                </span>
              </div>
              <h2
                id="hospital-highlights-heading"
                className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-ink"
              >
                {t.highlights.titleStart}{' '}
                <span className="text-primary">{t.highlights.titleAccent}</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-primary-light border border-blue-100 px-4 py-2 text-xs font-semibold text-primary self-start sm:self-auto">
              <Instagram className="h-4 w-4 shrink-0" />
              <span>{t.highlights.tapHint}</span>
            </div>
          </div>

          {/* 6 Responsive Reel Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
            {HOSPITAL_HIGHLIGHTS_REELS.map((reel) => (
              <ReelCard key={reel.id} reel={reel} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
