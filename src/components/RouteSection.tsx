import { useState } from 'react';
import { ArrowUpRight, BookmarkCheck, BookmarkPlus } from 'lucide-react';
import {
  DESTINATIONS,
  FULL_ROUTE_MAPS_URL,
  ROUTE_STOPS,
  type Destination,
} from '../data/bogorData';

interface RouteSectionProps {
  savedIds: number[];
  onSaveAllRouteStops: () => void;
  onSelectDestination: (destination: Destination) => void;
}

export function RouteSection({
  savedIds,
  onSaveAllRouteStops,
  onSelectDestination,
}: RouteSectionProps) {
  const [activeStopIndex, setActiveStopIndex] = useState(0);
  const activeStop = ROUTE_STOPS[activeStopIndex];
  const activeDestination = DESTINATIONS.find((d) => d.id === activeStop.destinationId);

  const routeIds = ROUTE_STOPS.map((stop) => stop.destinationId);
  const allSaved = routeIds.every((id) => savedIds.includes(id));

  return (
    <section id="rute" className="bg-[#102E2A] text-[#F4F7F6] py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-start">
        {/* Left: Interactive Route Map & Active Stop Spotlight */}
        <div>
          <p className="text-xs font-mono tracking-widest uppercase text-[#9DCBBF]">
            Rute singkat · Kota Bogor
          </p>
          <h2 className="mt-4 text-4xl sm:text-5xl font-display font-normal tracking-tight text-white text-balance">
            Satu hari, <em className="italic text-[#E2A968]">tiga suasana.</em>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#D4E2DE] max-w-md">
            Mulai pagi di ruang hijau, lanjutkan dengan arsip sejarah dan kebun raya, lalu tutup hari
            dengan secangkir kopi di sisi timur kota.
          </p>

          <div className="mt-8 bg-[#09201D] border border-white/15 p-5 sm:p-6">
            <div className="flex items-center justify-between text-xs font-mono text-[#A6C4BC] pb-3 border-b border-white/10">
              <span>Sketsa rute kota</span>
              <span className="tabular-nums">± 9,2 km · 4 titik</span>
            </div>

            <svg
              viewBox="0 0 430 185"
              className="w-full h-auto mt-4 select-none"
              role="img"
              aria-label="Peta skematis interaktif rute dari Taman Heulang ke Museum PETA, Kebun Raya Bogor, dan Kopi Nako"
            >
              {/* Subtle secondary street arcs */}
              <path
                d="M18 156 C86 130 98 86 154 94 S218 148 268 118 328 74 410 34"
                fill="none"
                stroke="#A7E0D4"
                strokeOpacity="0.22"
                strokeWidth="1.5"
                strokeDasharray="5 7"
              />

              {/* Primary route spline */}
              <path
                d="M48 42 C104 64 114 108 162 102 S234 56 282 76 342 124 382 136"
                fill="none"
                stroke="#E2A968"
                strokeWidth="2.8"
                strokeLinecap="round"
              />

              {ROUTE_STOPS.map((stop, index) => {
                const isActive = index === activeStopIndex;
                const fill =
                  stop.role === 'start'
                    ? '#A7E0D4'
                    : stop.role === 'end'
                      ? '#D57B5D'
                      : '#E2A968';

                return (
                  <g
                    key={stop.step}
                    onClick={() => setActiveStopIndex(index)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Pilih titik ${stop.markerNumber}: ${stop.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveStopIndex(index);
                      }
                    }}
                  >
                    {isActive && (
                      <circle
                        cx={stop.cx}
                        cy={stop.cy}
                        r="16"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity="0.55"
                        strokeWidth="1.2"
                      />
                    )}
                    <circle
                      cx={stop.cx}
                      cy={stop.cy}
                      r={isActive ? 11 : 9}
                      fill={fill}
                      stroke="#09201D"
                      strokeWidth="2"
                    />
                    <text
                      x={stop.cx}
                      y={stop.cy + 3.5}
                      textAnchor="middle"
                      fill="#09201D"
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {stop.markerNumber}
                    </text>
                    <text
                      x={stop.labelX}
                      y={stop.labelY}
                      fill={isActive ? '#FFFFFF' : '#B7D3CC'}
                      fontSize="10.5"
                      fontWeight={isActive ? '600' : '400'}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {stop.title}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#A6C4BC]">
              <div className="flex items-center gap-4">
                <span>1 · Mulai</span>
                <span>2–3 · Singgah</span>
                <span>4 · Senja</span>
              </div>
              <span>Klik titik untuk detail jalur</span>
            </div>
          </div>
        </div>

        {/* Right: Chronological Itinerary List & Active Stop Detail */}
        <div className="lg:pt-6">
          <div className="divide-y divide-white/15 border-t border-b border-white/15">
            {ROUTE_STOPS.map((stop, index) => {
              const isActive = index === activeStopIndex;
              return (
                <button
                  key={stop.step}
                  type="button"
                  onClick={() => setActiveStopIndex(index)}
                  className={`w-full text-left py-4 px-3 -mx-3 transition-colors flex items-start gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2A968] ${
                    isActive ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums pt-0.5 ${
                      isActive ? 'text-[#E2A968]' : 'text-[#9DCBBF]'
                    }`}
                  >
                    {stop.step}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display text-xl text-white">{stop.title}</span>
                      <span className="font-mono text-xs tabular-nums text-[#A6C4BC]">
                        {stop.timeWindow}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#A6C4BC]">{stop.area}</p>
                    {isActive && (
                      <p className="mt-2.5 text-sm leading-relaxed text-[#E3ECE9]">
                        {stop.transitNote}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {activeDestination && (
            <div className="mt-6 flex items-center justify-between gap-4 py-3 px-4 bg-white/[0.05] border border-white/10">
              <div className="text-xs text-[#D4E2DE]">
                Titik terpilih: <strong className="text-white">{activeDestination.title}</strong>
              </div>
              <button
                type="button"
                onClick={() => onSelectDestination(activeDestination)}
                className="text-xs font-medium text-[#E2A968] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2A968]"
              >
                Buka detail tempat
              </button>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={FULL_ROUTE_MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E2A968] hover:bg-[#D49752] text-[#102E2A] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2A968]"
            >
              Lihat rute di Google Maps
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onSaveAllRouteStops}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/25 hover:border-white/60 text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2A968]"
            >
              {allSaved ? (
                <>
                  <BookmarkCheck className="w-4 h-4 text-[#9DCBBF]" />
                  Semua tersimpan
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-4 h-4" />
                  Simpan semua ke rencana
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
