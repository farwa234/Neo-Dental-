interface MarqueeStripProps {
  phrases: string[];
  variant?: 'cobalt' | 'editorial';
}

export function MarqueeStrip({ phrases, variant = 'cobalt' }: MarqueeStripProps) {
  const isCobalt = variant === 'cobalt';

  // Repeat phrases enough times per half-track so even ultrawide viewports have zero gaps
  const halfTrackItems = [...phrases, ...phrases, ...phrases];

  return (
    <div
      className={`marquee-group w-full overflow-hidden select-none ${
        isCobalt
          ? 'bg-[#1749D1] text-white py-4 sm:py-5 border-y border-[#1138A6]'
          : 'bg-[#20232B] text-white/90 py-3 sm:py-3.5 border-t border-white/10 border-b border-white/10'
      }`}
      aria-label={phrases.join(' ')}
    >
      <div className={isCobalt ? 'marquee-track' : 'marquee-track-slow'}>
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex items-center shrink-0"
          >
            {halfTrackItems.map((phrase, idx) => (
              <span
                key={`${dupIndex}-${idx}`}
                className="inline-flex items-center shrink-0"
              >
                <span
                  className={`font-[family-name:var(--font-display)] tracking-[0.14em] uppercase whitespace-nowrap ${
                    isCobalt
                      ? 'text-xs sm:text-sm font-bold px-5 sm:px-7'
                      : 'text-[11px] sm:text-xs font-semibold px-4 sm:px-6 text-white/85'
                  }`}
                >
                  {phrase}
                </span>
                <span
                  className="text-[#FF8959] text-sm sm:text-base leading-none shrink-0"
                  aria-hidden="true"
                >
                  •
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
