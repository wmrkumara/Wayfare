import { ArrowRight, Bus, Car, Compass, Plane, Smartphone } from 'lucide-react';
import type { AffiliateConfig, PartnerId } from '../types';
import { buildTravelpayoutsUrl, isPartnerEnabled } from '../data/travelData';
import { flightSearchUrl } from '../data/tripDates';
import torontoImg from '../assets/images/route_toronto.webp';
import parisImg from '../assets/images/route_paris.webp';
import barcelonaImg from '../assets/images/route_barcelona.webp';
import tokyoImg from '../assets/images/route_tokyo.webp';

const ROUTES = [
  { name: 'Toronto to London', code: 'yyzlhr', url: flightSearchUrl('YYZ', 'LHR'), image: torontoImg },
  { name: 'Vancouver to Tokyo', code: 'yvrhnd', url: flightSearchUrl('YVR', 'HND'), image: tokyoImg },
  { name: 'Montreal to Paris', code: 'yulcdg', url: flightSearchUrl('YUL', 'CDG'), image: parisImg },
  { name: 'Toronto to Barcelona', code: 'yyzbcn', url: flightSearchUrl('YYZ', 'BCN'), image: barcelonaImg },
];

const SERVICES: { partner: PartnerId; title: string; text: string; Icon: typeof Plane }[] = [
  { partner: 'aviasales', title: 'Flights', text: 'Compare routes and airlines', Icon: Plane },
  { partner: 'getyourguide', title: 'Experiences', text: 'Tours, activities and day trips', Icon: Compass },
  { partner: 'discovercars', title: 'Car Rentals', text: 'Pickup options worldwide', Icon: Car },
  { partner: 'kiwitaxi', title: 'Airport Transfers', text: 'Private and shared rides', Icon: Bus },
  { partner: 'airalo', title: 'Travel eSIMs', text: 'Stay connected as you travel', Icon: Smartphone },
];

export function PopularRoutes({ config }: { config: AffiliateConfig }) {
  if (!isPartnerEnabled('aviasales')) return null;
  return (
    <>
    <section className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 pt-5 sm:pt-7" aria-labelledby="routes-title">
      <h2 id="routes-title" className="font-display text-2xl sm:text-3xl font-semibold text-brand mb-1">
        Popular routes
      </h2>
      <p className="text-sm text-slate-600 mb-3">
        Return flight searches from Toronto, Vancouver and Montreal. Partner links.
      </p>
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {ROUTES.map((route) => (
          <li key={route.name}>
            <a
              href={buildTravelpayoutsUrl('aviasales', route.url, config, `home_route_${route.code}`)}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="group flex flex-col h-full rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <img src={route.image} alt="" loading="lazy" className="w-full aspect-[3/1] object-cover" />
              <span className="flex flex-col gap-2 p-3">
                <span className="text-sm sm:text-base font-semibold text-brand">{route.name}</span>
                <span className="mt-auto inline-flex items-center justify-center gap-1.5 h-11 rounded-md bg-brand group-hover:bg-brand-dark text-white text-sm font-semibold">
                  Check flights
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <a
        href="/blog/toronto-to-delhi-flights/"
        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-mist p-4 mt-4 text-sm sm:text-base font-semibold text-brand hover:shadow-md transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        Visiting family in India? Read our Toronto to Delhi guide
        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </a>
    </section>
    <div className="bg-mist border-y border-slate-200/80 mt-10">
      <ul className="max-w-[1280px] mx-auto px-5 sm:px-8 py-5 grid grid-cols-2 lg:grid-cols-5 gap-5">
        {SERVICES.filter((item) => isPartnerEnabled(item.partner)).map(({ partner, title, text, Icon }) => (
          <li key={partner} className="flex items-start gap-3">
            <Icon className="w-6 h-6 text-brand shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold text-brand">{title}</span>
              <span className="block text-xs text-slate-600">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
}
