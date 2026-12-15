import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FOUNDATION_INFO } from '../data/campaign';

interface NavbarProps {
  onDonateClick: () => void;
}

const NAV_LINKS = [
  { href: '#causes', label: 'Causes' },
  { href: '#donate', label: 'Donate' },
  { href: '#posters', label: 'Posters' },
  { href: '#certificate', label: 'Certificate' },
] as const;

export function Navbar({ onDonateClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F8F6F1]/95 backdrop-blur-sm border-b border-stone-200/90">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
        >
          {FOUNDATION_INFO.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 text-stone-600 hover:text-stone-950 transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onDonateClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            Contribute Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-stone-800 hover:bg-stone-200/70 rounded-md transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-stone-200 bg-[#F8F6F1] px-5 py-4 space-y-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-base font-medium text-stone-700 hover:text-stone-950"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 border-t border-stone-200">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDonateClick();
              }}
              className="w-full py-3 px-4 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-md transition-colors cursor-pointer"
            >
              Contribute Now
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
