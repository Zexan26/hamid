import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { DESTINATIONS, type Destination, type Story } from '../data/bogorData';

interface StoryModalProps {
  story: Story | null;
  onClose: () => void;
  onOpenDestination: (destination: Destination) => void;
}

export function StoryModal({ story, onClose, onOpenDestination }: StoryModalProps) {
  useEffect(() => {
    if (!story) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [story, onClose]);

  if (!story) return null;

  const relatedDestinations = DESTINATIONS.filter((d) =>
    story.relatedDestinationIds.includes(d.id)
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0D1E1B]/65 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <article
        role="dialog"
        aria-modal="true"
        aria-label={story.title}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAFAF7] border border-[#DCE3DF] shadow-2xl p-6 sm:p-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup cerita"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#F1F5F2] text-[#142623] flex items-center justify-center hover:bg-[#DCE3DF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17594A]"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 text-xs text-[#526461]">
          <span className="font-mono">{story.indexLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#17594A] font-medium">{story.kicker}</span>
          <span aria-hidden="true">·</span>
          <span>{story.readTime}</span>
        </div>

        <h2 className="mt-4 text-3xl sm:text-4xl font-display font-normal tracking-tight text-[#142623] text-balance">
          {story.title}
        </h2>

        <p className="mt-4 text-base text-[#526461] leading-relaxed pb-6 border-b border-[#DCE3DF]">
          {story.excerpt}
        </p>

        {story.image && (
          <figure className="mt-6">
            <img
              src={story.image}
              alt={story.title}
              referrerPolicy="no-referrer"
              className="w-full h-64 object-cover"
            />
            <figcaption className="mt-2 text-xs text-[#526461] italic font-display">
              Fig. 1 — Sudut teduh di kawasan Kebun Raya Bogor di pagi hari.
            </figcaption>
          </figure>
        )}

        <div className="mt-7 space-y-5 text-[15px] sm:text-base leading-[1.8] text-[#233632]">
          {story.paragraphs.map((paragraph, idx) => (
            <p
              key={paragraph}
              className={
                idx === 0
                  ? 'first-letter:text-5xl first-letter:font-display first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9] first-letter:text-[#17594A]'
                  : ''
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        <blockquote className="my-8 py-6 border-t border-b border-[#DCE3DF] text-xl sm:text-2xl font-display italic text-[#142623] leading-snug">
          “{story.pullQuote}”
        </blockquote>

        {relatedDestinations.length > 0 && (
          <div>
            <h3 className="text-xs font-sans font-semibold text-[#526461] mb-3">
              Tempat terkait dalam catatan ini
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {relatedDestinations.map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenDestination(dest);
                  }}
                  className="text-left p-3.5 border border-[#DCE3DF] bg-[#F1F5F2] hover:border-[#17594A] transition-colors flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-display text-base text-[#142623]">{dest.title}</div>
                    <div className="text-xs text-[#526461]">
                      {dest.area} · {dest.duration}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#17594A] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
