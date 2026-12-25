import { MapPin, ExternalLink } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

export default function EmergencyMapBand() {
  const { t } = useLanguage();

  return (
    <section aria-label="Hospital Location and Emergency Helpline">
      {/* Dark Navy Emergency Strip */}
      <div className="bg-navy text-white border-t border-navy-soft">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-accent shrink-0" />
            <span className="text-sm font-bold tracking-tight">{t.emergencyTitle}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] text-slate-300">{t.emergencyHelpline}</span>
            <a
              href={`tel:${HOSPITAL_INFO.emergencyHelpline}`}
              className="text-sm sm:text-base font-bold text-white hover:text-orange-300 transition-colors"
            >
              {HOSPITAL_INFO.emergencyHelpline}
            </a>
          </div>
        </div>
      </div>

      {/* Styled Rahuri / Malharwadi Road Map Band (works reliably online & offline) */}
      <div className="relative h-[240px] sm:h-[280px] w-full overflow-hidden bg-[#EEF0EB] border-b-4 border-accent">
        {/* Clean Map Background SVG closely matching Pages 3, 6, 8 */}
        <svg
          viewBox="0 0 1200 320"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          <rect width="1200" height="320" fill="#F1F3EF" />
          {/* Soft green land/parks */}
          <path d="M0 0 H480 L420 120 L0 95 Z" fill="#E3ECD9" opacity="0.7" />
          <path d="M620 200 L1080 180 L1140 320 L580 320 Z" fill="#E4EDD9" opacity="0.55" />
          {/* River / water accent right side */}
          <path
            d="M890 0 C960 60, 1080 120, 1200 220 L1200 120 C1100 50, 1030 20, 990 0 Z"
            fill="#C7DCEB"
            opacity="0.75"
          />
          {/* Secondary streets */}
          <path d="M0 110 L1200 265" stroke="#FFFFFF" strokeWidth="10" />
          <path d="M120 0 L480 320" stroke="#FFFFFF" strokeWidth="8" />
          <path d="M760 0 L480 320" stroke="#FFFFFF" strokeWidth="10" />
          <path d="M680 0 L610 190 L515 320" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M180 65 L400 40 L630 165 L980 280" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M0 245 L420 215 L600 180 L1200 95" stroke="#E5E8E0" strokeWidth="5" />
          {/* Main Malharwadi Road */}
          <path
            d="M0 78 L360 120 L600 185 L1030 320"
            stroke="#FFFFFF"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d="M0 78 L360 120 L600 185 L1030 320"
            stroke="#DCE1D6"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          {/* Minor block outlines */}
          <rect x="445" y="138" width="44" height="22" rx="3" fill="#E3E6DF" />
          <rect x="640" y="110" width="52" height="26" rx="3" fill="#E3E6DF" />
          <rect x="335" y="160" width="38" height="24" rx="3" fill="#E3E6DF" />
          {/* Labels matching PDF */}
          <text
            x="325"
            y="88"
            fill="#6C756B"
            fontSize="16"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            Rahuri
          </text>
          <text
            x="408"
            y="142"
            fill="#667065"
            fontSize="13"
            fontWeight="600"
            transform="rotate(14 408 142)"
            fontFamily="Inter, sans-serif"
          >
            Malharwadi Road
          </text>
          <text
            x="335"
            y="24"
            fill="#8C948A"
            fontSize="9"
            fontFamily="Inter, sans-serif"
          >
            Local Road
          </text>
          <text
            x="255"
            y="114"
            fill="#8C948A"
            fontSize="9"
            fontFamily="Inter, sans-serif"
          >
            Local Market
          </text>
          <text
            x="640"
            y="165"
            fill="#8C948A"
            fontSize="9"
            fontFamily="Inter, sans-serif"
          >
            Taluka Rahuri
          </text>
        </svg>

        {/* Interactive Pin Link at Center */}
        <a
          href={HOSPITAL_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none"
          aria-label="Open Lifein Multispeciality Hospital location in Google Maps"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 transition-transform duration-300 group-hover:scale-110">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white shadow-lg border-2 border-white">
              <MapPin className="h-5 w-5" />
            </span>
          </span>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur px-3.5 py-1 text-xs font-semibold text-navy shadow-card border border-surface-border group-hover:border-primary group-hover:text-primary transition">
            <span>Lifein Hospital, Rahuri</span>
            <ExternalLink className="h-3 w-3" />
          </span>
        </a>
      </div>
    </section>
  );
}
