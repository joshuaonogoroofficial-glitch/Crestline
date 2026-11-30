import type { CSSProperties } from 'react';

export type RoofPhotoVariant = 'asphalt' | 'metal' | 'slate' | 'shake' | 'before' | 'after';

type RoofPhotoProps = {
  variant: RoofPhotoVariant;
  className?: string;
};

const housePhoto = 'https://normerica.com/wp-content/uploads/2024/11/Modern-Farmhouse-Exterior-Aerial-View-Front-Close-Normerica-Timber-Homes.webp';

const imageLabels: Record<RoofPhotoVariant, string> = {
  asphalt: 'Dimensional shingle grain',
  metal: 'Standing-seam rib finish',
  slate: 'Weathered slate grain',
  shake: 'Natural cedar grain',
  before: 'Damaged roof before restoration',
  after: 'Crisp architectural roof',
};

const imageFilters: Record<RoofPhotoVariant, CSSProperties> = {
  asphalt: { filter: 'saturate(.86) contrast(1.16) brightness(.84)' },
  metal: { filter: 'saturate(.72) sepia(.18) hue-rotate(342deg) contrast(1.14) brightness(.86)' },
  slate: { filter: 'saturate(.74) hue-rotate(8deg) contrast(1.08) brightness(.9)' },
  shake: { filter: 'saturate(1.02) sepia(.28) hue-rotate(345deg) contrast(1.08) brightness(.88)' },
  before: { filter: 'saturate(.42) sepia(.16) brightness(.7) contrast(.86)' },
  after: { filter: 'saturate(1.08) contrast(1.12) brightness(1.02)' },
};

const grainStyles: Record<RoofPhotoVariant, string> = {
  asphalt: 'repeating-linear-gradient(135deg, rgba(255,255,255,.18) 0 1px, transparent 1px 4px)',
  metal: 'repeating-linear-gradient(90deg, rgba(255,255,255,.25) 0 1px, transparent 1px 5px)',
  slate: 'repeating-linear-gradient(0deg, rgba(210,224,226,.28) 0 1px, transparent 1px 5px)',
  shake: 'repeating-linear-gradient(90deg, rgba(225,177,116,.28) 0 2px, transparent 2px 6px)',
  before: 'repeating-linear-gradient(135deg, rgba(63,84,62,.26) 0 2px, transparent 2px 7px)',
  after: 'linear-gradient(90deg, rgba(255,255,255,.18), transparent 45%, rgba(0,0,0,.16))',
};

export default function RoofPhoto({ variant, className = '' }: RoofPhotoProps) {
  const isMaterial = variant !== 'before' && variant !== 'after';
  const imageStyle: CSSProperties = {
    ...imageFilters[variant],
    objectPosition: '50% 52%',
  };

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <div className="absolute inset-0 origin-[50%_50%] scale-[2.7] sm:scale-[1.65] lg:scale-[1.35]">
        <img
          src={housePhoto}
          alt="Aerial view of a modern white board-and-batten farmhouse with a dark pitched roof, dormers, and green lawn"
          className="absolute inset-0 h-full w-full object-cover"
          style={imageStyle}
          draggable={false}
        />
        <div
          className="pointer-events-none absolute inset-0 mix-blend-soft-light"
          style={{ background: grainStyles[variant], opacity: isMaterial ? 0.42 : variant === 'before' ? 0.56 : 0.32 }}
        />
      </div>

      {isMaterial && (
        <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-slate-800/80 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-alabaster backdrop-blur-sm">
          <span
            className="h-2.5 w-2.5 rounded-full border border-white/30"
            style={{ background: grainStyles[variant] }}
          />
          {imageLabels[variant]}
        </div>
      )}
    </div>
  );
}
