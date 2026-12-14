import { PointerEvent, KeyboardEvent, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  beforeAlt,
  afterSrc,
  afterAlt,
  beforeLabel = 'Before',
  afterLabel = 'After',
  className = '',
}: BeforeAfterSliderProps) {
  const [splitPercent, setSplitPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const updateSplitFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setSplitPercent(clamped);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPercent((prev) => Math.max(4, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPercent((prev) => Math.min(96, prev + 5));
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Before and after dental crown comparison slider"
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={Math.round(splitPercent)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={`relative w-full h-full overflow-hidden select-none touch-none cursor-ew-resize bg-[#F7F9FC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1749D1] ${className}`}
    >
      {/* Right / Base Layer: After */}
      <img
        src={afterSrc}
        alt={afterAlt}
        referrerPolicy="no-referrer"
        loading="eager"
        draggable={false}
        className="w-full h-full object-cover pointer-events-none select-none"
      />

      {/* Left / Clipped Layer: Before */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={beforeAlt}
          referrerPolicy="no-referrer"
          loading="eager"
          draggable={false}
          className="w-full h-full object-cover pointer-events-none select-none"
        />
      </div>

      {/* Subtle Corner Comparison Labels */}
      <span className="pointer-events-none absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-sm border border-[#20232B]/12 text-[11px] font-semibold text-[#20232B] shadow-xs">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute top-3 right-3 z-10 px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-sm border border-[#20232B]/12 text-[11px] font-semibold text-[#1749D1] shadow-xs">
        {afterLabel}
      </span>

      {/* Vertical Divider Line + Centered Drag Handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2 flex flex-col items-center justify-center"
        style={{ left: `${splitPercent}%` }}
      >
        <div className="w-[2px] h-full bg-white shadow-[0_0_8px_rgba(23,73,209,0.45)]" />
        <div className="absolute w-10 h-10 rounded-full bg-white text-[#1749D1] border border-[#1749D1]/25 shadow-md flex items-center justify-center">
          <MoveHorizontal className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
