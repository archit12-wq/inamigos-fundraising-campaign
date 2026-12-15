import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { OfficialPoster } from '../data/campaign';

interface PosterLightboxProps {
  poster: OfficialPoster | null;
  onClose: () => void;
}

export function PosterLightbox({ poster, onClose }: PosterLightboxProps) {
  useEffect(() => {
    if (!poster) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [poster, onClose]);

  if (!poster) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${poster.title} official poster`}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-3xl w-full bg-[#F8F6F1] rounded-lg border border-stone-300 overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-stone-200">
          <div className="min-w-0">
            <p className="text-xs text-stone-500">
              {poster.figureNumber} · {poster.causeLabel}
            </p>
            <h3 className="font-serif text-lg font-semibold text-stone-950 truncate">
              {poster.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={poster.imageUrl}
              download={poster.downloadName}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-md transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close poster lightbox"
              className="inline-flex items-center justify-center w-9 h-9 text-stone-700 hover:text-stone-950 hover:bg-stone-200 rounded-md transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="bg-stone-900/95 p-4 flex items-center justify-center max-h-[78vh] overflow-auto">
          <img
            src={poster.imageUrl}
            alt={`${poster.title} — Official InAmigos Foundation Poster`}
            referrerPolicy="no-referrer"
            className="max-h-[72vh] w-auto object-contain rounded-xs"
          />
        </div>
      </div>
    </div>
  );
}
