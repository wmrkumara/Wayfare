import { useEffect } from 'react';
import { Bookmark, Check, ExternalLink, X } from 'lucide-react';
import type { AffiliateConfig, TravelDeal } from '../types';
import { buildTravelpayoutsUrl, PARTNER_PROGRAMS } from '../data/travelData';
import { SafeImage } from './SafeImage';

interface DealDetailDrawerProps {
  deal: TravelDeal | null;
  isSaved: boolean;
  onToggleSave: (dealId: string) => void;
  onClose: () => void;
  config: AffiliateConfig;
}

export function DealDetailDrawer({
  deal,
  isSaved,
  onToggleSave,
  onClose,
  config,
}: DealDetailDrawerProps) {
  useEffect(() => {
    if (!deal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [deal, onClose]);

  if (!deal) return null;

  const partner = PARTNER_PROGRAMS[deal.partnerId];
  const partnerUrl = buildTravelpayoutsUrl(deal.partnerId, deal.targetPath, config);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="deal-drawer-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg bg-white h-full overflow-y-auto shadow-2xl flex flex-col">
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur border-b border-slate-200">
          <p className="text-xs font-medium text-slate-500">
            {partner.name} · {deal.destination}, {deal.country}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close deal details"
            className="p-2 -mr-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="aspect-[16/10] w-full bg-slate-100 overflow-hidden shrink-0">
          <SafeImage
            src={deal.imageUrl}
            alt={deal.imageAlt}
            fallbackLabel={deal.destination}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 flex-1 space-y-6">
          <div>
            <p className="text-xs text-slate-500 mb-1.5">
              {deal.seasonWindow} · {deal.durationLabel}
              {deal.airportCode ? ` · Airport ${deal.airportCode}` : ''}
            </p>
            <h2
              id="deal-drawer-title"
              className="font-display text-2xl sm:text-3xl font-medium text-slate-900 leading-tight"
            >
              {deal.title}
            </h2>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              {deal.summary}
            </p>
          </div>

          <div className="pt-5 border-t border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">
              What to expect
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {deal.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-cobalt shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-slate-200 text-xs text-slate-500 space-y-1">
            <p className="font-medium text-slate-700">Partner disclosure</p>
            <p>
              Booking links redirect to {partner.name} via Travelpayouts marker{' '}
              <span className="font-mono text-slate-700">{config.marker}</span>. Live availability, baggage rules, and final taxes are confirmed on the partner checkout page.
            </p>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="tabular-nums">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold text-slate-900">
                ${deal.priceUsd}
              </span>
              {deal.originalPriceUsd && (
                <span className="text-xs text-slate-400 line-through">
                  ${deal.originalPriceUsd}
                </span>
              )}
            </div>
            <span className="text-xs text-slate-500">From · {deal.priceUnit}</span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(deal.id)}
              aria-pressed={isSaved}
              className={`px-3.5 py-2.5 rounded-md border text-sm font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer min-h-[42px] ${
                isSaved
                  ? 'border-cobalt text-cobalt bg-cobalt/5'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark
                className={`w-4 h-4 ${isSaved ? 'fill-cobalt' : ''}`}
                aria-hidden="true"
              />
              {isSaved ? 'Saved' : 'Save'}
            </button>

            <a
              href={partnerUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="px-5 py-2.5 rounded-md bg-cobalt hover:bg-cobalt-dark text-white text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap min-h-[42px]"
            >
              Open {partner.name}
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
