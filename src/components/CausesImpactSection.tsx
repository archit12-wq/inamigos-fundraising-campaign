import { ArrowDownRight } from 'lucide-react';
import { CAUSE_LABELS, CauseKey, PRESET_AMOUNTS } from '../data/campaign';
import { calculateImpact, formatCurrencyInr } from '../utils/fundraising';

interface CausesImpactSectionProps {
  selectedCause: CauseKey;
  selectedAmount: number;
  onSelectCause: (cause: CauseKey) => void;
  onSelectAmount: (amount: number) => void;
  onProceedToDonate: () => void;
}

const ANIMAL_PILLARS = [
  {
    title: 'Nourishing Meals',
    description: 'Providing balanced, reliable daily food and clean water to stray animal populations.',
  },
  {
    title: 'Veterinary Care',
    description: 'Spaying, neutering, vaccinations, and urgent first-aid for street-injured animals.',
  },
  {
    title: 'Shelter Support',
    description: 'Improving local animal shelters and temporary recovery foster homes.',
  },
  {
    title: 'Adoption & Awareness',
    description: 'Finding loving forever homes and encouraging compassionate community coexistence.',
  },
];

const EDUCATION_PILLARS = [
  {
    title: 'Books & Stationery',
    description: 'Notebooks, pens, geometry boxes, and reading material for underserved learners.',
  },
  {
    title: 'Learning Environments',
    description: 'Safer, brighter spaces where children can focus, study, and build confidence.',
  },
  {
    title: 'Continuity of Schooling',
    description: 'Reducing drop-outs by easing essential supply costs for low-income families.',
  },
  {
    title: 'Community Mentorship',
    description: 'Volunteer-led guidance empowering children to dream big and pursue higher goals.',
  },
];

export function CausesImpactSection({
  selectedCause,
  selectedAmount,
  onSelectCause,
  onSelectAmount,
  onProceedToDonate,
}: CausesImpactSectionProps) {
  const impact = calculateImpact(selectedAmount, selectedCause);

  return (
    <section id="causes" className="scroll-mt-16 py-16 lg:py-20 border-b border-stone-200">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-stone-500 tracking-wide">
            Where Your Kindness Goes · Two Core Initiatives
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-stone-950 tracking-tight">
            Small contributions create steady, measurable change.
          </h2>
          <p className="mt-4 text-base text-stone-700 leading-relaxed">
            This campaign supports both of InAmigos Foundation’s active community programs. Choose
            a cause—or split your contribution across both—to see what your support helps provide.
          </p>
        </div>

        {/* Two-Column Editorial Cause Breakdown */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {/* 01. Stray Animals */}
          <article className="pt-6 border-t border-stone-300">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-serif text-2xl font-semibold text-stone-950">
                01. Stray Animals — Food &amp; Care
              </h3>
              <span className="font-mono text-xs text-stone-500 whitespace-nowrap shrink-0">
                Animal Welfare
              </span>
            </div>
            <p className="mt-3 text-sm sm:text-base text-stone-700 leading-relaxed">
              “They can’t ask for help, but you can.” A full bowl and timely first-aid protect
              innocent street animals from hunger, preventable illness, and traffic injuries.
            </p>
            <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {ANIMAL_PILLARS.map((pillar) => (
                <div key={pillar.title} className="pt-3 border-t border-stone-200">
                  <dt className="text-sm font-semibold text-stone-900">{pillar.title}</dt>
                  <dd className="mt-1 text-sm text-stone-600 leading-relaxed">
                    {pillar.description}
                  </dd>
                </div>
              ))}
            </dl>
          </article>

          {/* 02. Child Education */}
          <article className="pt-6 border-t border-stone-300">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-serif text-2xl font-semibold text-stone-950">
                02. Child Education — Backbone of Society
              </h3>
              <span className="font-mono text-xs text-stone-500 whitespace-nowrap shrink-0">
                Education Access
              </span>
            </div>
            <p className="mt-3 text-sm sm:text-base text-stone-700 leading-relaxed">
              “Education makes all the difference.” Equipping children with books, stationery, and
              supportive learning environments opens doors that last a lifetime.
            </p>
            <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {EDUCATION_PILLARS.map((pillar) => (
                <div key={pillar.title} className="pt-3 border-t border-stone-200">
                  <dt className="text-sm font-semibold text-stone-900">{pillar.title}</dt>
                  <dd className="mt-1 text-sm text-stone-600 leading-relaxed">
                    {pillar.description}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </div>

        {/* Interactive Impact Estimator */}
        <div className="mt-14 bg-[#EFECE5] border border-stone-200 rounded-lg p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-stone-500">Interactive Impact Estimator</p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-stone-950">
                See what your contribution makes possible
              </h3>

              {/* Cause Segmented Control */}
              <div className="mt-5">
                <span className="block text-xs font-medium text-stone-600 mb-2">
                  Choose a focus
                </span>
                <div
                  role="group"
                  aria-label="Impact estimator cause focus"
                  className="inline-flex flex-wrap gap-1 p-1 bg-stone-200/80 rounded-md"
                >
                  {(['animals', 'education', 'both'] as const).map((cause) => {
                    const active = selectedCause === cause;
                    return (
                      <button
                        key={cause}
                        type="button"
                        onClick={() => onSelectCause(cause)}
                        aria-pressed={active}
                        className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-white text-stone-950 shadow-xs'
                            : 'text-stone-600 hover:text-stone-950'
                        }`}
                      >
                        {cause === 'animals'
                          ? 'Stray Animals'
                          : cause === 'education'
                            ? 'Child Education'
                            : 'Both Causes'}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preset Amount Buttons */}
              <div className="mt-5">
                <span className="block text-xs font-medium text-stone-600 mb-2">
                  Select an amount (or enter any custom value below)
                </span>
                <div className="flex flex-wrap gap-2">
                  {PRESET_AMOUNTS.map((amt) => {
                    const active = selectedAmount === amt;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => onSelectAmount(amt)}
                        aria-pressed={active}
                        className={`px-3.5 py-2 text-sm font-mono font-medium rounded-md border transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                          active
                            ? 'bg-[#1B4332] text-white border-[#1B4332]'
                            : 'bg-white text-stone-800 border-stone-300 hover:border-stone-400'
                        }`}
                      >
                        {formatCurrencyInr(amt)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Impact Output */}
            <div className="lg:col-span-7 bg-[#F8F6F1] border border-stone-200/90 rounded-md p-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-stone-200">
                <div>
                  <p className="text-xs text-stone-500">{CAUSE_LABELS[selectedCause]}</p>
                  <p
                    data-testid="impact-primary-metric"
                    className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-stone-950"
                  >
                    {formatCurrencyInr(selectedAmount)} funds {impact.primaryMetric}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-sm text-stone-600">{impact.secondaryMetric}</p>

              <dl className="mt-5 divide-y divide-stone-200">
                {impact.items.map((item) => (
                  <div
                    key={item.label}
                    className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                  >
                    <div>
                      <dt className="text-sm font-medium text-stone-900">{item.label}</dt>
                      <dd className="text-xs text-stone-600 mt-0.5">{item.detail}</dd>
                    </div>
                    <span className="font-mono text-sm font-medium text-[#1B4332] whitespace-nowrap shrink-0 tabular-nums">
                      {item.quantity}
                    </span>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex items-center justify-between gap-4 pt-4 border-t border-stone-200">
                <span className="text-xs text-stone-500">
                  Any amount—even ₹50—helps protect innocent lives.
                </span>
                <button
                  type="button"
                  onClick={onProceedToDonate}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Donate {formatCurrencyInr(selectedAmount)}</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
