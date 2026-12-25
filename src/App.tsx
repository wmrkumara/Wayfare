import { useEffect, useState } from 'react';
import type { DealCategory, TravelDeal } from './types';
import {
  DEFAULT_AFFILIATE_CONFIG,
  DESTINATION_GUIDES,
  isPartnerEnabled,
  TRAVEL_DEALS,
} from './data/travelData';
import { Header } from './components/Header';
import { HeroSearch } from './components/HeroSearch';
import { PopularRoutes } from './components/PopularRoutes';
import { SeasonPicks, ThinkAgain } from './components/TravelIdeas';
import { HowItWorks } from './components/HowItWorks';
import { DealsSection } from './components/DealsSection';
import { DestinationsSection } from './components/DestinationsSection';
import { DealDetailDrawer } from './components/DealDetailDrawer';
import { SavedTripsDrawer } from './components/SavedTripsDrawer';
import { TravelFaqSection } from './components/TravelFaqSection';
import { Footer } from './components/Footer';

const STORAGE_SAVED_KEY = 'wayfare_saved_deals_v1';

function readStoredSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const config = DEFAULT_AFFILIATE_CONFIG;
  const [savedIds, setSavedIds] = useState<string[]>(readStoredSavedIds);
  const [activeCategory, setActiveCategory] = useState<DealCategory | 'all'>('all');
  const [selectedDeal, setSelectedDeal] = useState<TravelDeal | null>(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors in restricted contexts.
    }
  }, [savedIds]);

  const handleToggleSave = (dealId: string) => {
    setSavedIds((prev) =>
      prev.includes(dealId)
        ? prev.filter((id) => id !== dealId)
        : [...prev, dealId],
    );
  };

  const enabledDeals = TRAVEL_DEALS.filter((deal) =>
    isPartnerEnabled(deal.partnerId),
  );
  const savedDeals = enabledDeals.filter((deal) => savedIds.includes(deal.id));
  const activeSelectedDeal =
    selectedDeal && isPartnerEnabled(selectedDeal.partnerId)
      ? selectedDeal
      : null;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        savedCount={savedDeals.length}
        onOpenSaved={() => setSavedDrawerOpen(true)}
      />

      <main className="flex-1">
        <HeroSearch config={config} />

        <PopularRoutes config={config} />

        <SeasonPicks config={config} />

        <HowItWorks />

        <DealsSection
          deals={TRAVEL_DEALS}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelectDeal={setSelectedDeal}
          config={config}
        />

        <ThinkAgain config={config} />

        <DestinationsSection guides={DESTINATION_GUIDES} config={config} />

        <TravelFaqSection />
      </main>

      <Footer
        config={config}
        onSelectCategory={setActiveCategory}
        onOpenSaved={() => setSavedDrawerOpen(true)}
      />

      <DealDetailDrawer
        deal={activeSelectedDeal}
        isSaved={activeSelectedDeal ? savedIds.includes(activeSelectedDeal.id) : false}
        onToggleSave={handleToggleSave}
        onClose={() => setSelectedDeal(null)}
        config={config}
      />

      <SavedTripsDrawer
        isOpen={savedDrawerOpen}
        savedDeals={savedDeals}
        onClose={() => setSavedDrawerOpen(false)}
        onRemove={handleToggleSave}
        onClearAll={() => setSavedIds([])}
        config={config}
      />
    </div>
  );
}
