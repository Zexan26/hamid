import { useEffect, useState } from 'react';
import { Bookmark, Check, Clock, ExternalLink, MapPin, Share2, X } from 'lucide-react';
import type { Destination } from '../data/bogorData';
import { DestinationVisual } from './DestinationVisual';

interface DestinationModalProps {
  destination: Destination | null;
  isSaved: boolean;
  onToggleSave: (id: number) => void;
  onClose: () => void;
}

export function DestinationModal({
  destination,
  isSaved,
  onToggleSave,
  onClose,
}: DestinationModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!destination) return;
    setCopied(false);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [destination, onClose]);

  if (!destination) return null;

  const handleShare = async () => {
    const shareText = `${destination.title} (${destination.area}) — ${destination.description} ${destination.locationUrl}`;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0D1E1B]/65 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={destination.title}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAFAF7] border border-[#DCE3DF] shadow-2xl grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail destinasi"
          className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-[#FAFAF7]/95 border border-[#DCE3DF] text-[#142623] flex items-center justify-center hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17594A]"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="h-64 sm:h-80 lg:h-full lg:min-h-[460px] bg-[#EBF1ED]">
          <DestinationVisual destination={destination} />
        </div>

        <div className="p-6 sm:p-9 flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#526461]">
            <span className="font-semibold text-[#17594A]">{destination.category}</span>
            <span aria-hidden="true">·</span>
            <span>{destination.area}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{destination.coordinates}</span>
          </div>

          <h2 className="mt-3 text-3xl sm:text-4xl font-display font-normal tracking-tight text-[#142623] text-balance">
            {destination.title}
          </h2>

          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#3D4E4B]">
            {destination.detail}
          </p>

          <div className="mt-6 pt-4 border-t border-[#DCE3DF] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#526461]">
            <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#17594A]" />
              {destination.duration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#17594A] shrink-0" />
              <span>{destination.address}</span>
            </span>
            <span className="font-mono tabular-nums font-medium text-[#142623]">
              {destination.price}
            </span>
          </div>

          <div className="mt-6 py-5 border-t border-b border-[#DCE3DF] grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <h3 className="text-xs font-sans font-semibold text-[#17594A] mb-2">Rute menuju</h3>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#526461] list-disc pl-4">
                {destination.routes.map((route) => (
                  <li key={route}>{route}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-sans font-semibold text-[#17594A] mb-2">Transportasi</h3>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#526461] list-disc pl-4">
                {destination.transport.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-sans font-semibold text-[#17594A] mb-2">Fasilitas umum</h3>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#526461] list-disc pl-4">
                {destination.facilities.map((facility) => (
                  <li key={facility}>{facility}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={destination.locationUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#17594A] hover:bg-[#12473B] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17594A]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Lihat lokasi
            </a>

            <button
              type="button"
              onClick={() => onToggleSave(destination.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 border text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17594A] ${
                isSaved
                  ? 'border-[#17594A] bg-[#E8F1EE] text-[#17594A]'
                  : 'border-[#DCE3DF] text-[#142623] hover:border-[#17594A]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
              {isSaved ? 'Tersimpan' : 'Simpan'}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#DCE3DF] text-[#142623] hover:border-[#17594A] text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17594A]"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#17594A]" /> : <Share2 className="w-3.5 h-3.5" />}
              {copied ? 'Tautan disalin' : 'Bagikan'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
