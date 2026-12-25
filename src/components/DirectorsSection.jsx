import { useState } from 'react';
import { UserRound } from 'lucide-react';
import { DIRECTORS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

export default function DirectorsSection() {
  const { t } = useLanguage();
  const [failedPhotos, setFailedPhotos] = useState({});

  return (
    <section id="directors" className="bg-surface-tint pt-14 pb-12 sm:pt-16 sm:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow & Heading */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="eyebrow-line" />
            <span className="text-[11px] font-bold text-ink-subtle">01</span>
          </div>
          <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-ink">
            {t.directorsTitle}
          </h2>
        </div>

        {/* Quote Box */}
        <div className="rounded-2xl bg-white border border-surface-border px-6 py-5 sm:px-8 sm:py-6 shadow-soft mb-10">
          <p className="text-sm sm:text-[15px] leading-relaxed text-ink-muted max-w-4xl">
            At Lifein Multispeciality Hospital, we believe that quality healthcare should be
            accessible to everyone. Our vision is to provide dependable medical care, modern
            facilities and compassionate support to every patient. We remain committed to taking a
            new chapter of healthcare forward in Rahuri.
          </p>
        </div>

        {/* 3 Director Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {DIRECTORS.map((director) => {
            const hasPhoto = Boolean(director.photo && !failedPhotos[director.number]);

            return (
              <article key={director.number} className="flex flex-col">
                {/* Portrait Frame */}
                <div className="relative aspect-[4/4.8] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#A6AAB1] to-[#8C919A] shadow-card border border-white/60">
                  {hasPhoto ? (
                    <img
                      src={director.photo}
                      alt={`${director.name} — ${director.designation}`}
                      onError={() =>
                        setFailedPhotos((prev) => ({ ...prev, [director.number]: true }))
                      }
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white/90">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-4">
                        <UserRound className="h-12 w-12 text-white/90" />
                      </div>
                      <span className="text-lg font-bold tracking-wide">{director.initials}</span>
                      <span className="mt-1 rounded-full bg-navy/35 px-3 py-1 text-[11px] font-medium text-white/90">
                        {director.placeholderLabel}
                      </span>
                    </div>
                  )}
                </div>

                {/* Caption Details */}
                <div className="mt-4">
                  <span className="block text-[11px] font-bold text-ink-subtle mb-1">
                    {director.number}
                  </span>
                  <h3 className="text-[15px] font-bold text-ink leading-snug">{director.name}</h3>
                  <p className="text-xs font-semibold text-primary mt-0.5">{director.designation}</p>
                  <p className="text-xs leading-relaxed text-ink-muted mt-2">{director.bio}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
