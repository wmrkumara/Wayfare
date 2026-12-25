import type {
  AffiliateConfig,
  AirportSuggestion,
  DestinationGuide,
  PartnerId,
  PartnerProgram,
  TravelDeal,
} from '../types';
import { flightSearchUrl } from './tripDates';
import heroAmalfiImg from '../assets/images/hero_amalfi_coast_1798029135406.jpg';
import lisbonTramImg from '../assets/images/deal_lisbon_tram_1798029136159.jpg';
import kyotoDawnImg from '../assets/images/deal_kyoto_bamboo_1798029135522.jpg';
import reykjavikCoastImg from '../assets/images/deal_reykjavik_coast_1798029136169.jpg';
import santoriniSuiteImg from '../assets/images/deal_santorini_suite_1798029137042.jpg';
import swissAlpsImg from '../assets/images/deal_swiss_alps_1798029138340.jpg';

export const HERO_IMAGE_URL = heroAmalfiImg;

export const DEFAULT_AFFILIATE_CONFIG: AffiliateConfig = {
  marker: '248288', // Travelpayouts partner ID
  trs: '48907', // Travelpayouts project ID for quickyflight.com
  subId: 'wayfare_web',
  whiteLabelHost: '',
};

export const PARTNER_PROGRAMS: Record<PartnerId, PartnerProgram> = {
  aviasales: {
    id: 'aviasales',
    enabled: true,
    name: 'Aviasales',
    category: 'Flights',
    programId: '4114',
    campaignId: '100',
    typicalRate: 'Up to 1.5% of fare',
    cookieWindow: '30 days',
    baseUrl: 'https://www.aviasales.com',
    summary: 'Global flight metasearch comparing airlines and agencies with transparent route pricing.',
  },
  hotellook: {
    id: 'hotellook',
    enabled: false,
    name: 'Hotellook',
    category: 'Stays',
    programId: '4115',
    typicalRate: '5%–7% revenue share',
    cookieWindow: '30 days',
    baseUrl: 'https://search.hotellook.com',
    summary: 'Aggregates hotel, apartment, and boutique suite rates across major booking platforms.',
  },
  getyourguide: {
    id: 'getyourguide',
    enabled: true,
    name: 'Klook',
    category: 'Experiences',
    programId: '4110',
    campaignId: '137',
    typicalRate: '8% per completed booking',
    cookieWindow: '31 days',
    baseUrl: 'https://www.klook.com',
    summary: 'Skip-the-line tickets, architectural walking tours, ferries, and day trips worldwide.',
  },
  discovercars: {
    id: 'discovercars',
    enabled: true,
    name: 'Economybookings',
    category: 'Car Rentals',
    programId: '2018',
    campaignId: '10',
    typicalRate: '54%–70% revenue share',
    cookieWindow: '365 days',
    baseUrl: 'https://www.economybookings.com',
    summary: 'International rental comparison covering local agencies and major airport desks.',
  },
  kiwitaxi: {
    id: 'kiwitaxi',
    enabled: true,
    name: 'Kiwitaxi',
    category: 'Airport Transfers',
    programId: '647',
    campaignId: '1',
    typicalRate: '9%–12% per transfer',
    cookieWindow: '30 days',
    baseUrl: 'https://kiwitaxi.com',
    summary: 'Pre-booked fixed-price private airport pickups across more than 100 countries.',
  },
  airalo: {
    id: 'airalo',
    enabled: true,
    name: 'Airalo',
    category: 'Travel eSIM',
    programId: '8310',
    campaignId: '541',
    typicalRate: '10%–12% per eSIM pack',
    cookieWindow: '30 days',
    baseUrl: 'https://www.airalo.com',
    summary: 'Instant local and regional data eSIMs for international arrivals without roaming fees.',
  },
};

export const PARTNER_LIST: PartnerProgram[] = Object.values(PARTNER_PROGRAMS);

export function isPartnerEnabled(partnerId: PartnerId): boolean {
  return Boolean(PARTNER_PROGRAMS[partnerId]?.enabled);
}

export function getEnabledPartners(): PartnerProgram[] {
  return PARTNER_LIST.filter((partner) => partner.enabled);
}

