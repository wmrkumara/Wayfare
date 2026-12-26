import { Bookmark, Compass } from 'lucide-react';

interface HeaderProps {
  savedCount: number;
  onOpenSaved: () => void;
}

export function Header({ savedCount, onOpenSaved }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/98 backdrop-blur-md border-b border-slate-200 shadow-[0_2px_14px_rgba(15,23,42,0.06)]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[64px] sm:h-[76px] flex items-center justify-between gap-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-[1.375rem] sm:text-[1.75rem] font-semibold tracking-tight text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-md"
        >
          <span
            className="w-9 h-9 rounded-lg bg-brand text-sun inline-flex items-center justify-center shrink-0 shadow-sm"
            aria-hidden="true"
          >
            <Compass className="w-5 h-5 stroke-[2.2]" />
          </span>
          <span className="leading-none">
            QuickyFlight
            <span className="block font-sans text-[0.625rem] tracking-[0.4em] text-brand text-right mt-1">CANADA 🍁</span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-[15px] font-semibold text-slate-800"
        >
          <a
            href="#search"
            className="hover:text-brand transition-colors duration-150 whitespace-nowrap shrink-0 border-b-2 border-transparent hover:border-brand py-1.5"
          >
            Search
          </a>
          <a
            href="#deals"
            className="hover:text-brand transition-colors duration-150 whitespace-nowrap shrink-0 border-b-2 border-transparent hover:border-brand py-1.5"
          >
            Deals
          </a>
          <a
            href="#destinations"
            className="hover:text-brand transition-colors duration-150 whitespace-nowrap shrink-0 border-b-2 border-transparent hover:border-brand py-1.5"
          >
            Destinations
          </a>
          <a
            href="#faq"
            className="hover:text-brand transition-colors duration-150 whitespace-nowrap shrink-0 border-b-2 border-transparent hover:border-brand py-1.5"
          >
            FAQ
          </a>
          <a
            href="/blog/"
            className="hover:text-brand transition-colors duration-150 whitespace-nowrap shrink-0 border-b-2 border-transparent hover:border-brand py-1.5"
          >
            Blog
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenSaved}
          className="px-3.5 sm:px-5 py-2.5 text-sm font-semibold text-white bg-brand hover:bg-brand-dark rounded-lg shadow-sm hover:shadow transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand min-h-[44px]"
        >
          <Bookmark
            className={`w-4 h-4 shrink-0 ${savedCount > 0 ? 'fill-white' : ''}`}
            aria-hidden="true"
          />
          <span>{savedCount > 0 ? `Saved Trips (${savedCount})` : 'Saved Trips'}</span>
        </button>
      </div>
    </header>
  );
}
