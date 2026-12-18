import { useEffect, useState } from 'react';
import { ArrowRight, Compass, ExternalLink, Trash2, X } from 'lucide-react';
import { DESTINATIONS, MOODS, type Destination, type Mood } from '../data/bogorData';

interface PlannerDrawerProps {
  isOpen: boolean;
  savedIds: number[];
  onClose: () => void;
  onRemoveSaved: (id: number) => void;
  onClearSaved: () => void;
  onSelectDestination: (destination: Destination) => void;
}

export function PlannerDrawer({
  isOpen,
  savedIds,
  onClose,
  onRemoveSaved,
  onClearSaved,
  onSelectDestination,
}: PlannerDrawerProps) {
  const [activeTab, setActiveTab] = useState<'saved' | 'mood'>('saved');
  const [selectedMood, setSelectedMood] = useState<Mood>('Tenang');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const savedDestinations = DESTINATIONS.filter((d) => savedIds.includes(d.id));
  const totalHours = savedDestinations.reduce((sum, d) => sum + d.durationHours, 0);
  const moodMatches = DESTINATIONS.filter((d) => d.mood === selectedMood);

  const customMapsUrl =
    savedDestinations.length >= 2
      ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
          savedDestinations[0].title + ' Bogor'
        )}&destination=${encodeURIComponent(
          savedDestinations[savedDestinations.length - 1].title + ' Bogor'
        )}${
          savedDestinations.length > 2
            ? `&waypoints=${savedDestinations
                .slice(1, -1)
                .map((d) => encodeURIComponent(d.title + ' Bogor'))
                .join('|')}`
            : ''
        }`
      : savedDestinations[0]?.locationUrl;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0D1E1B]/55 backdrop-blur-[2px] flex justify-end"
      role="presentation"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Rencana perjalanan dan pemandu suasana"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full bg-[#FAFAF7] border-l border-[#DCE3DF] shadow-2xl flex flex-col"
      >
        <div className="px-6 py-5 border-b border-[#DCE3DF] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl text-[#142623]">Rencana Bogor</h2>
            <p className="text-xs text-[#526461] mt-0.5">
              Simpan titik singgah atau pilih rekomendasi suasana.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel rencana"
            className="w-10 h-10 rounded-full bg-[#F1F5F2] text-[#142623] flex items-center justify-center hover:bg-[#DCE3DF] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Segmented Tab Switcher */}
        <div className="px-6 pt-4">
          <div className="grid grid-cols-2 p-1 bg-[#EFF3EE] border border-[#DCE3DF]">
            <button
              type="button"
              onClick={() => setActiveTab('saved')}
              className={`py-2 px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                activeTab === 'saved'
                  ? 'bg-[#FAFAF7] text-[#142623] shadow-xs'
                  : 'text-[#526461] hover:text-[#142623]'
              }`}
            >
              Tersimpan ({savedDestinations.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('mood')}
              className={`py-2 px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                activeTab === 'mood'
                  ? 'bg-[#FAFAF7] text-[#142623] shadow-xs'
                  : 'text-[#526461] hover:text-[#142623]'
              }`}
            >
              Cari Suasana
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {activeTab === 'saved' ? (
            savedDestinations.length === 0 ? (
              <div className="py-12 px-5 border border-dashed border-[#DCE3DF] text-center">
                <Compass className="w-6 h-6 text-[#17594A] mx-auto mb-3" strokeWidth={1.5} />
                <p className="font-display text-lg text-[#142623]">Belum ada tempat tersimpan</p>
                <p className="mt-1.5 text-xs text-[#526461] leading-relaxed">
                  Tekan tombol simpan pada destinasi yang menarik untuk menyusun rute akhir pekanmu
                  sendiri.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('mood')}
                  className="mt-5 px-4 py-2 bg-[#17594A] text-white text-xs font-medium hover:bg-[#12473B] transition-colors"
                >
                  Lihat rekomendasi suasana
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between text-xs text-[#526461] pb-3 border-b border-[#DCE3DF]">
                  <span className="font-mono tabular-nums">
                    Estimasi durasi: ± {totalHours} jam
                  </span>
                  <button
                    type="button"
                    onClick={onClearSaved}
                    className="text-xs text-[#526461] hover:text-[#142623] underline"
                  >
                    Kosongkan semua
                  </button>
                </div>

                <ul className="divide-y divide-[#DCE3DF]">
                  {savedDestinations.map((dest, idx) => (
                    <li key={dest.id} className="py-4 flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectDestination(dest);
                        }}
                        className="text-left flex-1 group"
                      >
                        <div className="text-xs font-mono text-[#17594A]">
                          0{idx + 1} · {dest.category}
                        </div>
                        <div className="font-display text-lg text-[#142623] group-hover:text-[#17594A] transition-colors">
                          {dest.title}
                        </div>
                        <div className="text-xs text-[#526461] mt-0.5">
                          {dest.area} · {dest.duration} · {dest.price}
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemoveSaved(dest.id)}
                        aria-label={`Hapus ${dest.title} dari rencana`}
                        className="p-2 text-[#526461] hover:text-[#9A3412] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>

                {customMapsUrl && (
                  <a
                    href={customMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#17594A] hover:bg-[#12473B] text-white text-xs font-medium transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Buka rute tersimpan di Google Maps
                  </a>
                )}
              </div>
            )
          ) : (
            <div>
              <p className="text-xs text-[#526461] leading-relaxed mb-4">
                Pilih suasana yang sedang kamu cari di Bogor hari ini:
              </p>

              <div className="grid grid-cols-2 gap-2">
                {MOODS.map((mood) => {
                  const active = selectedMood === mood.label;
                  return (
                    <button
                      key={mood.label}
                      type="button"
                      onClick={() => setSelectedMood(mood.label)}
                      className={`text-left p-3 border transition-colors ${
                        active
                          ? 'border-[#17594A] bg-[#17594A] text-white'
                          : 'border-[#DCE3DF] bg-[#F1F5F2] text-[#142623] hover:border-[#17594A]'
                      }`}
                    >
                      <div className="text-xs font-semibold">{mood.label}</div>
                      <div
                        className={`text-[11px] mt-1 leading-snug ${
                          active ? 'text-[#DCEBE7]' : 'text-[#526461]'
                        }`}
                      >
                        {mood.hint}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-[#DCE3DF]">
                <h3 className="text-xs font-semibold text-[#526461] mb-3">
                  Rekomendasi untuk suasana “{selectedMood}”
                </h3>
                <div className="space-y-3">
                  {moodMatches.map((dest) => (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectDestination(dest);
                      }}
                      className="w-full text-left p-4 border border-[#DCE3DF] bg-[#F1F5F2] hover:border-[#17594A] transition-colors flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-xs text-[#17594A] font-medium">
                          {dest.category} · {dest.area}
                        </div>
                        <div className="font-display text-lg text-[#142623] mt-0.5">
                          {dest.title}
                        </div>
                        <div className="text-xs text-[#526461] mt-1">{dest.description}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#17594A] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
