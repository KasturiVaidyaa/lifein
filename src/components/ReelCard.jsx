import { useState } from 'react';
import { Play, Instagram, ExternalLink } from 'lucide-react';

/**
 * Reusable Instagram Reel card component.
 * Displays the Reel cover image (or a clean replaceable placeholder if unavailable)
 * with a centered play button. Clicking opens the exact Instagram Reel in a new tab.
 */
export default function ReelCard({ reel }) {
  const [imageError, setImageError] = useState(false);
  const showImage = Boolean(reel.coverImage && !imageError);

  return (
    <a
      href={reel.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        reel.title
          ? `Watch "${reel.title}" on Instagram (opens in a new tab)`
          : 'Watch Instagram Reel (opens in a new tab)'
      }
      className="group relative block aspect-[9/16] w-full overflow-hidden rounded-2xl bg-primary-light border border-surface-border shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-cardHover focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      {/* Official Cover Image or Clean Replaceable Placeholder */}
      {showImage ? (
        <img
          src={reel.coverImage}
          alt={reel.title || 'Lifein Hospital Instagram Reel cover'}
          loading="lazy"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-primary-light to-surface-tint p-4 text-center">
          <Instagram className="h-7 w-7 text-primary/40 mb-2" />
          {reel.title && (
            <span className="text-[11px] font-semibold text-ink-muted leading-snug">
              {reel.title}
            </span>
          )}
        </div>
      )}

      {/* Subtle hover darkening for polish */}
      <div className="pointer-events-none absolute inset-0 bg-navy/0 transition-colors duration-300 group-hover:bg-navy/15" />

      {/* Crisp centered circular play button (sized to cleanly overlay IG's center badge) */}
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="flex w-[34%] max-w-[60px] aspect-square items-center justify-center rounded-full bg-white text-primary shadow-lg ring-4 ring-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white group-hover:ring-white/60">
          <Play className="w-[40%] h-[40%] ml-[6%] fill-current" />
        </span>
      </span>

      {/* Top-right subtle external link cue on hover */}
      <span className="pointer-events-none absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-navy/65 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
        <ExternalLink className="h-3.5 w-3.5" />
      </span>

      {/* Optional Reel Title caption on hover (keeps default cover unobstructed) */}
      {reel.title && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 via-navy/35 to-transparent px-3 pt-8 pb-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <p className="text-[11px] font-semibold text-white leading-tight truncate">
            {reel.title}
          </p>
        </div>
      )}
    </a>
  );
}
