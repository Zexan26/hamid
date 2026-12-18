import { useState } from 'react';
import { Compass } from 'lucide-react';
import type { Destination } from '../data/bogorData';

interface DestinationVisualProps {
  destination: Destination;
  className?: string;
}

function MuseumPetaArchivalPlate({ plateCode }: { plateCode?: string }) {
  return (
    <div className="relative h-full w-full bg-[#EFECE3] text-[#1D3530] flex flex-col justify-between p-5 select-none overflow-hidden">
      <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-[#526461] border-b border-[#D7D2C5] pb-2">
        <span>{plateCode ?? 'ARSIP PLATE · 1745'}</span>
        <span>06°34′S · 106°47′E</span>
      </div>

      <svg
        viewBox="0 0 360 155"
        className="w-full h-auto my-auto"
        aria-label="Ilustrasi arsitektur fasad kolonial Museum PETA Bogor"
      >
        {/* Horizon ground line */}
        <line x1="16" y1="132" x2="344" y2="132" stroke="#1D3530" strokeWidth="1.2" />
        <line x1="40" y1="138" x2="320" y2="138" stroke="#9AA59D" strokeWidth="0.75" strokeDasharray="3 3" />

        {/* Left & Right Wings */}
        <rect x="44" y="76" width="66" height="56" fill="#FAF8F2" stroke="#1D3530" strokeWidth="1.2" />
        <rect x="250" y="76" width="66" height="56" fill="#FAF8F2" stroke="#1D3530" strokeWidth="1.2" />
        <polygon points="38,76 77,54 114,76" fill="#D57B5D" fillOpacity="0.22" stroke="#1D3530" strokeWidth="1.2" />
        <polygon points="246,76 283,54 322,76" fill="#D57B5D" fillOpacity="0.22" stroke="#1D3530" strokeWidth="1.2" />

        {/* Side arched windows */}
        <path d="M62 114 V94 a8 8 0 0 1 16 0 v20 z" fill="#DCE3DF" stroke="#1D3530" strokeWidth="1" />
        <path d="M88 114 V94 a6 6 0 0 1 12 0 v20 z" fill="#DCE3DF" stroke="#1D3530" strokeWidth="1" />
        <path d="M260 114 V94 a6 6 0 0 1 12 0 v20 z" fill="#DCE3DF" stroke="#1D3530" strokeWidth="1" />
        <path d="M282 114 V94 a8 8 0 0 1 16 0 v20 z" fill="#DCE3DF" stroke="#1D3530" strokeWidth="1" />

        {/* Central Portico */}
        <rect x="110" y="64" width="140" height="68" fill="#FAF8F2" stroke="#1D3530" strokeWidth="1.4" />
        <polygon points="102,64 180,26 258,64" fill="#E3DEC9" stroke="#1D3530" strokeWidth="1.4" />
        <polygon points="124,60 180,35 236,60" fill="none" stroke="#17594A" strokeWidth="1" />

        {/* Portico Columns */}
        <line x1="126" y1="64" x2="126" y2="132" stroke="#1D3530" strokeWidth="2.2" />
        <line x1="152" y1="64" x2="152" y2="132" stroke="#1D3530" strokeWidth="2.2" />
        <line x1="208" y1="64" x2="208" y2="132" stroke="#1D3530" strokeWidth="2.2" />
        <line x1="234" y1="64" x2="234" y2="132" stroke="#1D3530" strokeWidth="2.2" />

        {/* Central Doorway */}
        <path d="M168 132 V90 a12 12 0 0 1 24 0 v42 z" fill="#17594A" fillOpacity="0.88" stroke="#1D3530" strokeWidth="1.2" />

        {/* Botanical silhouettes */}
        <path d="M24 132 Q28 96 14 78 M24 132 Q34 102 40 86" fill="none" stroke="#17594A" strokeWidth="1.2" />
        <path d="M336 132 Q332 96 346 78 M336 132 Q326 102 320 86" fill="none" stroke="#17594A" strokeWidth="1.2" />
      </svg>

      <div className="flex items-center justify-between text-[11px] font-mono text-[#526461] border-t border-[#D7D2C5] pt-2">
        <span>Fasad Utama</span>
        <span>Jl. Jend. Sudirman 35</span>
      </div>
    </div>
  );
}

export function DestinationVisual({ destination, className = '' }: DestinationVisualProps) {
  const [imageError, setImageError] = useState(false);

  if (!destination.image || imageError) {
    if (destination.plateCode && !imageError) {
      return (
        <div className={`w-full h-full ${className}`}>
          <MuseumPetaArchivalPlate plateCode={destination.plateCode} />
        </div>
      );
    }

    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#E6EDE8] via-[#EFF3EE] to-[#DCE6DF] text-[#17594A] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Compass className="w-7 h-7 mb-2 opacity-75" strokeWidth={1.5} />
        <span className="font-display text-lg text-[#142623]">{destination.title}</span>
        <span className="text-xs text-[#526461] mt-1">{destination.area}</span>
      </div>
    );
  }

  return (
    <img
      src={destination.image}
      alt={destination.title}
      referrerPolicy="no-referrer"
      onError={() => setImageError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
