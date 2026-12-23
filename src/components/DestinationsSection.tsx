import { ArrowUpRight } from 'lucide-react';
import type { AffiliateConfig, DestinationGuide } from '../types';
import { buildTravelpayoutsUrl } from '../data/travelData';
import { SafeImage } from './SafeImage';

interface DestinationsSectionProps {
  guides: DestinationGuide[];
  config: AffiliateConfig;
}

export function DestinationsSection({ guides, config }: DestinationsSectionProps) {
  const featured = guides.find((g) => g.featured) ?? guides[0];
  const secondary = guides.filter((g) => g.id !== featured.id);

  return (
    <section id="destinations" className="py-16 sm:py-20 bg-mist border-y border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-xl mb-10">
          <p className="text-xs font-medium text-slate-500 mb-2">
            Field Guides · Seasonal Planning
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 [text-wrap:balance]">
            Where to go next, paired with partner routes
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <article className="lg:col-span-7 flex flex-col bg-white rounded-xl overflow-hidden border border-slate-200/80">
            <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
              <SafeImage
                src={featured.imageUrl}
                alt={featured.imageAlt}
                fallbackLabel={featured.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                <span>{featured.region}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{featured.airportCode}</span>
                <span aria-hidden="true">·</span>
                <span>Best: {featured.bestMonths}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">~${featured.dailyBudgetUsd}/day</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-medium text-slate-900 leading-tight mb-3">
                {featured.name}
              </h3>
              <p className="text-slate-700 font-medium mb-2">{featured.headline}</p>
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                {featured.summary}
              </p>

              <div className="mt-auto pt-6 flex flex-wrap items-center gap-4 border-t border-slate-100">
                <a
                  href={buildTravelpayoutsUrl('aviasales', featured.flightPath, config)}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="text-sm font-medium text-cobalt hover:text-cobalt-dark inline-flex items-center gap-1 whitespace-nowrap"
                >
                  Flights to {featured.airportCode}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={buildTravelpayoutsUrl('hotellook', featured.stayPath, config)}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="text-sm font-medium text-slate-700 hover:text-slate-900 inline-flex items-center gap-1 whitespace-nowrap"
                >
                  Compare Stays
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={buildTravelpayoutsUrl('getyourguide', featured.tourPath, config)}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="text-sm font-medium text-slate-700 hover:text-slate-900 inline-flex items-center gap-1 whitespace-nowrap"
                >
                  Local Experiences
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondary.map((guide) => (
              <article
                key={guide.id}
                className="flex flex-col flex-1 bg-white rounded-xl overflow-hidden border border-slate-200/80"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 h-full items-stretch">
                  <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden bg-slate-100">
                    <SafeImage
                      src={guide.imageUrl}
                      alt={guide.imageAlt}
                      fallbackLabel={guide.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-7 p-5 flex flex-col">
                    <p className="text-xs text-slate-500 mb-1.5 tabular-nums">
                      {guide.region} · <span className="font-mono">{guide.airportCode}</span> · ~${guide.dailyBudgetUsd}/day
                    </p>
                    <h3 className="font-display text-xl font-medium text-slate-900 leading-snug mb-2">
                      {guide.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {guide.headline}
                    </p>

                    <div className="mt-auto pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <a
                        href={buildTravelpayoutsUrl('aviasales', guide.flightPath, config)}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="text-sm font-medium text-cobalt hover:text-cobalt-dark inline-flex items-center gap-1 whitespace-nowrap"
                      >
                        Flights
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={buildTravelpayoutsUrl('hotellook', guide.stayPath, config)}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="text-sm font-medium text-slate-700 hover:text-slate-900 inline-flex items-center gap-1 whitespace-nowrap"
                      >
                        Stays
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={buildTravelpayoutsUrl('getyourguide', guide.tourPath, config)}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="text-sm font-medium text-slate-700 hover:text-slate-900 inline-flex items-center gap-1 whitespace-nowrap"
                      >
                        Tours
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
