import { flightSearchUrl } from '../data/tripDates';
import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { AffiliateConfig, DealCategory, PartnerId } from '../types';
import {
  buildTravelpayoutsUrl,
  formatCategoryPhrase,
  isPartnerEnabled,
} from '../data/travelData';

interface FooterProps {
  config: AffiliateConfig;
  onSelectCategory: (category: DealCategory | 'all') => void;
  onOpenSaved: () => void;
}

interface RouteLink {
  label: string;
  partnerId: PartnerId;
  targetUrl: string;
}

const POPULAR_ROUTES: RouteLink[] = [
  {
    label: 'Toronto to London Flights',
    partnerId: 'aviasales',
    targetUrl: flightSearchUrl('YYZ', 'LHR'),
  },
  {
    label: 'Montreal to Paris Flights',
    partnerId: 'aviasales',
    targetUrl: flightSearchUrl('YUL', 'CDG'),
  },
  {
    label: 'Toronto to Barcelona Flights',
    partnerId: 'aviasales',
    targetUrl: flightSearchUrl('YYZ', 'BCN'),
  },
  {
    label: 'Vancouver to Tokyo Flights',
    partnerId: 'aviasales',
    targetUrl: flightSearchUrl('YVR', 'HND'),
  },
  {
    label: 'Cheap Flights to Lisbon',
    partnerId: 'aviasales',
    targetUrl: flightSearchUrl('YYZ', 'LIS'),
  },
  {
    label: 'Flights to Kyoto & Osaka',
    partnerId: 'aviasales',
    targetUrl: flightSearchUrl('YYZ', 'KIX'),
  },
  {
    label: 'Flights to Reykjavik (KEF)',
    partnerId: 'aviasales',
    targetUrl: flightSearchUrl('YYZ', 'KEF'),
  },
  {
    label: 'Amalfi Coast Stays',
    partnerId: 'hotellook',
    targetUrl: 'https://search.hotellook.com/?destination=Amalfi',
  },
  {
    label: 'Santorini Caldera Hotels',
    partnerId: 'hotellook',
    targetUrl: 'https://search.hotellook.com/?destination=Santorini',
  },
  {
    label: 'Swiss Alps Rail Tours',
    partnerId: 'getyourguide',
    targetUrl: 'https://www.klook.com/search/result/?query=Switzerland',
  },
];

const TERMS = [
  'QuickyFlight provides informational travel planning content and comparison links. We do not issue airline tickets or process travel payments directly.',
  'Live availability, ticket pricing, baggage rules, and cancellation windows are always confirmed directly on the partner checkout page.',
];

