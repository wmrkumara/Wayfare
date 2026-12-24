import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { AffiliateConfig, DealCategory, PartnerId } from '../types';
import {
  buildTravelpayoutsUrl,
  formatCategoryPhrase,
  getEnabledPartners,
  isPartnerEnabled,
} from '../data/travelData';

interface FooterProps {
  config: AffiliateConfig;
  onSelectCategory: (category: DealCategory | 'all') => void;
  onOpenSaved: () => void;
}

type InfoModalId = 'about' | 'disclosure' | 'privacy' | 'terms';

interface RouteLink {
  label: string;
  partnerId: PartnerId;
  targetUrl: string;
}

const POPULAR_ROUTES: RouteLink[] = [
  {
    label: 'Cheap Flights to Lisbon',
    partnerId: 'aviasales',
    targetUrl: 'https://www.aviasales.com/search/JFK1205LIS19051',
  },
  {
    label: 'Flights to Kyoto & Osaka',
    partnerId: 'aviasales',
    targetUrl: 'https://www.aviasales.com/search/JFK1011KIX20111',
  },
  {
    label: 'Flights to Reykjavik (KEF)',
    partnerId: 'aviasales',
    targetUrl: 'https://www.aviasales.com/search/JFK0109KEF08091',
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

function buildInfoModals(): Record<InfoModalId, { title: string; paragraphs: string[] }> {
  const phrase = formatCategoryPhrase(true);
  const onlyFlights =
    getEnabledPartners().length === 1 && isPartnerEnabled('aviasales');

  return {
    about: {
      title: 'About QuickyFlight',
      paragraphs: [
        onlyFlights
          ? 'QuickyFlight is an independent flight discovery guide curated to help travelers compare international airfares and seasonal routes without clutter.'
          : `QuickyFlight is an independent travel discovery guide curated to help travelers compare ${phrase} without clutter.`,
        'We focus on shoulder-season routes and direct handoffs to trusted booking providers so you always complete your reservation with full fare, baggage, and cancellation visibility.',
      ],
    },
    disclosure: {
      title: 'Affiliate Disclosure',
      paragraphs: [
        onlyFlights
          ? 'Some links on QuickyFlight are partner links. When you click through and complete a flight booking, QuickyFlight may earn a small referral commission at zero extra cost to you.'
          : `Some links on QuickyFlight are partner links. When you click through and complete a booking covering ${phrase}, QuickyFlight may earn a small referral commission at zero extra cost to you.`,
        'Editorial picks and destination guides are organized around route value, seasonality, and traveler utility. Final prices, taxes, and booking policies are always controlled by the destination provider.',
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      paragraphs: [
        'QuickyFlight stores your Saved Trips list locally inside your own browser so you can compare saved routes across visits without creating an account.',
        'If you subscribe to weekly fare alerts, your email is used solely for seasonal deal updates. When you click an outbound booking link, the destination travel provider applies its own privacy and cookie policy.',
      ],
    },
    terms: {
      title: 'Terms of Use',
      paragraphs: [
        'QuickyFlight provides informational travel planning content and comparison links. We do not issue airline tickets or process travel payments directly.',
        'Live availability, ticket pricing, baggage rules, and cancellation windows are always confirmed directly on the partner checkout page.',
      ],
    },
  };
}

export function Footer({
  config,
  onSelectCategory,
  onOpenSaved,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const [activeInfo, setActiveInfo] = useState<InfoModalId | null>(null);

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
  const infoModals = buildInfoModals();

  useEffect(() => {
    if (!activeInfo) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveInfo(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeInfo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Enter a valid email address for fare alerts.');
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail('');
  };

  const handleJumpCategory = (category: DealCategory | 'all') => {
    onSelectCategory(category);
    const el = document.getElementById('deals');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <footer className="bg-slate-950 text-slate-300" aria-label="Site footer">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-14 pb-10">
          {/* Newsletter band */}
          <div className="pb-12 mb-12 border-b border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="font-display text-2xl sm:text-3xl font-medium text-white mb-2 [text-wrap:balance]">
                Weekly flight drops & seasonal guides
              </p>
              <p className="text-sm text-slate-400 max-w-lg leading-relaxed">
                {staysEnabled
                  ? 'One quiet dispatch each week covering lower shoulder-season airfares, boutique hotel openings, and flexible coastal routes.'
                  : 'One quiet dispatch each week covering shoulder-season airfare windows and flexible international flight routes.'}
              </p>
            </div>

            <div className="lg:col-span-6 lg:flex lg:justify-end">
              {subscribed ? (
                <div className="flex items-center gap-2 text-sm text-emerald-300 bg-emerald-950/50 border border-emerald-800/70 rounded-md px-4 py-3 max-w-md w-full">
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>You are subscribed to weekly fare alerts.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-2 max-w-md w-full"
                  noValidate
                >
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <label htmlFor="alert-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="alert-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="flex-1 h-11 px-3.5 rounded-md bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:border-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="h-11 px-5 rounded-md bg-white text-slate-950 hover:bg-slate-200 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </div>
                  {error && (
                    <p role="alert" className="text-xs text-red-400">
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* 4-column SEO navigation & hub architecture */}
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-10 pb-12 border-b border-slate-800">
            <div className="col-span-2 lg:col-span-3 space-y-3">
              <p className="font-display text-2xl font-medium text-white">
                QuickyFlight
              </p>
              <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                Independent travel curation connecting you directly to trusted providers for {categoryPhrase}.
              </p>
              <p className="text-xs text-slate-500 pt-1">
                Editorial picks updated seasonally · Worldwide routes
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
                  <a href="#faq" className="hover:text-white transition-colors">
                    Travel Booking FAQ
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveInfo('about')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    About QuickyFlight
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveInfo('disclosure')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Affiliate Disclosure
                  </button>
                </li>
                <li className="flex items-center gap-3 pt-0.5 text-slate-500">
                  <button
                    type="button"
                    onClick={() => setActiveInfo('privacy')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Privacy
                  </button>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => setActiveInfo('terms')}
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
            <p className="text-xs text-slate-500 leading-relaxed max-w-4xl">
              QuickyFlight helps independent travelers compare live {categoryPhrase} across Europe, Asia, and the North Atlantic. All reservations are completed directly with trusted partner providers.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
              <p>
                Disclosure: Some links on QuickyFlight are partner links. We may earn a small commission if you book through them, at no additional cost to you.
              </p>
              <p className="whitespace-nowrap">© {new Date().getFullYear()} QuickyFlight</p>
            </div>
          </div>
        </div>
      </footer>

      {activeInfo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-info-title"
        >
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px]"
            onClick={() => setActiveInfo(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-lg bg-white rounded-xl shadow-2xl p-6 sm:p-7 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <h2
                id="footer-info-title"
                className="font-display text-2xl font-medium text-slate-900"
              >
                {infoModals[activeInfo].title}
              </h2>
              <button
                type="button"
                onClick={() => setActiveInfo(null)}
                aria-label="Close dialog"
                className="p-1.5 -m-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              {infoModals[activeInfo].paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveInfo(null)}
                className="px-4 py-2 text-sm font-medium text-white bg-cobalt hover:bg-cobalt-dark rounded-md transition-colors cursor-pointer"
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
