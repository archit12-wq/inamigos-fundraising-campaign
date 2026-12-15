import { CAUSE_LABELS, CauseKey, DonationRecord, FOUNDATION_INFO, INITIAL_DONATIONS } from '../data/campaign';

export interface UpiUriParams {
  upiId?: string;
  payeeName?: string;
  amount?: number | string;
  note?: string;
}

export interface ImpactBreakdown {
  amount: number;
  cause: CauseKey;
  primaryMetric: string;
  secondaryMetric: string;
  items: Array<{ label: string; quantity: string; detail: string }>;
}

export interface DonationFormInput {
  donorName: string;
  amount: string;
  cause: CauseKey;
  utr: string;
  note: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<'donorName' | 'amount' | 'utr', string>>;
  parsedAmount: number;
}

export type OutreachAudience = 'friends' | 'family' | 'network' | 'status';

export interface OutreachParams {
  audience: OutreachAudience;
  cause: CauseKey;
  internName: string;
  campaignUrl?: string;
}

export interface LedgerSummary {
  totalRaised: number;
  confirmedTotal: number;
  totalDonors: number;
  confirmedCount: number;
  pendingCount: number;
  goalPercent: number;
  mealsEquivalent: number;
  kitsEquivalent: number;
}

const STORAGE_KEY = 'inamigos_task4_donations_v1';

export function buildUpiUri({
  upiId = FOUNDATION_INFO.upiId,
  payeeName = FOUNDATION_INFO.name,
  amount,
  note = 'InAmigos Foundation Donation',
}: UpiUriParams): string {
  const params = new URLSearchParams();
  params.set('pa', upiId.trim());
  params.set('pn', payeeName.trim());
  params.set('cu', 'INR');

  const numericAmount =
    typeof amount === 'number' ? amount : Number.parseFloat(String(amount ?? '').trim());
  if (Number.isFinite(numericAmount) && numericAmount > 0) {
    params.set('am', numericAmount.toFixed(2).replace(/\.00$/, ''));
  }

  const cleanNote = note.trim().slice(0, 60);
  if (cleanNote) {
    params.set('tn', cleanNote);
  }

  return `upi://pay?${params.toString()}`;
}

