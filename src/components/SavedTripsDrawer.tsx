import { useEffect } from 'react';
import { ExternalLink, Trash2, X } from 'lucide-react';
import type { AffiliateConfig, TravelDeal } from '../types';
import { buildTravelpayoutsUrl, PARTNER_PROGRAMS } from '../data/travelData';
import { SafeImage } from './SafeImage';

interface SavedTripsDrawerProps {
  isOpen: boolean;
  savedDeals: TravelDeal[];
  onClose: () => void;
  onRemove: (dealId: string) => void;
  onClearAll: () => void;
  config: AffiliateConfig;
}

export function SavedTripsDrawer({
  isOpen,
  savedDeals,
  onClose,
  onRemove,
  onClearAll,
  config,
}: SavedTripsDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const estimatedTotal = savedDeals.reduce((sum, d) => sum + d.priceUsd, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-drawer-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2
              id="saved-drawer-title"
              className="font-display text-xl font-medium text-slate-900"
            >
              Saved Trips
            </h2>
            <p className="text-xs text-slate-500 tabular-nums">
              {savedDeals.length} {savedDeals.length === 1 ? 'item' : 'items'} stored in your browser
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved trips"
            className="p-2 -mr-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {savedDeals.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-display text-xl text-slate-900 mb-2">
                Your trip list is empty
              </p>
              <p className="text-sm text-slate-600 max-w-xs mb-6">
                Bookmark flights, stays, tours, or car rentals as you browse to compare partner rates side by side.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-white bg-cobalt hover:bg-cobalt-dark rounded-md transition-colors cursor-pointer"
              >
                Explore Deals
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200">
              {savedDeals.map((deal) => {
                const partner = PARTNER_PROGRAMS[deal.partnerId];
                const partnerUrl = buildTravelpayoutsUrl(
                  deal.partnerId,
                  deal.targetPath,
                  config,
                );
                return (
                  <li key={deal.id} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                    <div className="w-24 h-20 rounded-md overflow-hidden bg-slate-100 shrink-0">
                      <SafeImage
                        src={deal.imageUrl}
                        alt={deal.imageAlt}
                        fallbackLabel={deal.destination}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900 leading-snug truncate">
                          {deal.title}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemove(deal.id)}
                          aria-label={`Remove ${deal.title}`}
                          className="p-1 text-slate-400 hover:text-red-600 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {partner.name} · {deal.destination}
                      </p>
                      <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900 tabular-nums">
                          ${deal.priceUsd}{' '}
                          <span className="text-xs font-normal text-slate-500">
                            {deal.priceUnit}
                          </span>
                        </span>
                        <a
                          href={partnerUrl}
                          target="_blank"
                          rel="noopener noreferrer sponsored"
                          className="text-xs font-medium text-cobalt hover:text-cobalt-dark inline-flex items-center gap-1 whitespace-nowrap"
                        >
                          Book
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {savedDeals.length > 0 && (
          <div className="border-t border-slate-200 px-6 py-4 bg-mist space-y-3">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-slate-600">Combined starting estimate</span>
              <span className="text-lg font-semibold text-slate-900 tabular-nums">
                ${estimatedTotal}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Prices vary by date and traveler count. Open each partner link to confirm live checkout totals.
            </p>
            <button
              type="button"
              onClick={onClearAll}
              className="w-full py-2 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-300 bg-white rounded-md transition-colors cursor-pointer"
            >
              Clear Saved Trips
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
