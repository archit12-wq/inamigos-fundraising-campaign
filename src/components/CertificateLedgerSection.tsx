import { useState } from 'react';
import { Award, CheckCircle2, Clock, Download, Trash2 } from 'lucide-react';
import { CAUSE_LABELS, CauseKey, DonationRecord, FOUNDATION_INFO } from '../data/campaign';
import { filterLedger, formatCurrencyInr } from '../utils/fundraising';

interface CertificateLedgerSectionProps {
  donations: DonationRecord[];
  activeCertificate: DonationRecord;
  onSelectCertificate: (record: DonationRecord) => void;
  onToggleStatus: (id: string) => void;
  onDeleteDonation: (id: string) => void;
}

function formatDisplayDate(isoString: string): string {
  try {
    return new Date(isoString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return '14 December 2026';
  }
}

function downloadCertificatePng(record: DonationRecord): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1400;
  canvas.height = 960;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Archival paper base
  ctx.fillStyle = '#FBF9F4';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Outer double border
  ctx.strokeStyle = '#1B4332';
  ctx.lineWidth = 6;
  ctx.strokeRect(42, 42, canvas.width - 84, canvas.height - 84);

  ctx.strokeStyle = '#C9B99B';
  ctx.lineWidth = 2;
  ctx.strokeRect(58, 58, canvas.width - 116, canvas.height - 116);

  // Top foundation header
  ctx.fillStyle = '#1B4332';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('INAMIGOS FOUNDATION  ·  UPLIFTING NEEDS TO CHANGE', canvas.width / 2, 138);

  // Main title
  ctx.fillStyle = '#1C1917';
  ctx.font = '600 58px Georgia, serif';
  ctx.fillText('Certificate of Appreciation', canvas.width / 2, 232);

  // Decorative hairline
  ctx.strokeStyle = '#D6CEBE';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(460, 268);
  ctx.lineTo(940, 268);
  ctx.stroke();

  // Presented to
  ctx.fillStyle = '#57534E';
  ctx.font = '400 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('This token of gratitude is proudly presented to', canvas.width / 2, 336);

  // Donor Name
  ctx.fillStyle = '#1B4332';
  ctx.font = '600 64px Georgia, serif';
  ctx.fillText(record.donorName, canvas.width / 2, 428);

  // Underline under donor name
  ctx.strokeStyle = '#1B4332';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(320, 456);
  ctx.lineTo(1080, 456);
  ctx.stroke();

  // Body appreciation copy
  ctx.fillStyle = '#292524';
  ctx.font = '400 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `In heartfelt recognition of your generous contribution of ${formatCurrencyInr(record.amount)}`,
    canvas.width / 2,
    530
  );
  ctx.fillText(
    `toward ${CAUSE_LABELS[record.cause]} under the ${FOUNDATION_INFO.driveTitle}.`,
    canvas.width / 2,
    568
  );

  ctx.fillStyle = '#57534E';
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText(
    '“Every small contribution creates hope, nourishment, and a brighter tomorrow.”',
    canvas.width / 2,
    636
  );

  // Footer metadata columns
  ctx.textAlign = 'left';
  ctx.fillStyle = '#78716C';
  ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('DATE RECORDED', 130, 770);
  ctx.fillStyle = '#1C1917';
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(formatDisplayDate(record.createdAt), 130, 804);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#78716C';
  ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('CERTIFICATE REFERENCE', canvas.width / 2, 770);
  ctx.fillStyle = '#1C1917';
  ctx.font = '500 22px monospace';
  ctx.fillText(record.certificateId, canvas.width / 2, 804);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#78716C';
  ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('VERIFIED CHANNEL', canvas.width - 130, 770);
  ctx.fillStyle = '#1C1917';
  ctx.font = '500 20px monospace';
  ctx.fillText(FOUNDATION_INFO.upiId, canvas.width - 130, 804);

  // Preview disclaimer line
  ctx.textAlign = 'center';
  ctx.fillStyle = '#78716C';
  ctx.font = '400 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    'Donor Appreciation Preview · Official foundation-signed certificate issued upon screenshot verification',
    canvas.width / 2,
    876
  );

  const link = document.createElement('a');
  link.download = `InAmigos-Donor-Certificate-${record.donorName.replace(/\s+/g, '-')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function CertificateLedgerSection({
  donations,
  activeCertificate,
  onSelectCertificate,
  onToggleStatus,
  onDeleteDonation,
}: CertificateLedgerSectionProps) {
  const [causeFilter, setCauseFilter] = useState<CauseKey | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'confirmed' | 'pending_screenshot'>('all');

  const filteredDonations = filterLedger(donations, causeFilter, statusFilter);

  return (
    <section id="certificate" className="scroll-mt-16 py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-stone-500 tracking-wide">
            Donor Recognition · Confirmation Ledger
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-stone-950 tracking-tight">
            Donor Appreciation Certificate &amp; Drive Log
          </h2>
          <p className="mt-4 text-base text-stone-700 leading-relaxed">
            Every contributor receives an official Donor Certificate from InAmigos Foundation as a
            token of appreciation. Preview or download a keepsake certificate below and track
            screenshot confirmations for your coordinator.
          </p>
        </div>

        {/* Live Archival Donor Certificate Preview */}
        <div className="mt-10 bg-[#EFECE5] border border-stone-200 rounded-lg p-5 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs text-stone-500">
                Live Certificate Preview · Ref{' '}
                <span className="font-mono text-stone-800">{activeCertificate.certificateId}</span>
              </p>
              <p className="text-sm text-stone-700 mt-0.5">
                Currently displaying certificate for{' '}
                <strong className="font-semibold text-stone-950">
                  {activeCertificate.donorName}
                </strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => downloadCertificatePng(activeCertificate)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Certificate PNG</span>
            </button>
          </div>

          {/* Archival Certificate Sheet */}
          <div
            data-testid="donor-certificate-card"
            className="bg-[#FBF9F4] border-2 border-[#1B4332] rounded-sm p-2.5 sm:p-4 max-w-4xl mx-auto"
          >
            <div className="border border-[#C9B99B] px-6 py-10 sm:px-12 sm:py-12 text-center">
              <div className="inline-flex items-center justify-center gap-2 text-xs font-medium tracking-[0.14em] text-[#1B4332]">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>INAMIGOS FOUNDATION · UPLIFTING NEEDS TO CHANGE</span>
              </div>

              <h3 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-stone-950 tracking-tight">
                Certificate of Appreciation
              </h3>

              <div className="w-24 h-px bg-stone-300 mx-auto my-5" aria-hidden="true" />

              <p className="text-sm text-stone-600">
                This token of gratitude is proudly presented to
              </p>

              <p
                data-testid="certificate-donor-name"
                className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-[#1B4332] pb-3 border-b border-[#1B4332]/30 inline-block px-6"
              >
                {activeCertificate.donorName}
              </p>

              <p className="mt-6 text-sm sm:text-base text-stone-800 max-w-2xl mx-auto leading-relaxed">
                In heartfelt recognition of your generous contribution of{' '}
                <strong className="font-mono font-semibold text-stone-950 tabular-nums">
                  {formatCurrencyInr(activeCertificate.amount)}
                </strong>{' '}
                toward{' '}
                <strong className="font-semibold text-stone-950">
                  {CAUSE_LABELS[activeCertificate.cause]}
                </strong>{' '}
                under the {FOUNDATION_INFO.driveTitle}.
              </p>

              <p className="mt-4 font-serif italic text-sm sm:text-base text-stone-600">
                “Every small contribution creates hope, nourishment, and a brighter tomorrow.”
              </p>

              <dl className="mt-8 pt-6 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left sm:text-center">
                <div>
                  <dt className="text-[11px] font-medium tracking-wider text-stone-500">
                    DATE RECORDED
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-stone-900">
                    {formatDisplayDate(activeCertificate.createdAt)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-wider text-stone-500">
                    CERTIFICATE REF
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-medium text-stone-900 tabular-nums">
                    {activeCertificate.certificateId}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-wider text-stone-500">
                    STATUS
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-stone-900">
                    {activeCertificate.status === 'confirmed'
                      ? 'Screenshot Confirmed'
                      : 'Awaiting Screenshot Confirmation'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Campaign Confirmation Ledger */}
        <div className="mt-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-stone-300">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-stone-950">
                Campaign Confirmation Ledger
              </h3>
              <p className="mt-1 text-sm text-stone-600">
                Track donations and payment screenshots before sharing with your coordinator.
              </p>
            </div>

            {/* Interactive Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Filter ledger by cause"
                className="inline-flex gap-1 p-1 bg-[#EFECE5] rounded-md"
              >
                {(
                  [
                    { key: 'all', label: 'All Causes' },
                    { key: 'animals', label: 'Animals' },
                    { key: 'education', label: 'Education' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setCauseFilter(item.key)}
                    aria-pressed={causeFilter === item.key}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                      causeFilter === item.key
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-950'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div
                role="group"
                aria-label="Filter ledger by confirmation status"
                className="inline-flex gap-1 p-1 bg-[#EFECE5] rounded-md"
              >
                {(
                  [
                    { key: 'all', label: 'All Status' },
                    { key: 'confirmed', label: 'Confirmed' },
                    { key: 'pending_screenshot', label: 'Pending Proof' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setStatusFilter(item.key)}
                    aria-pressed={statusFilter === item.key}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                      statusFilter === item.key
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-950'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredDonations.length === 0 ? (
            <div className="py-12 text-center border-b border-stone-200">
              <p className="font-serif text-lg text-stone-800">
                No donations match the selected filters.
              </p>
              <p className="mt-1 text-sm text-stone-500">
                Reset filters or record a new donation confirmation above.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCauseFilter('all');
                  setStatusFilter('all');
                }}
                className="mt-4 px-4 py-2 text-xs font-medium text-stone-800 bg-[#EFECE5] hover:bg-stone-200 rounded-md transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div data-testid="donation-ledger-list" className="divide-y divide-stone-200">
              {filteredDonations.map((entry) => {
                const isSelected = activeCertificate.id === entry.id;
                return (
                  <div
                    key={entry.id}
                    className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <p className="text-base font-semibold text-stone-950">{entry.donorName}</p>
                        <span className="font-mono text-sm font-medium text-[#1B4332] tabular-nums">
                          {formatCurrencyInr(entry.amount)}
                        </span>
                        <span className="text-xs text-stone-500">
                          {CAUSE_LABELS[entry.cause]}
                          <span aria-hidden="true" className="mx-1.5 text-stone-300">
                            ·
                          </span>
                          <span className="font-mono">{entry.certificateId}</span>
                        </span>
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-600">
                        <span className="inline-flex items-center gap-1 font-medium">
                          {entry.status === 'confirmed' ? (
                            <>
                              <CheckCircle2
                                className="w-3.5 h-3.5 text-[#1B4332]"
                                aria-hidden="true"
                              />
                              <span className="text-[#1B4332]">Confirmed</span>
                            </>
                          ) : (
                            <>
                              <Clock className="w-3.5 h-3.5 text-[#9A5513]" aria-hidden="true" />
                              <span className="text-[#9A5513]">Pending Screenshot</span>
                            </>
                          )}
                        </span>

                        {entry.utr && (
                          <>
                            <span aria-hidden="true" className="text-stone-300">
                              ·
                            </span>
                            <span className="font-mono">UTR {entry.utr}</span>
                          </>
                        )}

                        {entry.note && (
                          <>
                            <span aria-hidden="true" className="text-stone-300">
                              ·
                            </span>
                            <span className="truncate max-w-md">{entry.note}</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSelectCertificate(entry)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                          isSelected
                            ? 'bg-[#1B4332] text-white border-[#1B4332]'
                            : 'bg-white text-stone-800 border-stone-300 hover:bg-stone-50'
                        }`}
                      >
                        {isSelected ? 'Viewing Certificate' : 'Load Certificate'}
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleStatus(entry.id)}
                        className="px-3 py-1.5 text-xs font-medium text-stone-800 bg-[#EFECE5] hover:bg-stone-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {entry.status === 'confirmed' ? 'Mark Pending' : 'Mark Confirmed'}
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteDonation(entry.id)}
                        aria-label={`Delete donation entry for ${entry.donorName}`}
                        className="inline-flex items-center justify-center w-8 h-8 text-stone-500 hover:text-red-700 hover:bg-stone-200/70 rounded-md transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