export function formatCategoryPhrase(lowercase = true): string {
  const labels = getEnabledPartners().map((p) =>
    lowercase ? p.category.toLowerCase().replace('esim', 'eSIM') : p.category,
  );
  if (labels.length === 0) return lowercase ? 'travel deals' : 'Travel Deals';
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`;
  return `${labels.slice(0, -1).join(', ')}, and ${labels[labels.length - 1]}`;
}

export const AIRPORT_SUGGESTIONS: AirportSuggestion[] = [
  { code: 'YYZ', city: 'Toronto', country: 'Canada' },
  { code: 'YVR', city: 'Vancouver', country: 'Canada' },
  { code: 'YUL', city: 'Montreal', country: 'Canada' },
  { code: 'SYD', city: 'Sydney', country: 'Australia' },
  { code: 'DXB', city: 'Dubai', country: 'United Arab Emirates' },
  { code: 'CMB', city: 'Colombo', country: 'Sri Lanka' },
  { code: 'JFK', city: 'New York', country: 'United States' },
  { code: 'LHR', city: 'London', country: 'United Kingdom' },
  { code: 'LIS', city: 'Lisbon', country: 'Portugal' },
  { code: 'NAP', city: 'Naples / Amalfi', country: 'Italy' },
  { code: 'KIX', city: 'Kyoto / Osaka', country: 'Japan' },
  { code: 'HND', city: 'Tokyo', country: 'Japan' },
  { code: 'KEF', city: 'Reykjavik', country: 'Iceland' },
  { code: 'JTR', city: 'Santorini', country: 'Greece' },
  { code: 'ZRH', city: 'Zurich / Alps', country: 'Switzerland' },
  { code: 'CDG', city: 'Paris', country: 'France' },
  { code: 'BCN', city: 'Barcelona', country: 'Spain' },
  { code: 'SIN', city: 'Singapore', country: 'Singapore' },
];

export const TRAVEL_DEALS: TravelDeal[] = [
  {
    id: 'lisbon-roundtrip',
    title: 'Atlantic Escape to Lisbon',
    subtitle: 'Compare flights into Lisbon',
    destination: 'Lisbon',
    country: 'Portugal',
    airportCode: 'LIS',
    category: 'flights',
    partnerId: 'aviasales',
    priceUsd: 428,
    originalPriceUsd: 590,
    priceUnit: 'round trip',
    seasonWindow: 'Feb – May',
    durationLabel: '7–10 days flexible',
    imageUrl: lisbonTramImg,
    imageAlt: 'Sunlit Lisbon hillside streets and terracotta roofs overlooking the Tagus River',
    summary: 'Spring is a popular shoulder season in Lisbon. Compare fares and baggage rules before you book.',
    highlights: [
      'Opens a flight search for Lisbon (LIS)',
      'Check the dates and departure city before booking',
      'Sintra is an easy day trip by train',
    ],
    targetPath: flightSearchUrl('YYZ', 'LIS'),
  },
  {
    id: 'santorini-caldera-stay',
    title: 'Caldera Terrace Suites, Oia',
    subtitle: 'Whitewashed boutique stays overlooking the Aegean',
    destination: 'Santorini',
    country: 'Greece',
    airportCode: 'JTR',
    category: 'stays',
    partnerId: 'hotellook',
    priceUsd: 194,
    originalPriceUsd: 268,
    priceUnit: 'per night',
    seasonWindow: 'Apr – Jun',
    durationLabel: '3–5 nights suggested',
    imageUrl: santoriniSuiteImg,
    imageAlt: 'Minimalist whitewashed cliffside boutique terrace overlooking the blue Aegean Sea',
    summary:
      'Shoulder-season stays along the northern caldera offer sea-facing terraces and quiet morning light at substantially lower nightly rates than mid-July peaks.',
    highlights: [
      'Aggregated nightly comparisons across major booking sites',
      'Filter for free cancellation and breakfast included',
      'Walking distance to Oia ridge trails and boat launches',
    ],
    targetPath: 'https://search.hotellook.com/?destination=Santorini',
  },
  {
    id: 'kyoto-dawn-walk',
    title: 'Kyoto tours and activities',
    subtitle: 'Browse what is bookable on Klook',
    destination: 'Kyoto',
    country: 'Japan',
    airportCode: 'KIX',
    category: 'experiences',
    partnerId: 'getyourguide',
    priceUsd: 64,
    originalPriceUsd: 82,
    priceUnit: 'per traveler',
    seasonWindow: 'Oct – Apr',
    durationLabel: 'Varies by activity',
    imageUrl: kyotoDawnImg,
    imageAlt: 'Quiet wooden street in Kyoto Higashiyama at early morning dawn with maple trees',
    summary: 'Higashiyama, with its wooden lanes and temples, is quieter early in the morning. Browse Kyoto tours and activities and read each listing before booking.',
    highlights: [
      'Opens a Kyoto search on Klook',
      'Compare length, group size and reviews',
      'Check the cancellation rules for each activity',
    ],
    targetPath: 'https://www.klook.com/search/result/?query=Kyoto',
  },
  {
    id: 'swiss-alpine-rail',
    title: 'Swiss tours and rail day trips',
    subtitle: 'Browse what is bookable on Klook',
    destination: 'Swiss Alps',
    country: 'Switzerland',
    airportCode: 'ZRH',
    category: 'experiences',
    partnerId: 'getyourguide',
    priceUsd: 118,
    originalPriceUsd: 145,
    priceUnit: 'per traveler',
    seasonWindow: 'May – Oct',
    durationLabel: 'Varies by trip',
    imageUrl: swissAlpsImg,
    imageAlt: 'Red alpine train crossing a stone railway viaduct over a forested Swiss valley',
    summary: 'Scenic train routes are a highlight of Switzerland. Browse day trips and check what each ticket includes.',
    highlights: [
      'Opens a Switzerland search on Klook',
      'Check whether seat reservations are included',
      'Check the cancellation rules before paying',
    ],
    targetPath: 'https://www.klook.com/search/result/?query=Switzerland',
  },
  {
    id: 'iceland-coastal-drive',
    title: 'Iceland car rental',
    subtitle: 'Compare rental cars for your trip',
    destination: 'Reykjavik',
    country: 'Iceland',
    airportCode: 'KEF',
    category: 'essentials',
    partnerId: 'discovercars',
    priceUsd: 52,
    originalPriceUsd: 74,
    priceUnit: 'per day',
    seasonWindow: 'Year-round',
    durationLabel: '5–7 days recommended',
    imageUrl: reykjavikCoastImg,
    imageAlt: 'Volcanic black sand coast and basalt sea stacks in Iceland at twilight',
    summary: 'A rental car is a common way to see the South Coast. Check road and weather conditions, insurance and fuel rules before booking.',
    highlights: [
      'Opens Economybookings; enter your pick-up place and dates',
      'Compare deposit, mileage and insurance terms',
      'Check which vehicle your planned roads require',
    ],
    targetPath: 'https://www.economybookings.com/',
  },
  {
    id: 'amalfi-coastal-transfer',
    title: 'Naples Airport to Amalfi transfer',
    subtitle: 'Private airport transfer options',
    destination: 'Amalfi Coast',
    country: 'Italy',
    airportCode: 'NAP',
    category: 'essentials',
    partnerId: 'kiwitaxi',
    priceUsd: 112,
    originalPriceUsd: 138,
    priceUnit: 'per vehicle',
    seasonWindow: 'Mar – Oct',
    durationLabel: '90 min scenic drive',
    imageUrl: heroAmalfiImg,
    imageAlt: 'Amalfi Coast terraced hillside villas overlooking the calm Adriatic blue sea',
    summary: 'A private transfer is one way to get from Naples Airport to the Amalfi Coast. Compare it with buses, trains and ferries.',
    highlights: [
      'Opens Kiwitaxi to check routes and prices',
      'Check luggage and passenger limits',
      'Check the waiting time and cancellation rules',
    ],
    targetPath: 'https://kiwitaxi.com/italy/naples+airport',
  },
];

export const DESTINATION_GUIDES: DestinationGuide[] = [
  {
    id: 'guide-amalfi',
    name: 'Amalfi Coast',
    region: 'Campania, Italy',
    airportCode: 'NAP',
    bestMonths: 'May, June & September',
    dailyBudgetUsd: 185,
    headline: 'Cliffside roads, quiet ferry crossings, and late-afternoon stone villages.',
    summary:
      'Base yourself in Praiano or Minori for calmer mornings, use regional ferries to avoid coastal traffic, and fly into Naples for the shortest overland transfer.',
    imageUrl: heroAmalfiImg,
    imageAlt: 'Aerial editorial view of the Amalfi Coast cliffs and calm blue sea at golden hour',
    featured: true,
    flightPath: flightSearchUrl('YYZ', 'NAP'),
    stayPath: 'https://search.hotellook.com/?destination=Amalfi',
    tourPath: 'https://www.klook.com/search/result/?query=Amalfi%20Coast',
  },
  {
    id: 'guide-kyoto',
    name: 'Kyoto',
    region: 'Kansai, Japan',
    airportCode: 'KIX',
    bestMonths: 'March–April & November',
    dailyBudgetUsd: 135,
    headline: 'Wooden machiya quarters, moss temples, and calm morning walks.',
    summary:
      'Arrive via Kansai International and ride the Haruka Express straight into Kyoto Station. Early starts unlock Higashiyama before midday crowds.',
    imageUrl: kyotoDawnImg,
    imageAlt: 'Traditional wooden machiya lane in Kyoto Higashiyama at dawn',
    featured: false,
    flightPath: flightSearchUrl('YYZ', 'KIX'),
    stayPath: 'https://search.hotellook.com/?destination=Kyoto',
    tourPath: 'https://www.klook.com/search/result/?query=Kyoto',
  },
  {
    id: 'guide-iceland',
    name: 'Reykjavik & South Coast',
    region: 'Iceland',
    airportCode: 'KEF',
    bestMonths: 'June–August or September–March',
    dailyBudgetUsd: 165,
    headline: 'Volcanic shorelines, geothermal lagoons, and wide coastal drives.',
    summary:
      'Pair a flexible AWD rental from Keflavik with a two-night stay near Vik to catch black-sand coastlines during quiet twilight hours.',
    imageUrl: reykjavikCoastImg,
    imageAlt: 'Iceland volcanic black sand beach and sea stacks at twilight',
    featured: false,
    flightPath: flightSearchUrl('YYZ', 'KEF'),
    stayPath: 'https://search.hotellook.com/?destination=Reykjavik',
    tourPath: 'https://www.klook.com/search/result/?query=Reykjavik',
  },
];

export function formatShortDate(isoDate: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return '0106';
  }
  const [, month, day] = isoDate.split('-');
  return `${day}${month}`;
}

export function sanitizeMarker(marker: string): string {
  const cleaned = marker.trim().replace(/[^a-zA-Z0-9_-]/g, '');
  return cleaned || 'YOUR_MARKER_ID';
}

export function buildTravelpayoutsUrl(
  partnerId: PartnerId,
  targetUrl: string,
  config: AffiliateConfig,
): string {
  const program = PARTNER_PROGRAMS[partnerId];
  const marker = sanitizeMarker(config.marker);
  const subId = config.subId.trim().replace(/[^a-zA-Z0-9_.-]/g, '');
  const trs = config.trs.trim().replace(/[^0-9]/g, '');

  // If the user configured a custom Travelpayouts white-label domain for flights, route Aviasales searches there.
  if (partnerId === 'aviasales' && config.whiteLabelHost.trim()) {
    const cleanHost = config.whiteLabelHost
      .trim()
      .replace(/^https?:\/\//i, '')
      .replace(/\/+$/, '');
    const searchMatch = targetUrl.match(/\/search\/([A-Z0-9]+)/i);
    if (searchMatch) {
      const params = new URLSearchParams({ marker });
      if (subId) params.set('sub_id', subId);
      return `https://${cleanHost}/flights/${searchMatch[1]}?${params.toString()}`;
    }
  }

  const params = new URLSearchParams({
    marker,
    p: program.programId,
    u: targetUrl,
  });
  if (program.campaignId) {
    params.set('campaign_id', program.campaignId);
  }

  if (trs) {
    params.set('trs', trs);
  }
  if (subId) {
    params.set('sub_id', subId);
  }

  return `https://tp.media/r?${params.toString()}`;
}

