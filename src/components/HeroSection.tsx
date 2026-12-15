import { useState } from 'react';
import { ArrowRight, Check, Copy, Maximize2 } from 'lucide-react';
import { FOUNDATION_INFO, OFFICIAL_POSTERS, OfficialPoster } from '../data/campaign';
import { formatCurrencyInr, LedgerSummary } from '../utils/fundraising';

interface HeroSectionProps {
  summary: LedgerSummary;
  onDonateNow: () => void;
  onInspectPoster: (poster: OfficialPoster) => void;
}

export function HeroSection({ summary, onDonateNow, onInspectPoster }: HeroSectionProps) {
  const [activePosterIdx, setActivePosterIdx] = useState(0);
  const [upiCopied, setUpiCopied] = useState(false);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  const activePoster = OFFICIAL_POSTERS[activePosterIdx] ?? OFFICIAL_POSTERS[0];

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(FOUNDATION_INFO.upiId);
    } catch {
      // Clipboard fallback for non-secure contexts
    }
    setUpiCopied(true);
    window.setTimeout(() => setUpiCopied(false), 2200);
  };

  return (
    <section id="top" className="pt-10 pb-14 lg:pt-14 lg:pb-16 border-b border-stone-200">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs sm:text-[13px] font-medium text-stone-600 tracking-wide">
                <span>{FOUNDATION_INFO.driveTitle}</span>
                <span aria-hidden="true" className="mx-2 text-stone-400">
                  ·
                </span>
                <span>{FOUNDATION_INFO.tagline}</span>
              </p>

              <h1 className="mt-5 font-serif font-semibold text-stone-950 tracking-tight leading-[1.08] text-[clamp(2.35rem,4.4vw,3.75rem)]">
                Be Their Voice. Fund a Child’s Future.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-stone-700 leading-relaxed max-w-[60ch]">
                Countless stray animals need daily food, shelter, and veterinary care, while
                underserved children rely on basic books and learning spaces to stay in school.
                Every small contribution—whether ₹50, ₹100, or more—goes directly to{' '}
                <strong className="font-semibold text-stone-900">InAmigos Foundation</strong> and
                earns an official Donor Certificate.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onDonateNow}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  <span>Donate via UPI or Bank</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#posters"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-medium text-stone-800 bg-[#EFECE5] hover:bg-stone-200/80 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  Share Official Posters
                </a>
              </div>
            </div>

            {/* Direct Payment & How-it-works summary */}
            <div className="mt-10 pt-8 border-t border-stone-200/90">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-stone-500">
                    Verified Foundation UPI ({FOUNDATION_INFO.upiApps})
                  </p>
                  <p className="mt-1 font-mono text-base sm:text-lg font-medium text-stone-950 select-all">
                    {FOUNDATION_INFO.upiId}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-stone-800 border border-stone-300 bg-white hover:bg-stone-50 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {upiCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
                      <span>UPI ID Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-stone-500" aria-hidden="true" />
                      <span>Copy UPI ID</span>
                    </>
                  )}
                </button>
              </div>

              <ol className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-stone-700">
                <li>
                  <span className="font-mono text-xs text-stone-500 block">01 / Contribute</span>
                  <span className="mt-1 block">Send any amount via official UPI or Bank A/C.</span>
                </li>
                <li>
                  <span className="font-mono text-xs text-stone-500 block">02 / Confirm</span>
                  <span className="mt-1 block">Upload or share your payment screenshot.</span>
                </li>
                <li>
                  <span className="font-mono text-xs text-stone-500 block">03 / Certificate</span>
                  <span className="mt-1 block">Receive your official Donor Certificate.</span>
                </li>
              </ol>
            </div>
          </div>

          {/* Right Curated Official Poster Showcase */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#EFECE5] border border-stone-200/90 rounded-lg p-5">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="text-xs text-stone-600 truncate">
                <span className="font-mono text-stone-500">{activePoster.figureNumber}</span>
                <span aria-hidden="true" className="mx-2 text-stone-400">
                  ·
                </span>
                <span className="font-medium text-stone-800">{activePoster.causeLabel}</span>
              </div>
              <button
                type="button"
                onClick={() => onInspectPoster(activePoster)}
                aria-label={`Inspect ${activePoster.title} full poster`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 hover:text-stone-950 px-2.5 py-1.5 rounded hover:bg-stone-200/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Zoom</span>
              </button>
            </div>

            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] flex items-center justify-center py-1">
              {!brokenIds[activePoster.id] ? (
                <img
                  src={activePoster.imageUrl}
                  alt={`${activePoster.title} — Official InAmigos Foundation campaign poster`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBrokenIds((prev) => ({ ...prev, [activePoster.id]: true }))
                  }
                  className="max-h-[456px] w-auto max-w-full object-contain rounded border border-stone-300/80 shadow-xs"
                />
              ) : (
                <div className="p-8 text-center bg-[#F8F6F1] rounded border border-stone-300/70 w-full">
                  <p className="font-serif text-xl text-stone-800">{activePoster.title}</p>
                  <p className="mt-2 text-sm text-stone-600">{activePoster.tagline}</p>
                </div>
              )}
            </div>

            {/* Interactive Poster Switcher */}
            <div
              role="tablist"
              aria-label="Official campaign posters"
              className="mt-4 grid grid-cols-3 gap-1.5 p-1 bg-stone-200/70 rounded-md"
            >
              {OFFICIAL_POSTERS.map((poster, idx) => {
                const isActive = idx === activePosterIdx;
                return (
                  <button
                    key={poster.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePosterIdx(idx)}
                    className={`px-2.5 py-2 text-xs font-medium rounded transition-colors duration-150 whitespace-nowrap truncate cursor-pointer ${
                      isActive
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {idx === 0 ? 'Animal Care' : idx === 1 ? 'Education I' : 'Education II'}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-Width Operational Drive Strip (Below Hero Split) */}
        <div
          data-testid="drive-summary-strip"
          className="mt-10 pt-8 border-t border-stone-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          <div>
            <p className="text-xs font-medium text-stone-500">Logged in This Drive</p>
            <p className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-stone-950 tabular-nums">
              {formatCurrencyInr(summary.totalRaised)}
            </p>
            <p className="mt-1 text-xs text-stone-600 tabular-nums">
              {summary.goalPercent}% of {formatCurrencyInr(FOUNDATION_INFO.goalAmount)} drive goal
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-stone-500">Contributors Logged</p>
            <p className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-stone-950 tabular-nums">
              {summary.totalDonors}
            </p>
            <p className="mt-1 text-xs text-stone-600 tabular-nums">
              {summary.confirmedCount} confirmed · {summary.pendingCount} awaiting proof
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-stone-500">Estimated Relief Funded</p>
            <p className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-stone-950 tabular-nums">
              {summary.mealsEquivalent} Meals
            </p>
            <p className="mt-1 text-xs text-stone-600 tabular-nums">
              &amp; {summary.kitsEquivalent} student notebook packs
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-stone-500">Donor Recognition</p>
            <p className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-stone-950 whitespace-nowrap">
              Every Donor
            </p>
            <p className="mt-1 text-xs text-stone-600">
              Receives an official Donor Certificate
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
