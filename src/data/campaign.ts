export type CauseKey = 'animals' | 'education' | 'both';

export interface OfficialPoster {
  id: string;
  figureNumber: string;
  title: string;
  cause: CauseKey;
  causeLabel: string;
  tagline: string;
  caption: string;
  imageUrl: string;
  downloadName: string;
  aspectClass: string;
}

export interface DonationRecord {
  id: string;
  certificateId: string;
  donorName: string;
  amount: number;
  cause: CauseKey;
  utr: string;
  note: string;
  status: 'confirmed' | 'pending_screenshot';
  createdAt: string;
  hasScreenshot: boolean;
  screenshotPreview?: string;
}

export const FOUNDATION_INFO = {
  name: 'InAmigos Foundation',
  tagline: 'Uplifting Needs to Change',
  driveTitle: 'Task 4 Fundraising Drive',
  upiId: 'inamigosfoundation@icici',
  upiApps: 'PhonePe, GPay, Paytm',
  bankAccountName: 'INAMIGOS FOUNDATION',
  bankAccountNumber: '028205005839',
  ifscCode: 'ICIC0000282',
  email: 'inamigosfoundation@gmail.com',
  goalAmount: 10000,
  socials: [
    { label: 'Instagram', handle: '@inamigos', href: 'https://instagram.com/inamigos' },
    { label: 'Facebook', handle: 'InAmigos InAmigos', href: 'https://facebook.com' },
    { label: 'LinkedIn', handle: 'InAmigos Foundation', href: 'https://linkedin.com' },
    { label: 'X / Twitter', handle: '@InamigosF', href: 'https://x.com/InamigosF' },
  ],
} as const;

export const OFFICIAL_POSTERS: OfficialPoster[] = [
  {
    id: 'stray-animals',
    figureNumber: 'Fig. 01',
    title: 'Stray Animals Food & Care',
    cause: 'animals',
    causeLabel: 'Stray Animal Welfare',
    tagline: 'A full bowl can fill an empty life.',
    caption:
      'Official appeal covering nourishing daily meals, veterinary vaccinations & first-aid, shelter support, and adoption awareness.',
    imageUrl: '/assets/aistudio/IMG-20261214-WA0021_c45e0f78.jpg',
    downloadName: 'InAmigos-Stray-Animals-Food-Care-Poster.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'education-difference',
    figureNumber: 'Fig. 02',
    title: 'Education Makes All The Difference',
    cause: 'education',
    causeLabel: 'Child Education',
    tagline: 'Donate today. Empower tomorrow.',
    caption:
      'Official appeal funding notebooks, school supplies, and supportive learning spaces so every child has a chance to learn and thrive.',
    imageUrl: '/assets/aistudio/IMG-20261214-WA0027_9ee9881f.jpg',
    downloadName: 'InAmigos-Education-Makes-Difference-Poster.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'education-backbone',
    figureNumber: 'Fig. 03',
    title: 'Education is the Backbone of Society',
    cause: 'education',
    causeLabel: 'Child Education',
    tagline: 'Every small contribution builds a stronger community.',
    caption:
      'Foundation campaign card featuring verified bank transfer coordinates and official InAmigos Foundation social channels.',
    imageUrl: '/assets/aistudio/IMG-20261213-WA0008_6363d5d2.jpg',
    downloadName: 'InAmigos-Education-Backbone-Poster.jpg',
    aspectClass: 'aspect-square',
  },
];

export const PRESET_AMOUNTS = [100, 250, 500, 1000, 2500] as const;

export const CAUSE_LABELS: Record<CauseKey, string> = {
  animals: 'Stray Animals Food & Care',
  education: 'Child Education Support',
  both: 'Animals & Child Education',
};

export const INITIAL_DONATIONS: DonationRecord[] = [
  {
    id: 'seed-1',
    certificateId: 'IAF-2026-1041',
    donorName: 'Meera Deshmukh',
    amount: 500,
    cause: 'animals',
    utr: '434819205612',
    note: 'For street dogs winter feeding drive',
    status: 'confirmed',
    createdAt: '2026-12-14T09:15:00.000Z',
    hasScreenshot: true,
  },
  {
    id: 'seed-2',
    certificateId: 'IAF-2026-1042',
    donorName: 'Siddharth Nair',
    amount: 750,
    cause: 'education',
    utr: '434877410289',
    note: 'Notebooks and school kits for children',
    status: 'confirmed',
    createdAt: '2026-12-14T13:40:00.000Z',
    hasScreenshot: true,
  },
  {
    id: 'seed-3',
    certificateId: 'IAF-2026-1043',
    donorName: 'Kavita Kulkarni',
    amount: 250,
    cause: 'both',
    utr: '434901843211',
    note: 'Small contribution with warmest wishes',
    status: 'pending_screenshot',
    createdAt: '2026-12-14T16:20:00.000Z',
    hasScreenshot: false,
  },
];
