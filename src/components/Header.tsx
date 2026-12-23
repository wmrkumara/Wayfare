interface HeaderProps {
  savedCount: number;
  onOpenSaved: () => void;
}

export function Header({ savedCount, onOpenSaved }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded"
        >
          Wayfare
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#search"
            className="hover:text-slate-900 transition-colors duration-150 whitespace-nowrap shrink-0 border-b border-transparent hover:border-slate-900 py-1"
          >
            Search
          </a>
          <a
            href="#deals"
            className="hover:text-slate-900 transition-colors duration-150 whitespace-nowrap shrink-0 border-b border-transparent hover:border-slate-900 py-1"
          >
            Deals
          </a>
          <a
            href="#destinations"
            className="hover:text-slate-900 transition-colors duration-150 whitespace-nowrap shrink-0 border-b border-transparent hover:border-slate-900 py-1"
          >
            Destinations
          </a>
          <a
            href="#partners"
            className="hover:text-slate-900 transition-colors duration-150 whitespace-nowrap shrink-0 border-b border-transparent hover:border-slate-900 py-1"
          >
            Partners
          </a>
          <a
            href="#setup"
            className="hover:text-slate-900 transition-colors duration-150 whitespace-nowrap shrink-0 border-b border-transparent hover:border-slate-900 py-1"
          >
            Setup
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenSaved}
          className="px-4 py-2 text-sm font-medium text-white bg-cobalt hover:bg-cobalt-dark rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cobalt min-h-[40px]"
        >
          {savedCount > 0 ? `Saved Trips (${savedCount})` : 'Saved Trips'}
        </button>
      </div>
    </header>
  );
}
