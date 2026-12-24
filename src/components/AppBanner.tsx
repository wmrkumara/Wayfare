import { Smartphone } from 'lucide-react';

// Travelpayouts short link for https://aviasales.app (project 48907).
const AVIASALES_APP_LINK = 'https://aviasales.tpx.lu/SwlWemst';

export function AppBanner() {
  return (
    <section aria-labelledby="app-banner-title" className="px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 rounded-2xl bg-[#0F4C81] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <Smartphone className="mt-1 h-8 w-8 shrink-0 text-amber-300" aria-hidden="true" />
          <div>
            <h2 id="app-banner-title" className="text-xl font-bold">
              Search flights on your phone
            </h2>
            <p className="mt-1 text-sm text-slate-200">
              Get the Aviasales app for Android or iPhone.
            </p>
            <p className="mt-2 text-xs text-slate-300">
              Partner link. We may earn a commission at no extra cost to you.
            </p>
          </div>
        </div>
        <a
          href={AVIASALES_APP_LINK}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="shrink-0 rounded-xl bg-amber-400 px-5 py-3 text-center font-bold text-slate-900 hover:bg-amber-300"
        >
          Get the app
        </a>
      </div>
    </section>
  );
}
