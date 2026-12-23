import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { AffiliateConfig, DealCategory, PartnerId } from '../types';
import { buildTravelpayoutsUrl } from '../data/travelData';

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
    targetUrl: 'https://www.getyourguide.com/switzerland-l1690/',
  },
];

const INFO_MODALS: Record<InfoModalId, { title: string; paragraphs: string[] }> = {
  about: {
    title: 'About Wayfare',
    paragraphs: [
      'Wayfare is an independent travel discovery guide curated to help travelers compare flights, boutique stays, small-group tours, car rentals, airport transfers, and regional data eSIMs without clutter.',
      'We focus on shoulder-season routes, transparent starting estimates, and direct handoffs to established booking providers so you always complete your reservation with full fare, baggage, and cancellation visibility.',
    ],
  },
  disclosure: {
    title: 'Affiliate Disclosure',
    paragraphs: [
      'Some links on Wayfare are partner links. When you click through and complete a flight, hotel, tour, car rental, transfer, or eSIM booking, Wayfare may earn a small referral commission at zero extra cost to you.',
      'Editorial picks and destination guides are organized around route value, seasonality, and traveler utility. Final prices, taxes, and booking policies are always controlled by the destination provider.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'Wayfare stores your Saved Trips list locally inside your own browser so you can compare routes and stays across visits without creating an account.',
      'If you subscribe to weekly fare alerts, your email is used solely for seasonal deal updates. When you click an outbound booking link, the destination travel provider applies its own privacy and cookie policy.',
    ],
  },
  terms: {
    title: 'Terms of Use',
    paragraphs: [
      'Wayfare provides informational travel planning content and comparison links. We do not issue airline tickets, manage hotel reservations, or process travel payments directly.',
      'Displayed prices are starting estimates gathered for planning convenience and may change based on travel dates, seat inventory, and currency rates. Always review final terms and cancellation windows on the partner checkout page.',
    ],
  },
};

export function Footer({
  config,
  onSelectCategory,
  onOpenSaved,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const [activeInfo, setActiveInfo] = useState<InfoModalId | null>(null);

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
                One quiet dispatch each week covering lower shoulder-season airfares, boutique hotel openings, and flexible coastal routes.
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
                Wayfare
              </p>
              <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                Independent travel curation connecting you directly to trusted airlines, boutique stays, guided experiences, car rentals, and travel eSIMs.
              </p>
              <p className="text-xs text-slate-500 pt-1">
                Editorial picks updated seasonally · Worldwide routes
              </p>
            </div>

            <nav
              aria-label="Popular travel routes"
              className="lg:col-span-3 space-y-3 text-sm"
            >
              <p className="font-semibold text-white">Popular Routes</p>
              <ul className="space-y-2.5 text-slate-400">
                {POPULAR_ROUTES.map((route) => (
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

            <nav
              aria-label="Travel categories and guides"
              className="lg:col-span-3 space-y-3 text-sm"
            >
              <p className="font-semibold text-white">Destinations & Deals</p>
              <ul className="space-y-2.5 text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => handleJumpCategory('flights')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    International Flight Deals
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleJumpCategory('stays')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Boutique Stays & Hotels
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleJumpCategory('experiences')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Small-Group Tours & Passes
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleJumpCategory('essentials')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Car Rentals & Airport Transfers
                  </button>
                </li>
                <li>
                  <a
                    href="#destinations"
                    className="hover:text-white transition-colors"
                  >
                    Amalfi, Kyoto & Iceland Guides
                  </a>
                </li>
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
              </ul>
            </nav>

            <nav
              aria-label="Wayfare company and policies"
              className="lg:col-span-3 space-y-3 text-sm"
            >
              <p className="font-semibold text-white">Plan & Trust</p>
              <ul className="space-y-2.5 text-slate-400">
                <li>
                  <a href="#search" className="hover:text-white transition-colors">
                    Flight & Stay Search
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
                    About Wayfare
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
              Wayfare helps independent travelers compare cheap international flights, shoulder-season boutique hotels, guided walking tours, scenic rail passes, all-wheel-drive car rentals, fixed-price airport pickups, and international data eSIMs across Europe, Asia, and the North Atlantic. All reservations are completed directly with trusted partner airlines, hotels, and travel providers.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
              <p>
                Disclosure: Some links on Wayfare are partner links. We may earn a small commission if you book through them, at no additional cost to you.
              </p>
              <p className="whitespace-nowrap">© {new Date().getFullYear()} Wayfare</p>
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
                {INFO_MODALS[activeInfo].title}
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
              {INFO_MODALS[activeInfo].paragraphs.map((paragraph) => (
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
