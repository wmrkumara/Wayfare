import { ArrowRight } from 'lucide-react';
import type { AffiliateConfig } from '../types';
import { buildTravelpayoutsUrl, isPartnerEnabled } from '../data/travelData';
import { DEPART_DATE, flightSearchUrl } from '../data/tripDates';

interface Idea {
  title: string;
  text: string;
  code: string;
}

const SEASONS: Record<'winter' | 'spring' | 'summer' | 'autumn', { label: string; ideas: Idea[] }> = {
  winter: {
    label: 'winter',
    ideas: [
      { title: 'Colombo, Sri Lanka', text: 'Dry season on the west and south coasts.', code: 'CMB' },
      { title: 'Kochi, India', text: 'Dry season in Kerala.', code: 'COK' },
      { title: 'Cancún, Mexico', text: 'Warm, drier weather while Canada is cold.', code: 'CUN' },
    ],
  },
  spring: {
    label: 'spring',
    ideas: [
      { title: 'Tokyo, Japan', text: 'Cherry blossom, usually late March to early April.', code: 'HND' },
      { title: 'Lisbon, Portugal', text: 'Mild days before the summer crowds.', code: 'LIS' },
      { title: 'Paris, France', text: 'Parks in bloom and longer evenings.', code: 'CDG' },
    ],
  },
  summer: {
    label: 'summer',
    ideas: [
      { title: 'Reykjavik, Iceland', text: 'Very long days for road trips.', code: 'KEF' },
      { title: 'London, England', text: 'Festivals, parks and late daylight.', code: 'LHR' },
      { title: 'Edinburgh, Scotland', text: 'Festival season in August.', code: 'EDI' },
    ],
  },
  autumn: {
    label: 'autumn',
    ideas: [
      { title: 'Delhi, India', text: 'Festival season, including Diwali.', code: 'DEL' },
      { title: 'Kyoto, Japan', text: 'Autumn colours, often best in November. Fly into Osaka.', code: 'KIX' },
      { title: 'Athens, Greece', text: 'Warm days with fewer visitors than summer.', code: 'ATH' },
    ],
  },
};

const THINK_AGAIN: Idea[] = [
  { title: 'Porto, not just Lisbon', text: 'Riverside old town and the Douro wine valley.', code: 'OPO' },
  { title: 'Valencia, not just Barcelona', text: 'City beaches, old town and the home of paella.', code: 'VLC' },
  { title: 'Oaxaca, not just Cancún', text: 'Food, markets and mountain villages.', code: 'OAX' },
  { title: 'Kanazawa, not just Kyoto', text: 'Gardens and old districts. Fly into Komatsu.', code: 'KMQ' },
];

// The season of the example departure date, so the picks match the search links.
function seasonOfDeparture() {
  const month = Number(DEPART_DATE.slice(5, 7));
  if (month >= 3 && month <= 5) return SEASONS.spring;
  if (month >= 6 && month <= 8) return SEASONS.summer;
  if (month >= 9 && month <= 11) return SEASONS.autumn;
  return SEASONS.winter;
}

function IdeaList({ ideas, config, columns, placement }: { ideas: Idea[]; config: AffiliateConfig; columns: string; placement: string }) {
  return (
    <ul className={`grid grid-cols-1 sm:grid-cols-2 ${columns} gap-4`}>
      {ideas.map((idea) => (
        <li key={idea.code}>
          <a
            href={buildTravelpayoutsUrl('aviasales', flightSearchUrl('YYZ', idea.code), config, `home_${placement}_${idea.code.toLowerCase()}`)}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="flex flex-col h-full rounded-xl border border-slate-200 bg-white p-4 hover:shadow-md transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <span className="font-display text-lg font-semibold text-brand">{idea.title}</span>
            <span className="text-sm text-slate-600 mt-1 mb-3">{idea.text}</span>
            <span className="text-xs text-slate-600 mb-2">From Toronto</span>
            <span className="mt-auto inline-flex items-center justify-center gap-1.5 h-11 rounded-md bg-brand text-white text-sm font-semibold">
              Check flights
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SeasonPicks({ config }: { config: AffiliateConfig }) {
  if (!isPartnerEnabled('aviasales')) return null;
  const season = seasonOfDeparture();
  return (
    <section className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-12" aria-labelledby="season-title">
      <h2 id="season-title" className="font-display text-3xl font-semibold text-brand mb-1">
        Where to go this {season.label}
      </h2>
      <p className="text-sm text-slate-600 mb-5">Ideas for trips a few weeks ahead. Partner links.</p>
      <IdeaList ideas={season.ideas} config={config} columns="lg:grid-cols-3" placement="season" />
    </section>
  );
}

export function ThinkAgain({ config }: { config: AffiliateConfig }) {
  if (!isPartnerEnabled('aviasales')) return null;
  return (
    <section className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-12" aria-labelledby="think-title">
      <h2 id="think-title" className="font-display text-3xl font-semibold text-brand mb-1">
        Think again
      </h2>
      <p className="text-sm text-slate-600 mb-5">
        Been to the famous one? Try the place next door. Partner links.
      </p>
      <IdeaList ideas={THINK_AGAIN} config={config} columns="lg:grid-cols-4" placement="think" />
    </section>
  );
}
