import { useEffect, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Maximize2 } from 'lucide-react';
import { CauseKey, OFFICIAL_POSTERS, OfficialPoster } from '../data/campaign';
import { generateOutreachMessage, OutreachAudience } from '../utils/fundraising';

interface PostersOutreachSectionProps {
  onInspectPoster: (poster: OfficialPoster) => void;
}

const AUDIENCE_OPTIONS: Array<{ value: OutreachAudience; label: string }> = [
  { value: 'friends', label: 'Friends & Peers' },
  { value: 'family', label: 'Family & Relatives' },
  { value: 'network', label: 'Alumni & Colleagues' },
  { value: 'status', label: 'WhatsApp Status' },
];

export function PostersOutreachSection({ onInspectPoster }: PostersOutreachSectionProps) {
  const [audience, setAudience] = useState<OutreachAudience>('friends');
  const [cause, setCause] = useState<CauseKey>('both');
  const [internName, setInternName] = useState('');
  const [messageText, setMessageText] = useState(() =>
    generateOutreachMessage({ audience: 'friends', cause: 'both', internName: '' })
  );
  const [copied, setCopied] = useState(false);
  const [brokenPosters, setBrokenPosters] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setMessageText(generateOutreachMessage({ audience, cause, internName }));
  }, [audience, cause, internName]);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(messageText);
    } catch {
      // Clipboard fallback
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="posters" className="scroll-mt-16 py-16 lg:py-20 border-b border-stone-200">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-stone-500 tracking-wide">
            Official Campaign Assets · Intern Outreach Kit
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-stone-950 tracking-tight">
            Official posters &amp; ready-to-share appeals
          </h2>
          <p className="mt-4 text-base text-stone-700 leading-relaxed">
            Download the verified InAmigos Foundation posters to share across WhatsApp, Instagram,
            and LinkedIn, or customize a personal outreach note for friends and family below.
          </p>
        </div>

        {/* 3-Poster Archival Gallery */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
          {OFFICIAL_POSTERS.map((poster) => (
            <figure
              key={poster.id}
              className="flex flex-col bg-[#EFECE5] border border-stone-200 rounded-lg p-4"
            >
              <div className="relative bg-[#F8F6F1] border border-stone-300/70 rounded overflow-hidden aspect-[4/5] flex items-center justify-center">
                {!brokenPosters[poster.id] ? (
                  <img
                    src={poster.imageUrl}
                    alt={`${poster.title} — ${poster.causeLabel} poster`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenPosters((prev) => ({ ...prev, [poster.id]: true }))
                    }
                    className="w-full h-full object-contain bg-[#F4F1EA]"
                  />
                ) : (
                  <div className="p-6 text-center">
                    <p className="font-serif text-lg text-stone-800">{poster.title}</p>
                    <p className="mt-1 text-xs text-stone-600">{poster.tagline}</p>
                  </div>
                )}
              </div>

              <figcaption className="mt-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-stone-500">
                    <span className="font-mono">{poster.figureNumber}</span>
                    <span aria-hidden="true" className="mx-2 text-stone-400">
                      ·
                    </span>
                    <span>{poster.causeLabel}</span>
                  </p>
                  <h3 className="mt-1.5 font-serif text-lg font-semibold text-stone-950">
                    {poster.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">{poster.caption}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-300/70 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onInspectPoster(poster)}
                    aria-label={`Inspect ${poster.title} full size`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-stone-800 bg-white border border-stone-300 hover:bg-stone-50 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-stone-500" aria-hidden="true" />
                    <span>Inspect</span>
                  </button>

                  <a
                    href={poster.imageUrl}
                    download={poster.downloadName}
                    aria-label={`Download ${poster.title} poster`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1B4332] hover:bg-[#1B4332]/10 rounded-md transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </a>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Intern Outreach Message Composer */}
        <div className="mt-12 bg-white border border-stone-200 rounded-lg p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-xs font-medium text-stone-500">Intern Outreach Composer</p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-stone-950">
                  Craft a personal message for your network
                </h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                  Personal appeals perform far better than generic forwards. Pick your audience and
                  add your name—your message automatically includes the verified UPI ID, bank
                  details, and Donor Certificate reminder.
                </p>
              </div>

              <div>
                <span className="block text-xs font-medium text-stone-700 mb-2">
                  Who are you reaching out to?
                </span>
                <div
                  role="group"
                  aria-label="Outreach audience"
                  className="grid grid-cols-2 gap-1.5 p-1 bg-[#EFECE5] rounded-md"
                >
                  {AUDIENCE_OPTIONS.map((opt) => {
                    const active = audience === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setAudience(opt.value)}
                        aria-pressed={active}
                        className={`px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap truncate cursor-pointer ${
                          active
                            ? 'bg-white text-stone-950 shadow-xs'
                            : 'text-stone-600 hover:text-stone-950'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-stone-700 mb-2">
                  Highlight cause
                </span>
                <div
                  role="group"
                  aria-label="Outreach cause highlight"
                  className="inline-flex flex-wrap gap-1 p-1 bg-[#EFECE5] rounded-md"
                >
                  {(['animals', 'education', 'both'] as const).map((key) => {
                    const active = cause === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setCause(key)}
                        aria-pressed={active}
                        className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-white text-stone-950 shadow-xs'
                            : 'text-stone-600 hover:text-stone-950'
                        }`}
                      >
                        {key === 'animals'
                          ? 'Stray Animals'
                          : key === 'education'
                            ? 'Child Education'
                            : 'Both Causes'}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="intern-name-input"
                  className="block text-xs font-medium text-stone-700"
                >
                  Your Name (optional)
                </label>
                <input
                  id="intern-name-input"
                  type="text"
                  value={internName}
                  onChange={(e) => setInternName(e.target.value)}
                  placeholder="e.g., Rohan Verma"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-stone-300 rounded-md text-stone-950 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <label
                htmlFor="outreach-message-preview"
                className="text-xs font-medium text-stone-700"
              >
                Ready-to-Send Appeal (editable)
              </label>
              <textarea
                id="outreach-message-preview"
                rows={11}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                className="mt-2 w-full p-4 text-sm text-stone-800 leading-relaxed bg-[#F8F6F1] border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332]"
              />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-stone-500">
                  Tip: Attach one of the official posters above when sending on WhatsApp.
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Message Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(messageText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium text-stone-800 bg-[#EFECE5] hover:bg-stone-200 rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>Share on WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5 text-stone-500" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
