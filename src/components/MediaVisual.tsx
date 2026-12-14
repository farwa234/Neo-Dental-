import { useState } from 'react';
import { VisualDiagramVariant } from '../data/clinicData';

interface MediaVisualProps {
  visualType: 'photo' | 'diagram';
  imageSrc?: string;
  imageAlt: string;
  diagramVariant?: VisualDiagramVariant;
  className?: string;
  eager?: boolean;
}

export function ClinicalDiagram({
  variant = 'orthodontics',
  className = '',
}: {
  variant?: VisualDiagramVariant;
  className?: string;
}) {
  if (variant === 'orthodontics') {
    return (
      <div
        className={`relative w-full h-full bg-[#EEF3FC] flex items-center justify-center overflow-hidden ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
          <rect width="400" height="300" fill="#EEF3FC" />
          <circle cx="200" cy="150" r="110" stroke="#1749D1" strokeOpacity="0.14" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="200" cy="150" r="76" stroke="#1749D1" strokeOpacity="0.24" strokeWidth="1.5" />
          <path
            d="M110 170C110 105 148 72 200 72C252 72 290 105 290 170"
            stroke="#1749D1"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M128 174C128 122 158 92 200 92C242 92 272 122 272 174"
            stroke="#FF8959"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="4 5"
          />
          {[
            [132, 146],
            [146, 114],
            [172, 95],
            [200, 90],
            [228, 95],
            [254, 114],
            [268, 146],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <rect
                x={cx - 10}
                y={cy - 12}
                width="20"
                height="24"
                rx="7"
                fill="#FFFFFF"
                stroke="#1749D1"
                strokeWidth="2"
              />
              <circle cx={cx} cy={cy} r="2.5" fill={idx === 3 ? '#FF8959' : '#1749D1'} />
            </g>
          ))}
          <text
            x="200"
            y="228"
            textAnchor="middle"
            fill="#20232B"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="0.08em"
          >
            ARCH SYMMETRY · 3D ALIGNER MAP
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'endodontics') {
    return (
      <div
        className={`relative w-full h-full bg-[#20232B] flex items-center justify-center overflow-hidden ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
          <rect width="400" height="300" fill="#20232B" />
          <g stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="1">
            <line x1="0" y1="75" x2="400" y2="75" />
            <line x1="0" y1="150" x2="400" y2="150" />
            <line x1="0" y1="225" x2="400" y2="225" />
            <line x1="100" y1="0" x2="100" y2="300" />
            <line x1="200" y1="0" x2="200" y2="300" />
            <line x1="300" y1="0" x2="300" y2="300" />
          </g>
          <path
            d="M158 76C150 76 140 88 144 114C147 136 159 156 164 190C167 212 173 228 180 228C187 228 190 198 200 198C210 198 213 228 220 228C227 228 233 212 236 190C241 156 253 136 256 114C260 88 250 76 242 76C228 76 218 84 200 84C182 84 172 76 158 76Z"
            fill="#FFFFFF"
            fillOpacity="0.06"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <path d="M180 124C178 156 178 190 180 222" stroke="#FF8959" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M220 124C222 156 222 190 220 222" stroke="#FF8959" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="200" cy="122" r="44" stroke="#1749D1" strokeWidth="1.75" strokeDasharray="5 5" />
          <circle cx="200" cy="122" r="18" fill="#1749D1" fillOpacity="0.35" stroke="#6090FF" strokeWidth="1.5" />
          <text
            x="200"
            y="264"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="0.08em"
          >
            20X MICROSCOPIC APEX SEAL
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'crowns') {
    return (
      <div
        className={`relative w-full h-full bg-[#F1F5FB] flex items-center justify-center overflow-hidden ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
          <rect width="400" height="300" fill="#F1F5FB" />
          <circle cx="200" cy="142" r="95" fill="#FFFFFF" stroke="#1749D1" strokeOpacity="0.15" strokeWidth="1.5" />
          <path
            d="M148 118C148 92 170 82 200 82C230 82 252 92 252 118L244 168C242 180 232 186 200 186C168 186 158 180 156 168L148 118Z"
            fill="#FFFFFF"
            stroke="#1749D1"
            strokeWidth="2.5"
          />
          <path
            d="M164 118C176 126 188 124 200 118C212 124 224 126 236 118"
            stroke="#FF8959"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M158 194H242"
            stroke="#20232B"
            strokeOpacity="0.3"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <text
            x="200"
            y="246"
            textAnchor="middle"
            fill="#20232B"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="0.08em"
          >
            MONOLITHIC CERAMIC · 25μm MARGIN
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'pediatric') {
    return (
      <div
        className={`relative w-full h-full bg-[#FFF5F0] flex items-center justify-center overflow-hidden ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
          <rect width="400" height="300" fill="#FFF5F0" />
          <circle cx="135" cy="130" r="56" fill="#FF8959" fillOpacity="0.14" />
          <circle cx="255" cy="158" r="72" fill="#1749D1" fillOpacity="0.08" />
          <path
            d="M126 146C146 196 254 196 274 146"
            stroke="#1749D1"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="155" cy="112" r="8" fill="#20232B" />
          <circle cx="245" cy="112" r="8" fill="#20232B" />
          <circle cx="122" cy="134" r="10" fill="#FF8959" fillOpacity="0.45" />
          <circle cx="278" cy="134" r="10" fill="#FF8959" fillOpacity="0.45" />
          <text
            x="200"
            y="246"
            textAnchor="middle"
            fill="#20232B"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="0.08em"
          >
            GENTLE FAMILY & PEDIATRIC CARE
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'blog-habits') {
    return (
      <div
        className={`relative w-full h-full bg-[#1749D1] flex items-center justify-center overflow-hidden ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
          <rect width="400" height="300" fill="#1749D1" />
          <circle cx="330" cy="56" r="80" fill="#FFFFFF" fillOpacity="0.06" />
          <circle cx="70" cy="248" r="64" fill="#FF8959" fillOpacity="0.22" />
          {[0, 1, 2, 3, 4].map((step) => (
            <g key={step} transform={`translate(${54 + step * 62}, ${112 - (step % 2) * 14})`}>
              <rect width="46" height="84" rx="14" fill="#FFFFFF" fillOpacity="0.14" stroke="#FFFFFF" strokeOpacity="0.4" />
              <text
                x="23"
                y="34"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="13"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                0{step + 1}
              </text>
              <circle cx="23" cy="58" r="6" fill={step === 2 ? '#FF8959' : '#FFFFFF'} />
            </g>
          ))}
          <text
            x="200"
            y="248"
            textAnchor="middle"
            fill="#E2E8F0"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="0.08em"
          >
            5 DAILY ENAMEL HABITS
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full bg-[#EEF3FC] flex items-center justify-center overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
        <rect width="400" height="300" fill="#EEF3FC" />
        <rect x="64" y="54" width="272" height="168" rx="18" fill="#FFFFFF" stroke="#1749D1" strokeOpacity="0.2" strokeWidth="1.5" />
        <line x1="94" y1="106" x2="306" y2="106" stroke="#1749D1" strokeOpacity="0.15" strokeWidth="2" />
        <circle cx="122" cy="106" r="10" fill="#1749D1" />
        <circle cx="200" cy="106" r="10" fill="#FF8959" />
        <circle cx="278" cy="106" r="10" fill="#1749D1" />
        <rect x="96" y="138" width="52" height="10" rx="5" fill="#20232B" fillOpacity="0.15" />
        <rect x="174" y="138" width="52" height="10" rx="5" fill="#FF8959" fillOpacity="0.45" />
        <rect x="252" y="138" width="52" height="10" rx="5" fill="#20232B" fillOpacity="0.15" />
        <rect x="116" y="162" width="168" height="12" rx="6" fill="#1749D1" fillOpacity="0.12" />
        <text
          x="200"
          y="256"
          textAnchor="middle"
          fill="#20232B"
          fontSize="11"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="0.08em"
        >
          BIANNUAL PREVENTIVE CARE CYCLE
        </text>
      </svg>
    </div>
  );
}

export function ClinicianEditorialCard({
  initials,
  accentTone,
  specialtyTag,
}: {
  initials: string;
  accentTone: 'cobalt' | 'orange';
  specialtyTag: string;
}) {
  const isOrange = accentTone === 'orange';
  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between p-6 overflow-hidden ${
        isOrange ? 'bg-[#FFF5F0]' : 'bg-[#EEF3FC]'
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 240 240"
        className="absolute -right-10 -bottom-10 w-56 h-56 opacity-35"
        fill="none"
      >
        <circle
          cx="120"
          cy="120"
          r="96"
          stroke={isOrange ? '#FF8959' : '#1749D1'}
          strokeWidth="1.5"
          strokeDasharray="5 5"
        />
        <circle
          cx="120"
          cy="120"
          r="62"
          stroke={isOrange ? '#FF8959' : '#1749D1'}
          strokeWidth="1.5"
        />
      </svg>

      <p className="relative z-10 text-[11px] font-mono tracking-wider text-[#20232B]/60">
        DEMO CLINICIAN
      </p>

      <div className="relative z-10 flex items-center justify-center my-6">
        <div
          className={`w-24 h-24 rounded-2xl flex items-center justify-center text-2xl font-extrabold tracking-tight font-[family-name:var(--font-display)] ${
            isOrange
              ? 'bg-[#FF8959] text-[#20232B]'
              : 'bg-[#1749D1] text-white'
          }`}
        >
          {initials}
        </div>
      </div>

      <p className="relative z-10 text-xs font-medium text-[#20232B]/70 leading-snug">
        {specialtyTag}
      </p>
    </div>
  );
}

export function MediaVisual({
  visualType,
  imageSrc,
  imageAlt,
  diagramVariant = 'orthodontics',
  className = '',
  eager = true,
}: MediaVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (visualType === 'diagram' || !imageSrc || hasError) {
    return <ClinicalDiagram variant={diagramVariant} className={className} />;
  }

  return (
    <img
      src={imageSrc}
      alt={imageAlt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
