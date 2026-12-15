import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, ImagePlus, Trash2 } from 'lucide-react';
import { CAUSE_LABELS, CauseKey, DonationRecord, FOUNDATION_INFO, PRESET_AMOUNTS } from '../data/campaign';
import {
  buildUpiUri,
  buildWhatsappConfirmationText,
  formatCurrencyInr,
  validateDonationForm,
} from '../utils/fundraising';
import { UpiQrCode } from './UpiQrCode';

interface DonationSectionProps {
  selectedCause: CauseKey;
  selectedAmount: number;
  onSelectCause: (cause: CauseKey) => void;
  onSelectAmount: (amount: number) => void;
  onSubmitDonation: (payload: {
    donorName: string;
    amount: number;
    cause: CauseKey;
    utr: string;
    note: string;
    screenshotPreview?: string;
    hasScreenshot: boolean;
  }) => DonationRecord;
  onViewCertificate: (record: DonationRecord) => void;
}

export function DonationSection({
  selectedCause,
  selectedAmount,
  onSelectCause,
  onSelectAmount,
  onSubmitDonation,
  onViewCertificate,
}: DonationSectionProps) {
  const [paymentTab, setPaymentTab] = useState<'upi' | 'bank'>('upi');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const [donorName, setDonorName] = useState('');
  const [amountInput, setAmountInput] = useState(String(selectedAmount));
  const [utr, setUtr] = useState('');
  const [note, setNote] = useState('');
  const [screenshotName, setScreenshotName] = useState('');
  const [screenshotPreview, setScreenshotPreview] = useState<string | undefined>(undefined);
  const [errors, setErrors] = useState<Partial<Record<'donorName' | 'amount' | 'utr', string>>>({});
  const [submittedRecord, setSubmittedRecord] = useState<DonationRecord | null>(null);

  // Sync preset clicks from Causes section into form amount
  useEffect(() => {
    setAmountInput(String(selectedAmount));
  }, [selectedAmount]);

  const parsedPreviewAmount = Number.parseFloat(amountInput);
  const validQrAmount =
    Number.isFinite(parsedPreviewAmount) && parsedPreviewAmount > 0
      ? Math.round(parsedPreviewAmount)
      : undefined;

  const upiUri = buildUpiUri({
    amount: validQrAmount,
    note: `InAmigos - ${CAUSE_LABELS[selectedCause]}`,
  });

  const handleCopy = async (field: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard fallback
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((curr) => (curr === field ? null : curr));
    }, 2000);
  };

  const handleScreenshotChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setScreenshotName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setScreenshotPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateDonationForm({
      donorName,
      amount: amountInput,
      cause: selectedCause,
      utr,
      note,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedRecord(null);
      return;
    }

    setErrors({});
    const created = onSubmitDonation({
      donorName: donorName.trim(),
      amount: validation.parsedAmount,
      cause: selectedCause,
      utr: utr.trim(),
      note: note.trim(),
      screenshotPreview,
      hasScreenshot: Boolean(screenshotPreview || screenshotName),
    });

    setSubmittedRecord(created);
    setDonorName('');
    setUtr('');
    setNote('');
    setScreenshotName('');
    setScreenshotPreview(undefined);
  };

  return (
    <section id="donate" className="scroll-mt-16 py-16 lg:py-20 border-b border-stone-200">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-stone-500 tracking-wide">
            Direct Foundation Channels · Zero Middlemen
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-stone-950 tracking-tight">
            Donate directly &amp; confirm your screenshot
          </h2>
          <p className="mt-4 text-base text-stone-700 leading-relaxed">
            Every rupee goes straight to InAmigos Foundation’s official ICICI bank account. After
            completing your transfer, log your details and screenshot on the right to generate your
            confirmation summary and Donor Certificate preview.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Payment Channels */}
          <div className="lg:col-span-5 bg-[#EFECE5] border border-stone-200 rounded-lg p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-serif text-xl font-semibold text-stone-950">
                Step 1. Complete Payment
              </h3>
            </div>

            {/* Channel Switcher */}
            <div
              role="tablist"
              aria-label="Payment method"
              className="mt-5 grid grid-cols-2 gap-1 p-1 bg-stone-200/80 rounded-md"
            >
              <button
                type="button"
                role="tab"
                aria-selected={paymentTab === 'upi'}
                onClick={() => setPaymentTab('upi')}
                className={`py-2 px-3 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  paymentTab === 'upi'
                    ? 'bg-white text-stone-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                UPI / Scan QR
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={paymentTab === 'bank'}
                onClick={() => setPaymentTab('bank')}
                className={`py-2 px-3 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  paymentTab === 'bank'
                    ? 'bg-white text-stone-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                Bank Transfer
              </button>
            </div>

            {paymentTab === 'upi' ? (
              <div className="mt-6">
                <div className="flex justify-center">
                  <UpiQrCode
                    upiUri={upiUri}
                    amountLabel={
                      validQrAmount
                        ? `Scan for ${formatCurrencyInr(validQrAmount)}`
                        : 'Scan for any amount'
                    }
                  />
                </div>

                <div className="mt-6 pt-5 border-t border-stone-300/80 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-stone-500">Official UPI ID</p>
                      <p className="font-mono text-sm sm:text-base font-medium text-stone-950 truncate select-all">
                        {FOUNDATION_INFO.upiId}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('upi', FOUNDATION_INFO.upiId)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-stone-800 bg-white border border-stone-300 hover:bg-stone-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedField === 'upi' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-stone-500" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-xs text-stone-600">
                    Works with {FOUNDATION_INFO.upiApps} and all BHIM UPI apps.
                  </p>

                  <a
                    href={upiUri}
                    className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-stone-900 bg-white border border-stone-300 hover:bg-stone-50 rounded-md transition-colors"
                  >
                    <span>Open in Mobile UPI App</span>
                    <ExternalLink className="w-4 h-4 text-stone-500" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : (
              <dl className="mt-6 divide-y divide-stone-300/70">
                {[
                  {
                    key: 'name',
                    label: 'Account Name',
                    value: FOUNDATION_INFO.bankAccountName,
                  },
                  {
                    key: 'account',
                    label: 'Bank Account Number',
                    value: FOUNDATION_INFO.bankAccountNumber,
                  },
                  {
                    key: 'ifsc',
                    label: 'IFSC Code',
                    value: FOUNDATION_INFO.ifscCode,
                  },
                  {
                    key: 'bank',
                    label: 'Bank',
                    value: 'ICICI Bank',
                  },
                ].map((row) => (
                  <div
                    key={row.key}
                    className="py-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <dt className="text-xs text-stone-500">{row.label}</dt>
                      <dd className="mt-0.5 font-mono text-sm sm:text-base font-medium text-stone-950 select-all">
                        {row.value}
                      </dd>
                    </div>
                    {row.key !== 'bank' && (
                      <button
                        type="button"
                        onClick={() => handleCopy(row.key, row.value)}
                        aria-label={`Copy ${row.label}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-800 bg-white border border-stone-300 hover:bg-stone-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copiedField === row.key ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-stone-500" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                ))}
              </dl>
            )}
          </div>

          {/* Right Column: Confirmation & Screenshot Form */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-lg p-6 sm:p-8">
            <h3 className="font-serif text-xl font-semibold text-stone-950">
              Step 2. Confirm Donation &amp; Claim Certificate
            </h3>
            <p className="mt-1.5 text-sm text-stone-600">
              Donors and interns alike receive an official Donor Certificate upon screenshot
              confirmation.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="donor-name"
                    className="block text-sm font-medium text-stone-800"
                  >
                    Donor Full Name <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="donor-name"
                    name="donorName"
                    type="text"
                    required
                    value={donorName}
                    onChange={(e) => {
                      setDonorName(e.target.value);
                      if (errors.donorName) {
                        setErrors((prev) => ({ ...prev, donorName: undefined }));
                      }
                    }}
                    placeholder="e.g., Ananya Sharma"
                    aria-invalid={Boolean(errors.donorName)}
                    className={`mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border rounded-md text-stone-950 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332] ${
                      errors.donorName ? 'border-red-600' : 'border-stone-300'
                    }`}
                  />
                  {errors.donorName && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.donorName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="donation-amount"
                    className="block text-sm font-medium text-stone-800"
                  >
                    Amount Donated (INR) <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="donation-amount"
                    name="amount"
                    type="number"
                    min="1"
                    step="1"
                    required
                    value={amountInput}
                    onChange={(e) => {
                      setAmountInput(e.target.value);
                      const num = Number.parseInt(e.target.value, 10);
                      if (Number.isFinite(num) && num > 0) {
                        onSelectAmount(num);
                      }
                      if (errors.amount) {
                        setErrors((prev) => ({ ...prev, amount: undefined }));
                      }
                    }}
                    placeholder="e.g., 500"
                    aria-invalid={Boolean(errors.amount)}
                    className={`mt-1.5 w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#F8F6F1] border rounded-md text-stone-950 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332] ${
                      errors.amount ? 'border-red-600' : 'border-stone-300'
                    }`}
                  />
                  {errors.amount && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.amount}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {PRESET_AMOUNTS.slice(0, 4).map((amt) => {
                      const active = String(amt) === amountInput.trim();
                      return (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => {
                            setAmountInput(String(amt));
                            onSelectAmount(amt);
                            setErrors((prev) => ({ ...prev, amount: undefined }));
                          }}
                          className={`px-2.5 py-1 text-xs font-mono rounded transition-colors cursor-pointer tabular-nums ${
                            active
                              ? 'bg-[#1B4332] text-white'
                              : 'text-stone-700 bg-stone-100 hover:bg-stone-200'
                          }`}
                        >
                          {formatCurrencyInr(amt)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="donation-cause"
                    className="block text-sm font-medium text-stone-800"
                  >
                    Cause Supported
                  </label>
                  <select
                    id="donation-cause"
                    name="cause"
                    value={selectedCause}
                    onChange={(e) => onSelectCause(e.target.value as CauseKey)}
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-stone-300 rounded-md text-stone-950 focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332]"
                  >
                    <option value="animals">Stray Animals Food &amp; Care</option>
                    <option value="education">Child Education Support</option>
                    <option value="both">Both Causes (Animals &amp; Education)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="payment-utr"
                    className="block text-sm font-medium text-stone-800"
                  >
                    UPI Ref / UTR Number <span className="text-stone-400 font-normal">(optional)</span>
                  </label>
                  <input
                    id="payment-utr"
                    name="utr"
                    type="text"
                    value={utr}
                    onChange={(e) => {
                      setUtr(e.target.value);
                      if (errors.utr) {
                        setErrors((prev) => ({ ...prev, utr: undefined }));
                      }
                    }}
                    placeholder="e.g., 434912837465"
                    aria-invalid={Boolean(errors.utr)}
                    className={`mt-1.5 w-full px-3.5 py-2.5 text-sm font-mono bg-[#F8F6F1] border rounded-md text-stone-950 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332] ${
                      errors.utr ? 'border-red-600' : 'border-stone-300'
                    }`}
                  />
                  {errors.utr && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.utr}
                    </p>
                  )}
                </div>
              </div>

              {/* Screenshot Upload */}
              <div>
                <label
                  htmlFor="payment-screenshot"
                  className="block text-sm font-medium text-stone-800"
                >
                  Payment Screenshot{' '}
                  <span className="text-stone-400 font-normal">(stored locally for your log)</span>
                </label>

                {screenshotPreview ? (
                  <div className="mt-1.5 flex items-center justify-between gap-4 p-3 bg-[#F8F6F1] border border-stone-300 rounded-md">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={screenshotPreview}
                        alt="Uploaded payment screenshot preview"
                        className="w-12 h-12 object-cover rounded border border-stone-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-stone-900 truncate">
                          {screenshotName || 'Payment screenshot attached'}
                        </p>
                        <p className="text-xs text-[#1B4332]">Ready for confirmation</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setScreenshotPreview(undefined);
                        setScreenshotName('');
                      }}
                      aria-label="Remove uploaded screenshot"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-stone-600 hover:text-red-700 rounded hover:bg-stone-200/70 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="payment-screenshot"
                    className="mt-1.5 flex items-center justify-center gap-2.5 px-4 py-4 border border-dashed border-stone-300 rounded-md bg-[#F8F6F1] hover:bg-[#EFECE5]/70 transition-colors cursor-pointer text-sm text-stone-600"
                  >
                    <ImagePlus className="w-4 h-4 text-stone-500" aria-hidden="true" />
                    <span>Attach payment confirmation screenshot (PNG, JPG)</span>
                    <input
                      id="payment-screenshot"
                      type="file"
                      accept="image/*"
                      onChange={handleScreenshotChange}
                      className="sr-only"
                    />
                  </label>
                )}
              </div>

              <div>
                <label
                  htmlFor="donor-note"
                  className="block text-sm font-medium text-stone-800"
                >
                  Short Message or Dedication{' '}
                  <span className="text-stone-400 font-normal">(optional)</span>
                </label>
                <input
                  id="donor-note"
                  name="note"
                  type="text"
                  maxLength={120}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g., Wishing warmth and nourishment to every stray pup"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-stone-300 rounded-md text-stone-950 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332]"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  Confirm Donation &amp; Preview Certificate
                </button>
                <span className="text-xs text-stone-500">
                  Saved to this campaign tracker immediately
                </span>
              </div>
            </form>

            {/* Immediate Post-Submit Confirmation Panel */}
            {submittedRecord && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 p-5 bg-[#EFECE5] border border-stone-300 rounded-md"
              >
                <p className="text-xs font-medium text-[#1B4332]">
                  Confirmation Recorded · Ref {submittedRecord.certificateId}
                </p>
                <p className="mt-1 font-serif text-lg font-semibold text-stone-950">
                  Thank you, {submittedRecord.donorName}, for contributing{' '}
                  {formatCurrencyInr(submittedRecord.amount)}.
                </p>
                <p className="mt-1 text-sm text-stone-700">
                  Share this confirmation summary along with your payment screenshot with the
                  campaign coordinator so your official Donor Certificate is issued.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onViewCertificate(submittedRecord)}
                    className="px-4 py-2 text-xs font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    View Donor Certificate
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy('summary', buildWhatsappConfirmationText(submittedRecord))
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-stone-800 bg-white border border-stone-300 hover:bg-stone-50 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedField === 'summary' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                        <span>Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-stone-500" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      buildWhatsappConfirmationText(submittedRecord)
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-stone-800 bg-white border border-stone-300 hover:bg-stone-50 rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>Send via WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5 text-stone-500" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
