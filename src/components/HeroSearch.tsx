import { useState } from 'react';
import {
  ArrowRight,
  BedDouble,
  Car,
  Check,
  Compass,
  Copy,
  ExternalLink,
  Plane,
  Search,
} from 'lucide-react';
import type { AffiliateConfig, SearchDispatch, SearchTab } from '../types';
import { AIRPORTS, airportLabel, findAirport, isSameCity } from '../data/airports';
import {
  buildAviasalesSearchUrl,
  buildTravelpayoutsUrl,
  formatCategoryPhrase,
  getEnabledPartners,
  isPartnerEnabled,
  PARTNER_PROGRAMS,
} from '../data/travelData';
import { checkDates, DEPART_DATE, firstDate, lastDate, RETURN_DATE } from '../data/tripDates';
import { SafeImage } from './SafeImage';
import heroImg from '../assets/images/hero_rockies.jpg';

interface HeroSearchProps {
  config: AffiliateConfig;
}

/** Messages by the id of the field they belong to. */
type FieldErrors = Partial<
  Record<'flight-origin' | 'flight-dest' | 'depart-date' | 'return-date' | 'city-destination', string>
>;

const AIRPORT_NOT_FOUND =
  'We could not find that airport. Try a large city nearby, such as Toronto or Delhi.';

const FIELD_CLASS =
  'w-full h-11 px-3 rounded-md border bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed';
const SEARCH_BUTTON_CLASS =
  'w-full h-11 px-3 rounded-md bg-sun hover:bg-sun-dark text-brand-dark text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand';
const LABEL_CLASS = 'block text-xs font-medium text-slate-600 mb-1.5';

const ALL_SEARCH_TABS: {
  id: SearchTab;
  label: string;
  Icon: typeof Plane;
  iconBg: string;
  iconColor: string;
  activeBorder: string;
  isAvailable: () => boolean;
}[] = [
  {
    id: 'flights',
    label: 'Flights',
    Icon: Plane,
    iconBg: 'bg-brand/10',
    iconColor: 'text-brand',
    activeBorder: 'border-sun',
    isAvailable: () => isPartnerEnabled('aviasales'),
  },
  {
    id: 'stays',
    label: 'Stays',
    Icon: BedDouble,
    iconBg: 'bg-brand/10',
    iconColor: 'text-brand',
    activeBorder: 'border-sun',
    isAvailable: () => isPartnerEnabled('hotellook'),
  },
  {
    id: 'experiences',
    label: 'Experiences',
    Icon: Compass,
    iconBg: 'bg-brand/10',
    iconColor: 'text-brand',
    activeBorder: 'border-sun',
    isAvailable: () => isPartnerEnabled('getyourguide'),
  },
  {
    id: 'essentials',
    label:
      isPartnerEnabled('discovercars') && isPartnerEnabled('airalo')
        ? 'Cars & eSIM'
        : isPartnerEnabled('discovercars')
          ? 'Car Rentals'
          : 'Travel eSIM',
    Icon: Car,
    iconBg: 'bg-brand/10',
    iconColor: 'text-brand',
    activeBorder: 'border-sun',
    isAvailable: () =>
      isPartnerEnabled('discovercars') || isPartnerEnabled('airalo'),
  },
];

