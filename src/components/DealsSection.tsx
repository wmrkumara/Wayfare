import {
  BedDouble,
  Bookmark,
  Car,
  Compass,
  ExternalLink,
  Plane,
  Sparkles,
} from 'lucide-react';
import type { AffiliateConfig, DealCategory, TravelDeal } from '../types';
import {
  buildTravelpayoutsUrl,
  isPartnerEnabled,
  PARTNER_PROGRAMS,
} from '../data/travelData';
import { SafeImage } from './SafeImage';

interface DealsSectionProps {
  deals: TravelDeal[];
  activeCategory: DealCategory | 'all';
  onCategoryChange: (category: DealCategory | 'all') => void;
  savedIds: string[];
  onToggleSave: (dealId: string) => void;
  onSelectDeal: (deal: TravelDeal) => void;
  config: AffiliateConfig;
}

const FILTER_OPTIONS: {
  id: DealCategory | 'all';
  label: string;
  Icon: typeof Plane;
  iconColor: string;
}[] = [
  { id: 'all', label: 'All Deals', Icon: Sparkles, iconColor: 'text-slate-600' },
  { id: 'flights', label: 'Flights', Icon: Plane, iconColor: 'text-brand' },
  { id: 'stays', label: 'Stays', Icon: BedDouble, iconColor: 'text-brand' },
  { id: 'experiences', label: 'Experiences', Icon: Compass, iconColor: 'text-brand' },
  { id: 'essentials', label: 'Cars & Transfers', Icon: Car, iconColor: 'text-brand' },
];

export function DealsSection({
  deals,
  activeCategory,
  onCategoryChange,
  savedIds,
  onToggleSave,
  onSelectDeal,
  config,
}: DealsSectionProps) {
  const enabledDeals = deals.filter((deal) => isPartnerEnabled(deal.partnerId));
  const enabledCategories = new Set<DealCategory>(
    enabledDeals.map((deal) => deal.category),
  );
  const visibleFilters = FILTER_OPTIONS.filter(
    (option) =>
      option.id === 'all' || enabledCategories.has(option.id),
  );
  const currentCategory =
    activeCategory === 'all' || enabledCategories.has(activeCategory)
      ? activeCategory
      : 'all';
  const filteredDeals =
    currentCategory === 'all'
      ? enabledDeals
      : enabledDeals.filter((deal) => deal.category === currentCategory);

  if (enabledDeals.length === 0) {
    return null;
  }

  return (
    <section id="deals" className="py-16 sm:py-20 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-slate-500 mb-2">
              Curated Offers · Direct Partner Links
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 [text-wrap:balance]">
              {enabledCategories.size === 1 && enabledCategories.has('flights')
                ? 'Featured flight routes'
                : 'Featured fares, stays & routes'}
            </h2>
          </div>

          {enabledCategories.size > 1 && (
            <div
              role="group"
              aria-label="Filter deals by category"
              className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full"
            >
              {visibleFilters.map((option) => {
                const isActive = currentCategory === option.id;
                const Icon = option.Icon;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onCategoryChange(option.id)}
                    className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand min-h-[38px] ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${option.iconColor}`}
                      aria-hidden="true"
                    />
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredDeals.map((deal) => {
            const isSaved = savedIds.includes(deal.id);
            const partner = PARTNER_PROGRAMS[deal.partnerId];
            const partnerUrl = buildTravelpayoutsUrl(
              deal.partnerId,
              deal.targetPath,
              config,
              'home_deals',
            );

            return (
              <article
                key={deal.id}
                className="group flex flex-col h-full"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectDeal(deal)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectDeal(deal);
                    }
                  }}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-100 mb-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <SafeImage
                    src={deal.imageUrl}
                    alt={deal.imageAlt}
                    fallbackLabel={deal.destination}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                  <div className="flex items-center gap-1.5 min-w-0 truncate">
                    <span className="font-medium text-slate-700">{partner.name}</span>
                    <span aria-hidden="true">·</span>
                    <span>{deal.destination}</span>
                    <span aria-hidden="true">·</span>
                    <span>{deal.seasonWindow}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSave(deal.id)}
                    aria-label={isSaved ? `Remove ${deal.title} from saved trips` : `Save ${deal.title}`}
                    aria-pressed={isSaved}
                    className={`p-1.5 -m-1.5 rounded-md transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                      isSaved
                        ? 'text-brand'
                        : 'text-slate-400 hover:text-slate-800'
                    }`}
                  >
                    <Bookmark
                      className={`w-4 h-4 ${isSaved ? 'fill-brand' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDeal(deal)}
                  className="text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
                >
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-brand transition-colors leading-snug">
                    {deal.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {deal.subtitle}
                  </p>
                </button>

                <div className="mt-auto pt-4 flex items-center justify-between gap-4 border-t border-slate-100">
                  <span className="text-xs text-slate-500">
                    {deal.durationLabel}
                  </span>

                  <a
                    href={partnerUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="px-3.5 py-2 text-sm font-medium text-brand hover:text-white bg-transparent hover:bg-brand border border-brand/30 hover:border-brand rounded-md inline-flex items-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
                  >
                    Check live price
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
