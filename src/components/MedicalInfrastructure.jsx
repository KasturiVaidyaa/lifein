import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { MEDICAL_INFRASTRUCTURE } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

export default function MedicalInfrastructure() {
  const { t } = useLanguage();
  const [failedImages, setFailedImages] = useState({});

  return (
    <section id="infrastructure" className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="eyebrow-line" />
              <span className="text-[11px] font-bold text-ink-subtle">03</span>
            </div>
            <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-ink">
              {t.infrastructure.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-ink-muted md:text-right max-w-sm">
            {t.infrastructure.subtitle}
          </p>
        </div>

        {/* 5-Column Horizontal Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {MEDICAL_INFRASTRUCTURE.map((unit) => {
            const localized = t.infrastructure.items[unit.number] || {};
            const title = localized.title || unit.title;
            const alt = localized.alt || unit.alt;
            const isFailed = failedImages[unit.number];

            return (
              <article key={unit.number} className="group flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-surface-tint border border-surface-border shadow-soft">
                  {isFailed ? (
                    <div className="flex h-full w-full flex-col items-center justify-center text-ink-subtle p-3 text-center">
                      <Building2 className="h-6 w-6 mb-1 opacity-60" />
                      <span className="text-[11px]">{title}</span>
                    </div>
                  ) : (
                    <img
                      src={unit.image}
                      alt={alt}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [unit.number]: true }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <h3 className="text-xs sm:text-[13px] font-bold text-ink">{title}</h3>
                  <span className="text-[11px] font-bold text-accent shrink-0">{unit.number}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