export function buildAviasalesSearchUrl(
  originCode: string,
  destCode: string,
  departDate: string,
  returnDate: string,
  travelers: number,
): string {
  const origin = (originCode.trim().toUpperCase().slice(0, 3) || 'YYZ').replace(/[^A-Z]/g, 'X');
  const dest = (destCode.trim().toUpperCase().slice(0, 3) || 'LIS').replace(/[^A-Z]/g, 'X');
  const dep = formatShortDate(departDate);
  const ret = returnDate ? formatShortDate(returnDate) : '';
  const pax = Math.max(1, Math.min(9, travelers || 1));
  return `https://www.aviasales.com/search/${origin}${dep}${dest}${ret}${pax}`;
}

export function buildWidgetEmbedSnippet(config: AffiliateConfig): string {
  const marker = sanitizeMarker(config.marker);
  const trs = config.trs.trim() || 'YOUR_TRS_ID';
  const subId = config.subId.trim() || 'wayfare_web';

  return `<script async src="https://tp.media/content?trs=${trs}&shmarker=${marker}&sub_id=${subId}&locale=en&curr=USD&powered_by=true&border_radius=6&plain=false&color_button=%230F4C81&color_button_text=%23FFFFFF&color_border=%23E5E7EB&promo_id=4132&campaign_id=121" charset="utf-8"></script>`;
}

export function isMarkerConfigured(config: AffiliateConfig): boolean {
  const value = config.marker.trim();
  return value.length > 0 && value.toUpperCase() !== 'YOUR_MARKER_ID';
}