export function Footer({
  config,
  onSelectCategory,
  onOpenSaved,
}: FooterProps) {
  const [showTerms, setShowTerms] = useState(false);

  const visibleRoutes = POPULAR_ROUTES.filter((route) =>
    isPartnerEnabled(route.partnerId),
  );
  const flightsEnabled = isPartnerEnabled('aviasales');
  const staysEnabled = isPartnerEnabled('hotellook');
  const toursEnabled = isPartnerEnabled('getyourguide');
  const carsEnabled = isPartnerEnabled('discovercars');
  const transfersEnabled = isPartnerEnabled('kiwitaxi');
  const esimEnabled = isPartnerEnabled('airalo');
  const categoryPhrase = formatCategoryPhrase(true);

  useEffect(() => {
    if (!showTerms) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowTerms(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showTerms]);

  const handleJumpCategory = (category: DealCategory | 'all') => {
    onSelectCategory(category);
    const el = document.getElementById('deals');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <footer className="bg-brand-dark text-slate-300" aria-label="Site footer">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-14 pb-10">
          {/* 4-column SEO navigation & hub architecture */}
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-10 pb-12 border-b border-white/20">
            <div className="col-span-2 lg:col-span-3 space-y-3">
              <p className="font-display text-2xl font-medium text-white">
                QuickyFlight
              </p>
              <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                Independent travel curation connecting you directly to trusted providers for {categoryPhrase}.
              </p>
              <p className="text-xs text-slate-400 pt-1">
                Travel guides for Canadians · Worldwide routes
              </p>
            </div>

            {visibleRoutes.length > 0 && (
              <nav
                aria-label="Popular travel routes"
                className="lg:col-span-3 space-y-3 text-sm"
              >
                <p className="font-semibold text-white">Popular Routes</p>
                <ul className="space-y-2.5 text-slate-400">
                  {visibleRoutes.map((route) => (
                    <li key={route.label}>
                      <a
                        href={buildTravelpayoutsUrl(
                          route.partnerId,
                          route.targetUrl,
                          config,
                          'home_footer',
                        )}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="hover:text-white transition-colors inline-flex items-center gap-1"
                      >
                        <span>{route.label}</span>
                        <ArrowUpRight
                          className="w-3 h-3 text-slate-600 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <nav
              aria-label="Travel categories and guides"
              className="lg:col-span-3 space-y-3 text-sm"
            >
              <p className="font-semibold text-white">Destinations & Deals</p>
              <ul className="space-y-2.5 text-slate-400">
                {flightsEnabled && (
                  <li>
                    <button
                      type="button"
                      onClick={() => handleJumpCategory('flights')}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      International Flight Deals
                    </button>
                  </li>
                )}
                {staysEnabled && (
                  <li>
                    <button
                      type="button"
                      onClick={() => handleJumpCategory('stays')}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Boutique Stays & Hotels
                    </button>
                  </li>
                )}
                {toursEnabled && (
                  <li>
                    <button
                      type="button"
                      onClick={() => handleJumpCategory('experiences')}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Small-Group Tours & Passes
                    </button>
                  </li>
                )}
                {(carsEnabled || transfersEnabled) && (
                  <li>
                    <button
                      type="button"
                      onClick={() => handleJumpCategory('essentials')}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {carsEnabled && transfersEnabled
                        ? 'Car Rentals & Airport Transfers'
                        : carsEnabled
                          ? 'Car Rentals'
                          : 'Airport Transfers'}
                    </button>
                  </li>
                )}
                <li>
                  <a
                    href="#destinations"
                    className="hover:text-white transition-colors"
                  >
                    Amalfi, Kyoto & Iceland Guides
                  </a>
                </li>
                {esimEnabled && (
                  <li>
                    <a
                      href={buildTravelpayoutsUrl(
                        'airalo',
                        'https://www.airalo.com/',
                        config,
                        'home_footer',
                      )}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="hover:text-white transition-colors inline-flex items-center gap-1"
                    >
                      <span>Regional Travel eSIMs</span>
                      <ArrowUpRight
                        className="w-3 h-3 text-slate-600 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                )}
              </ul>
            </nav>

            <nav
              aria-label="QuickyFlight company and policies"
              className="lg:col-span-3 space-y-3 text-sm"
            >
              <p className="font-semibold text-white">Plan & Trust</p>
              <ul className="space-y-2.5 text-slate-400">
                <li>
                  <a href="#search" className="hover:text-white transition-colors">
                    {staysEnabled ? 'Flight & Stay Search' : 'Flight Search'}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenSaved}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Saved Trip Shortlist
                  </button>
                </li>
                <li>
                  <a href="/blog/" className="hover:text-white transition-colors">
                    Travel guides
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    Travel Booking FAQ
                  </a>
                </li>
                <li>
                  <a href="/about/" className="hover:text-white transition-colors">
                    About QuickyFlight
                  </a>
                </li>
                <li>Contact: coming soon</li>
                <li>
                  <a href="/affiliate-disclosure/" className="hover:text-white transition-colors">
                    Affiliate Disclosure
                  </a>
                </li>
                <li className="flex items-center gap-3 pt-0.5 text-slate-400">
                  <a href="/privacy/" className="hover:text-white transition-colors">
                    Privacy
                  </a>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => setShowTerms(true)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Terms
                  </button>
                </li>
              </ul>
            </nav>
          </div>

          {/* Concise SEO summary & legal disclosure */}
          <div className="pt-8 space-y-4">
            <p className="text-xs text-slate-400 leading-relaxed max-w-4xl">
              QuickyFlight helps independent travelers compare {categoryPhrase} across Europe, Asia, and the North Atlantic. All reservations are completed directly with trusted partner providers.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
              <p>
                Disclosure: Some links on QuickyFlight are partner links. We may earn a small commission if you book through them, at no additional cost to you.
              </p>
              <p className="whitespace-nowrap">© {new Date().getFullYear()} QuickyFlight</p>
            </div>
          </div>
        </div>
      </footer>

      {showTerms && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-info-title"
        >
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px]"
            onClick={() => setShowTerms(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-lg bg-white rounded-xl shadow-2xl p-6 sm:p-7 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <h2
                id="footer-info-title"
                className="font-display text-2xl font-medium text-slate-900"
              >
                Terms of Use
              </h2>
              <button
                type="button"
                onClick={() => setShowTerms(false)}
                aria-label="Close dialog"
                className="p-1.5 -m-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              {TERMS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShowTerms(false)}
                className="px-4 py-2 text-sm font-medium text-white bg-brand hover:bg-brand-dark rounded-md transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
