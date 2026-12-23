import { useEffect, useState } from 'react';
import type { AffiliateConfig, DealCategory, TravelDeal } from './types';
import {
  DEFAULT_AFFILIATE_CONFIG,
  DESTINATION_GUIDES,
  TRAVEL_DEALS,
} from './data/travelData';
import { Header } from './components/Header';
import { HeroSearch } from './components/HeroSearch';
import { DealsSection } from './components/DealsSection';
import { DestinationsSection } from './components/DestinationsSection';
import { PartnersAndSetup } from './components/PartnersAndSetup';
import { DealDetailDrawer } from './components/DealDetailDrawer';
import { SavedTripsDrawer } from './components/SavedTripsDrawer';
import { Footer } from './components/Footer';

const STORAGE_CONFIG_KEY = 'wayfare_tp_config_v1';
const STORAGE_SAVED_KEY = 'wayfare_saved_deals_v1';

function readStoredConfig(): AffiliateConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_CONFIG_KEY);
    if (!raw) return DEFAULT_AFFILIATE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<AffiliateConfig>;
    return {
      marker: parsed.marker?.trim() || DEFAULT_AFFILIATE_CONFIG.marker,
      trs: parsed.trs ?? '',
      subId: parsed.subId ?? DEFAULT_AFFILIATE_CONFIG.subId,
      whiteLabelHost: parsed.whiteLabelHost ?? '',
    };
  } catch {
    return DEFAULT_AFFILIATE_CONFIG;
  }
}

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
  const [config, setConfig] = useState<AffiliateConfig>(readStoredConfig);
  const [savedIds, setSavedIds] = useState<string[]>(readStoredSavedIds);
  const [activeCategory, setActiveCategory] = useState<DealCategory | 'all'>('all');
  const [selectedDeal, setSelectedDeal] = useState<TravelDeal | null>(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors in restricted contexts.
    }
  }, [config]);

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

  const savedDeals = TRAVEL_DEALS.filter((deal) => savedIds.includes(deal.id));

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        savedCount={savedDeals.length}
        onOpenSaved={() => setSavedDrawerOpen(true)}
      />

      <main className="flex-1">
        <HeroSearch config={config} />

        <DealsSection
          deals={TRAVEL_DEALS}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelectDeal={setSelectedDeal}
          config={config}
        />

        <DestinationsSection guides={DESTINATION_GUIDES} config={config} />

        <PartnersAndSetup config={config} onChangeConfig={setConfig} />
      </main>

      <Footer config={config} />

      <DealDetailDrawer
        deal={selectedDeal}
        isSaved={selectedDeal ? savedIds.includes(selectedDeal.id) : false}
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