export function HeroSearch({ config }: HeroSearchProps) {
  const visibleTabs = ALL_SEARCH_TABS.filter((tab) => tab.isAvailable());
  const defaultTab: SearchTab = visibleTabs[0]?.id ?? 'flights';
  const enabledPartners = getEnabledPartners();
  const categoryPhrase = formatCategoryPhrase(true);
  const categoryPhraseTitle = formatCategoryPhrase(false);

  const [activeTab, setActiveTab] = useState<SearchTab>(defaultTab);
  const currentTab: SearchTab = visibleTabs.some((t) => t.id === activeTab)
    ? activeTab
    : defaultTab;
  const [origin, setOrigin] = useState('Toronto (YYZ)');
  const [destination, setDestination] = useState('London Heathrow (LHR)');
  const [cityQuery, setCityQuery] = useState('Banff');
  const [departDate, setDepartDate] = useState(DEPART_DATE);
  const [returnDate, setReturnDate] = useState(RETURN_DATE);
  const [travelers, setTravelers] = useState(2);
  const [oneWay, setOneWay] = useState(false);
  const isOneWay = currentTab === 'flights' && oneWay;
  // Messages and the result box appear after a search and clear when the form is edited.
  const [searched, setSearched] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const buildSearchResult = (): { dispatch: SearchDispatch | null; errors: FieldErrors } => {
    if (currentTab === 'flights') {
      const from = findAirport(origin);
      const to = findAirport(destination);
      const dates = checkDates(departDate, isOneWay ? null : returnDate);
      const errors: FieldErrors = {};
      if (!from) errors['flight-origin'] = AIRPORT_NOT_FOUND;
      if (!to) errors['flight-dest'] = AIRPORT_NOT_FOUND;
      if (from && to && isSameCity(from, to)) {
        errors['flight-dest'] = 'Please choose two different cities.';
      }
      if (dates.depart) errors['depart-date'] = dates.depart;
      if (dates.return) errors['return-date'] = dates.return;
      if (!from || !to || Object.keys(errors).length > 0) return { dispatch: null, errors };

      const rawAviasales = buildAviasalesSearchUrl(
        from.code,
        to.code,
        departDate,
        isOneWay ? '' : returnDate,
        travelers,
      );
      const hotellookEnabled = isPartnerEnabled('hotellook');
      const rawHotellook = `https://search.hotellook.com/?destination=${encodeURIComponent(to.code)}`;

      return {
        errors: {},
        dispatch: {
          tab: 'flights',
          title: `${airportLabel(from)} to ${airportLabel(to)} · ${travelers} ${travelers === 1 ? 'traveller' : 'travellers'}`,
          subtitle: `Depart ${departDate}${!isOneWay && returnDate ? ` · Return ${returnDate}` : ' · One way'}`,
          primaryPartner: 'aviasales',
          primaryUrl: buildTravelpayoutsUrl('aviasales', rawAviasales, config, 'home_search'),
          ...(hotellookEnabled
            ? {
                secondaryPartner: 'hotellook' as const,
                secondaryUrl: buildTravelpayoutsUrl('hotellook', rawHotellook, config, 'home_search'),
                secondaryLabel: 'Compare Stays on Hotellook',
              }
            : {}),
        },
      };
    }

    const cleanCity = cityQuery.trim();
    if (!cleanCity) {
      return {
        dispatch: null,
        errors: { 'city-destination': 'Please enter a city, island or country.' },
      };
    }

    if (currentTab === 'stays' && isPartnerEnabled('hotellook')) {
      const rawStay = `https://search.hotellook.com/?destination=${encodeURIComponent(cleanCity)}&checkIn=${encodeURIComponent(departDate)}&checkOut=${encodeURIComponent(returnDate)}&adults=${travelers}`;
      const tourEnabled = isPartnerEnabled('getyourguide');
      const rawTour = `https://www.klook.com/search/result/?query=${encodeURIComponent(cleanCity)}`;
      return {
        errors: {},
        dispatch: {
          tab: 'stays',
          title: `Stays in ${cleanCity} · ${travelers} ${travelers === 1 ? 'guest' : 'guests'}`,
          subtitle: `${departDate} to ${returnDate}`,
          primaryPartner: 'hotellook',
          primaryUrl: buildTravelpayoutsUrl('hotellook', rawStay, config, 'home_search'),
          ...(tourEnabled
            ? {
                secondaryPartner: 'getyourguide' as const,
                secondaryUrl: buildTravelpayoutsUrl('getyourguide', rawTour, config, 'home_search'),
                secondaryLabel: 'Browse Local Tours',
              }
            : {}),
        },
      };
    }

    if (currentTab === 'experiences' && isPartnerEnabled('getyourguide')) {
      const rawTour = `https://www.klook.com/search/result/?query=${encodeURIComponent(cleanCity)}`;
      const taxiEnabled = isPartnerEnabled('kiwitaxi');
      const rawTaxi = `https://kiwitaxi.com/search?q=${encodeURIComponent(cleanCity)}`;
      return {
        errors: {},
        dispatch: {
          tab: 'experiences',
          title: `Experiences in ${cleanCity}`,
          subtitle: `Guided tours, day trips, and museum passes · ${travelers} ${travelers === 1 ? 'traveller' : 'travellers'}`,
          primaryPartner: 'getyourguide',
          primaryUrl: buildTravelpayoutsUrl('getyourguide', rawTour, config, 'home_search'),
          ...(taxiEnabled
            ? {
                secondaryPartner: 'kiwitaxi' as const,
                secondaryUrl: buildTravelpayoutsUrl('kiwitaxi', rawTaxi, config, 'home_search'),
                secondaryLabel: 'Book Airport Transfer',
              }
            : {}),
        },
      };
    }

    const carsEnabled = isPartnerEnabled('discovercars');
    const esimEnabled = isPartnerEnabled('airalo');
    if (carsEnabled) {
      const rawCar = `https://www.economybookings.com/`;
      const rawEsim = 'https://www.airalo.com';
      return {
        errors: {},
        dispatch: {
          tab: 'essentials',
          title: esimEnabled
            ? `Car rentals & eSIMs for ${cleanCity}`
            : `Car rentals in ${cleanCity}`,
          subtitle: `Pick up ${departDate} · Return ${returnDate}`,
          primaryPartner: 'discovercars',
          primaryUrl: buildTravelpayoutsUrl('discovercars', rawCar, config, 'home_search'),
          ...(esimEnabled
            ? {
                secondaryPartner: 'airalo' as const,
                secondaryUrl: buildTravelpayoutsUrl('airalo', rawEsim, config, 'home_search'),
                secondaryLabel: 'View Airalo eSIM Plans',
              }
            : {}),
        },
      };
    }

    if (esimEnabled) {
      const rawEsim = 'https://www.airalo.com';
      return {
        errors: {},
        dispatch: {
          tab: 'essentials',
          title: `Travel eSIMs for ${cleanCity}`,
          subtitle: 'Instant local and regional data plans',
          primaryPartner: 'airalo',
          primaryUrl: buildTravelpayoutsUrl('airalo', rawEsim, config, 'home_search'),
        },
      };
    }

    return { dispatch: null, errors: {} };
  };

  const liveSearch = buildSearchResult();

  const errors = searched ? liveSearch.errors : {};
  const dispatch = searched ? liveSearch.dispatch : null;

  const showProblems = () => {
    setSearched(true);
    const firstProblem = Object.keys(liveSearch.errors)[0];
    if (firstProblem) document.getElementById(firstProblem)?.focus();
  };

  const fieldProps = (id: keyof FieldErrors) => ({
    id,
    'aria-invalid': Boolean(errors[id]),
    'aria-describedby': errors[id] ? `${id}-error` : undefined,
    className: `${FIELD_CLASS} ${
      errors[id]
        ? 'border-red-700 focus:border-red-700 focus:ring-red-700/20'
        : 'border-slate-300 focus:border-brand focus:ring-brand/20'
    }`,
  });

  const fieldError = (id: keyof FieldErrors) =>
    errors[id] && (
      <p id={`${id}-error`} className="mt-1.5 text-sm leading-snug text-red-700 font-medium">
        {errors[id]}
      </p>
    );

  const searchButtonText = (
    <>
      <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
      Search Deals
    </>
  );

  // Shows the visitor which airport we understood, e.g. "delhi" becomes "Delhi (DEL)".
  const showAirport = (typed: string, setTyped: (text: string) => void) => {
    const airport = findAirport(typed);
    if (airport) setTyped(airportLabel(airport));
  };

  const handleCopy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      window.setTimeout(() => setCopiedUrl(null), 1800);
    } catch {
      setCopiedUrl(null);
    }
  };

  return (
    <section id="search" className="relative w-full">
      <div className="relative min-h-[540px] lg:min-h-[600px] flex flex-col justify-end overflow-hidden bg-brand-dark">
        <SafeImage
          src={heroImg}
          alt="Airplane wing over snowy mountains and a turquoise lake"
          fallbackLabel="Mountains"
          className="absolute inset-y-0 right-0 w-full lg:w-[70%] h-full object-cover object-[45%_center] lg:object-right"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/55 lg:via-30% lg:via-brand-dark to-brand-dark/20 lg:to-60% lg:to-transparent"
        />

        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 pt-20 pb-12 lg:pb-16">
          <div className="max-w-2xl mb-8 lg:mb-10">
            <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.9rem)] leading-[1.08] font-medium text-white tracking-tight [text-wrap:balance] mb-4">
              Flights from Canada <span className="block text-sun">to see family</span>
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
              Going home or visiting relatives? Compare {categoryPhrase} from travel partners.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm text-white/90">
              <li>✓ Trusted travel partners</li>
              <li>✓ One place to compare</li>
              <li>🍁 Made for Canadian travellers</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-xl overflow-hidden max-w-5xl">
            <div
              role="tablist"
              aria-label="Search category"
              className="flex items-center gap-2 px-4 pt-3 border-b border-slate-200 overflow-x-auto"
            >
              {visibleTabs.map((tab) => {
                const isActive = currentTab === tab.id;
                const Icon = tab.Icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSearched(false);
                    }}
                    className={`group px-3.5 py-2.5 text-sm font-medium border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand min-h-[46px] ${
                      isActive
                        ? `${tab.activeBorder} text-slate-900`
                        : 'border-transparent text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-md inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105 ${tab.iconBg} ${tab.iconColor}`}
                      aria-hidden="true"
                    >
                      <Icon className="w-4 h-4 stroke-[2.2]" />
                    </span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              onChange={() => setSearched(false)}
              className="p-4 sm:p-5"
            >
              {currentTab === 'flights' && (
                <fieldset className="flex gap-6 mb-3">
                  <legend className="sr-only">Trip type</legend>
                  {[
                    { label: 'Return', value: false },
                    { label: 'One way', value: true },
                  ].map((option) => (
                    <label
                      key={option.label}
                      className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-0 text-sm font-medium text-slate-800 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="trip-type"
                        checked={oneWay === option.value}
                        onChange={() => setOneWay(option.value)}
                        className="w-4 h-4 accent-brand"
                      />
                      {option.label}
                    </label>
                  ))}
                </fieldset>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.45fr_1.45fr_.95fr_.95fr_.9fr_1.05fr] gap-3 items-start">
                {currentTab === 'flights' ? (
                  <>
                    <div>
                      <label htmlFor="flight-origin" className={LABEL_CLASS}>
                        From
                      </label>
                      <input
                        {...fieldProps('flight-origin')}
                        type="text"
                        list="airports"
                        autoComplete="off"
                        value={origin}
                        onChange={(e) => setOrigin(e.target.value)}
                        onFocus={(e) => e.target.select()}
                        onBlur={() => showAirport(origin, setOrigin)}
                        placeholder="City or airport"
                      />
                      {fieldError('flight-origin')}
                    </div>
                    <div>
                      <label htmlFor="flight-dest" className={LABEL_CLASS}>
                        To
                      </label>
                      <input
                        {...fieldProps('flight-dest')}
                        type="text"
                        list="airports"
                        autoComplete="off"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        onFocus={(e) => e.target.select()}
                        onBlur={() => showAirport(destination, setDestination)}
                        placeholder="City or airport"
                      />
                      {fieldError('flight-dest')}
                    </div>
                  </>
                ) : (
                  <div className="sm:col-span-2">
                    <label htmlFor="city-destination" className={LABEL_CLASS}>
                      Destination or Country
                    </label>
                    <input
                      {...fieldProps('city-destination')}
                      type="text"
                      value={cityQuery}
                      onChange={(e) => setCityQuery(e.target.value)}
                      placeholder="e.g., Banff, Niagara Falls, Québec City"
                    />
                    {fieldError('city-destination')}
                  </div>
                )}

                <div>
                  <label htmlFor="depart-date" className={LABEL_CLASS}>
                    {currentTab === 'stays' ? 'Check-in' : 'Depart'}
                  </label>
                  <input
                    {...fieldProps('depart-date')}
                    type="date"
                    value={departDate}
                    min={firstDate()}
                    max={lastDate()}
                    onChange={(e) => setDepartDate(e.target.value)}
                  />
                  {fieldError('depart-date')}
                </div>

                <div>
                  <label htmlFor="return-date" className={LABEL_CLASS}>
                    {currentTab === 'stays' ? 'Check-out' : 'Return'}
                  </label>
                  <input
                    {...fieldProps('return-date')}
                    type="date"
                    value={isOneWay ? '' : returnDate}
                    disabled={isOneWay}
                    min={departDate || firstDate()}
                    max={lastDate()}
                    onChange={(e) => setReturnDate(e.target.value)}
                  />
                  {fieldError('return-date')}
                </div>

                <div>
                  <label htmlFor="traveler-count" className={LABEL_CLASS}>
                    Travellers
                  </label>
                  <select
                    id="traveler-count"
                    value={travelers}
                    onChange={(e) => setTravelers(Number(e.target.value))}
                    className="w-full h-11 px-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Adult' : 'Adults'}
                      </option>
                    ))}
                  </select>
                </div>

                {/* The top margin lines the button up with the fields, below their labels. */}
                <div className="sm:col-span-2 lg:col-span-1 lg:mt-[22px]">
                  {/* A search with a mistake must be a button, not a link: the Travelpayouts Drive script
                      takes over partner links and would send the visitor to the previous search. */}
                  {liveSearch.dispatch ? (
                    <a
                      href={liveSearch.dispatch.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      data-qf-search
                      onClick={() => setSearched(true)}
                      className={SEARCH_BUTTON_CLASS}
                    >
                      {searchButtonText}
                    </a>
                  ) : (
                    <button type="button" onClick={showProblems} className={SEARCH_BUTTON_CLASS}>
                      {searchButtonText}
                    </button>
                  )}
                </div>
              </div>

              <datalist id="airports">
                {AIRPORTS.map((item) => (
                  <option key={item.code} value={airportLabel(item)}>
                    {item.country}
                  </option>
                ))}
              </datalist>

              {dispatch && (
                <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900">
                      {dispatch.title}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                      {dispatch.subtitle} · Compare live rates on {PARTNER_PROGRAMS[dispatch.primaryPartner].name}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <a
                      href={dispatch.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="px-4 py-2 rounded-md bg-brand hover:bg-brand-dark text-white text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap min-h-[40px]"
                    >
                      Open {PARTNER_PROGRAMS[dispatch.primaryPartner].name}
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>

                    {dispatch.secondaryUrl &&
                      dispatch.secondaryPartner &&
                      isPartnerEnabled(dispatch.secondaryPartner) &&
                      dispatch.secondaryLabel && (
                        <a
                          href={dispatch.secondaryUrl}
                          target="_blank"
                          rel="noopener noreferrer sponsored"
                          className="px-4 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap min-h-[40px]"
                        >
                          {dispatch.secondaryLabel}
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      )}

                    <button
                      type="button"
                      onClick={() => handleCopy(dispatch.primaryUrl)}
                      className="px-3 py-2 rounded-md border border-slate-200 hover:bg-slate-50 text-slate-600 text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
                    >
                      {copiedUrl === dispatch.primaryUrl ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy Link
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

    </section>
  );
}
