export type DealCategory = 'flights' | 'stays' | 'experiences' | 'essentials';

export type SearchTab = 'flights' | 'stays' | 'experiences' | 'essentials';

export type PartnerId =
  | 'aviasales'
  | 'hotellook'
  | 'getyourguide'
  | 'discovercars'
  | 'kiwitaxi'
  | 'airalo';

export interface AffiliateConfig {
  marker: string;
  trs: string;
  subId: string;
  whiteLabelHost: string;
}

export interface PartnerProgram {
  id: PartnerId;
  enabled: boolean;
  name: string;
  category: string;
  programId: string;
  campaignId?: string;
  typicalRate: string;
  cookieWindow: string;
  baseUrl: string;
  summary: string;
}

export interface TravelDeal {
  id: string;
  title: string;
  subtitle: string;
  destination: string;
  country: string;
  airportCode?: string;
  category: DealCategory;
  partnerId: PartnerId;
  priceUsd: number;
  priceUnit: string;
  originalPriceUsd?: number;
  seasonWindow: string;
  durationLabel: string;
  imageUrl: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  targetPath: string;
}

export interface DestinationGuide {
  id: string;
  name: string;
  region: string;
  airportCode: string;
  bestMonths: string;
  dailyBudgetUsd: number;
  headline: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  featured: boolean;
  flightPath: string;
  stayPath: string;
  tourPath: string;
}

export interface SearchDispatch {
  tab: SearchTab;
  title: string;
  subtitle: string;
  primaryUrl: string;
  primaryPartner: PartnerId;
  secondaryUrl?: string;
  secondaryPartner?: PartnerId;
  secondaryLabel?: string;
}

export interface AirportSuggestion {
  code: string;
  city: string;
  country: string;
  name?: string;
  also?: string[];
}