export function formatCurrencyInr(amount: number): string {
  if (!Number.isFinite(amount) || amount < 0) return '₹0';
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function calculateImpact(amount: number, cause: CauseKey): ImpactBreakdown {
  const safeAmount = Number.isFinite(amount) && amount > 0 ? Math.floor(amount) : 0;

  if (cause === 'animals') {
    const meals = Math.max(safeAmount > 0 ? 1 : 0, Math.floor(safeAmount / 25));
    const medicalDays = Math.floor(safeAmount / 150);
    return {
      amount: safeAmount,
      cause,
      primaryMetric: `${meals} nourishing ${meals === 1 ? 'meal' : 'meals'}`,
      secondaryMetric:
        medicalDays > 0
          ? `plus first-aid & vaccination care for ${medicalDays} ${medicalDays === 1 ? 'animal' : 'animals'}`
          : 'contributes directly to daily street feeding & clean water bowls',
      items: [
        {
          label: 'Nourishing Meals',
          quantity: `${meals} ${meals === 1 ? 'bowl' : 'bowls'}`,
          detail: 'Balanced nutrition for community dogs and cats (~₹25 per meal)',
        },
        {
          label: 'Veterinary First-Aid',
          quantity:
            medicalDays > 0
              ? `${medicalDays} ${medicalDays === 1 ? 'care unit' : 'care units'}`
              : 'Pooled fund',
          detail: 'Antiseptic dressing, deworming, and vaccination support',
        },
        {
          label: 'Donor Appreciation',
          quantity: '1 Certificate',
          detail: 'Official InAmigos Foundation Donor Certificate upon screenshot confirmation',
        },
      ],
    };
  }

  if (cause === 'education') {
    const notebookSets = Math.max(safeAmount > 0 ? 1 : 0, Math.floor(safeAmount / 100));
    const fullKits = Math.floor(safeAmount / 250);
    return {
      amount: safeAmount,
      cause,
      primaryMetric: `${notebookSets} learning supply ${notebookSets === 1 ? 'pack' : 'packs'}`,
      secondaryMetric:
        fullKits > 0
          ? `enough for ${fullKits} complete school stationery ${fullKits === 1 ? 'kit' : 'kits'}`
          : 'supports notebooks, pencils, and classroom supplies for local students',
      items: [
        {
          label: 'Notebooks & Stationery',
          quantity: `${notebookSets} ${notebookSets === 1 ? 'pack' : 'packs'}`,
          detail: 'Ruled notebooks, pens, geometry tools, and practice sheets',
        },
        {
          label: 'Classroom Learning Kits',
          quantity:
            fullKits > 0 ? `${fullKits} ${fullKits === 1 ? 'kit' : 'kits'}` : 'Pooled fund',
          detail: 'Complete foundational school kits for underserved students (~₹250 each)',
        },
        {
          label: 'Donor Appreciation',
          quantity: '1 Certificate',
          detail: 'Official InAmigos Foundation Donor Certificate upon screenshot confirmation',
        },
      ],
    };
  }

  const splitHalf = Math.floor(safeAmount / 2);
  const meals = Math.max(safeAmount > 0 ? 1 : 0, Math.floor(splitHalf / 25));
  const packs = Math.max(safeAmount >= 100 ? 1 : 0, Math.floor(splitHalf / 100));
  return {
    amount: safeAmount,
    cause,
    primaryMetric: `${meals} animal ${meals === 1 ? 'meal' : 'meals'} & ${packs} study ${packs === 1 ? 'pack' : 'packs'}`,
    secondaryMetric: 'shared across stray animal care and children’s classroom supplies',
    items: [
      {
        label: 'Stray Animal Feeding',
        quantity: `${meals} ${meals === 1 ? 'bowl' : 'bowls'}`,
        detail: 'Half of your contribution funds daily meals and first-aid care',
      },
      {
        label: 'Student Study Materials',
        quantity:
          packs > 0 ? `${packs} ${packs === 1 ? 'pack' : 'packs'}` : 'Pooled fund',
        detail: 'Half of your contribution supports notebooks and school supplies',
      },
      {
        label: 'Donor Appreciation',
        quantity: '1 Certificate',
        detail: 'Official InAmigos Foundation Donor Certificate upon screenshot confirmation',
      },
    ],
  };
}

export function validateDonationForm(input: DonationFormInput): ValidationResult {
  const errors: Partial<Record<'donorName' | 'amount' | 'utr', string>> = {};
  const trimmedName = input.donorName.trim();
  const parsedAmount = Number.parseFloat(input.amount.trim());
  const trimmedUtr = input.utr.trim();

  if (trimmedName.length < 2) {
    errors.donorName = 'Please enter the donor’s full name (at least 2 characters).';
  }

  if (!Number.isFinite(parsedAmount) || parsedAmount < 1) {
    errors.amount = 'Enter a valid contribution amount of at least ₹1.';
  } else if (parsedAmount > 1000000) {
    errors.amount = 'Please verify the amount (maximum ₹10,00,000 per single entry).';
  }

  if (trimmedUtr.length > 0 && !/^[A-Za-z0-9-]{4,24}$/.test(trimmedUtr)) {
    errors.utr = 'Reference / UTR should be 4–24 letters or digits (no spaces).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    parsedAmount: Number.isFinite(parsedAmount) ? Math.round(parsedAmount) : 0,
  };
}

export function formatCertificateId(date: Date, sequence: number): string {
  const year = date.getUTCFullYear();
  const paddedSeq = String(Math.max(1, sequence)).padStart(4, '0');
  return `IAF-${year}-${paddedSeq}`;
}

export function summarizeLedger(
  donations: DonationRecord[],
  goalAmount: number = FOUNDATION_INFO.goalAmount
): LedgerSummary {
  let totalRaised = 0;
  let confirmedTotal = 0;
  let confirmedCount = 0;
  let pendingCount = 0;
  let animalAmount = 0;
  let educationAmount = 0;

  for (const item of donations) {
    const safeAmt = Number.isFinite(item.amount) && item.amount > 0 ? item.amount : 0;
    totalRaised += safeAmt;
    if (item.status === 'confirmed') {
      confirmedTotal += safeAmt;
      confirmedCount += 1;
    } else {
      pendingCount += 1;
    }

    if (item.cause === 'animals') {
      animalAmount += safeAmt;
    } else if (item.cause === 'education') {
      educationAmount += safeAmt;
    } else {
      animalAmount += safeAmt / 2;
      educationAmount += safeAmt / 2;
    }
  }

  const safeGoal = goalAmount > 0 ? goalAmount : 1;
  const goalPercent = Math.min(100, Math.round((totalRaised / safeGoal) * 100));

  return {
    totalRaised,
    confirmedTotal,
    totalDonors: donations.length,
    confirmedCount,
    pendingCount,
    goalPercent,
    mealsEquivalent: Math.floor(animalAmount / 25),
    kitsEquivalent: Math.floor(educationAmount / 100),
  };
}

export function filterLedger(
  donations: DonationRecord[],
  causeFilter: CauseKey | 'all',
  statusFilter: 'all' | 'confirmed' | 'pending_screenshot'
): DonationRecord[] {
  return donations.filter((item) => {
    const matchesCause = causeFilter === 'all' || item.cause === causeFilter;
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesCause && matchesStatus;
  });
}

export function generateOutreachMessage({
  audience,
  cause,
  internName,
  campaignUrl,
}: OutreachParams): string {
  const sender = internName.trim();
  const introByAudience: Record<OutreachAudience, string> = {
    friends: sender
      ? `Hey! This is ${sender}. I'm currently interning with InAmigos Foundation and leading a small fundraising drive this week.`
      : `Hey! I'm currently interning with InAmigos Foundation and leading a small fundraising drive this week.`,
    family: sender
      ? `Hello everyone, this is ${sender}. As part of my internship with InAmigos Foundation, I'm raising small contributions for a cause close to my heart.`
      : `Hello everyone! As part of my internship with InAmigos Foundation, I'm raising small contributions for a cause close to my heart.`,
    network: sender
      ? `Hello, I'm ${sender}, currently volunteering as an intern with InAmigos Foundation ("Uplifting Needs to Change").`
      : `Hello! I'm currently volunteering as an intern with InAmigos Foundation ("Uplifting Needs to Change").`,
    status: `Be Their Voice. Fund a Future. Supporting InAmigos Foundation's community drive today:`,
  };

  const causeParagraph: Record<CauseKey, string> = {
    animals: `Countless stray animals around us need nourishing meals, shelter, and timely veterinary care. They cannot ask for help, but even ₹50 or ₹100 from us can fill empty bowls and fund first-aid.`,
    education: `Education is the backbone of society. Even a small contribution helps provide notebooks, school supplies, and better learning environments so children can dream big and succeed.`,
    both: `Every contribution—no matter how small—supports two urgent initiatives: nourishing meals and veterinary care for stray animals, plus books and school supplies for underprivileged children.`,
  };

  const closingLine =
    audience === 'status'
      ? `Please DM me your payment screenshot after donating so I can confirm it and arrange your official Donor Certificate from InAmigos Foundation.`
      : `Even the smallest amount makes a real difference. Once you donate, please share the payment screenshot with me for confirmation—InAmigos Foundation will also provide an official Donor Certificate in appreciation of your kindness.`;

  const linkLine = campaignUrl?.trim() ? `\nCampaign details & posters: ${campaignUrl.trim()}` : '';

  return [
    introByAudience[audience],
    '',
    causeParagraph[cause],
    '',
    `Verified UPI ID: ${FOUNDATION_INFO.upiId} (${FOUNDATION_INFO.upiApps})`,
    `Bank A/C: ${FOUNDATION_INFO.bankAccountNumber} | IFSC: ${FOUNDATION_INFO.ifscCode} (${FOUNDATION_INFO.bankAccountName})${linkLine}`,
    '',
    closingLine,
    'Thank you for your kindness and support!',
  ].join('\n');
}

export function buildWhatsappConfirmationText(record: DonationRecord): string {
  const lines = [
    `InAmigos Foundation — Donation Confirmation`,
    `Donor Name: ${record.donorName}`,
    `Amount: ${formatCurrencyInr(record.amount)}`,
    `Cause: ${CAUSE_LABELS[record.cause]}`,
    `UPI ID Paid: ${FOUNDATION_INFO.upiId}`,
    `Certificate Ref: ${record.certificateId}`,
  ];
  if (record.utr) {
    lines.push(`Payment Ref / UTR: ${record.utr}`);
  }
  lines.push(`(Payment screenshot attached for confirmation & Donor Certificate issuance)`);
  return lines.join('\n');
}

export function loadDonations(): DonationRecord[] {
  if (typeof window === 'undefined') return INITIAL_DONATIONS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_DONATIONS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return INITIAL_DONATIONS;
    return parsed as DonationRecord[];
  } catch {
    return INITIAL_DONATIONS;
  }
}

export function saveDonations(records: DonationRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    // Strip large data URLs if storage quota is tight, keeping metadata safely persisted
    const serializable = records.map((rec) => ({
      ...rec,
      screenshotPreview:
        rec.screenshotPreview && rec.screenshotPreview.length < 180000
          ? rec.screenshotPreview
          : undefined,
    }));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
  } catch {
    try {
      const stripped = records.map((rec) => ({ ...rec, screenshotPreview: undefined }));
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stripped));
    } catch {
      // Ignore storage write errors in restricted contexts
    }
  }
}
