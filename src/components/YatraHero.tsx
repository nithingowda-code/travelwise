import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ALL_INDIA_REGIONS, IndiaRegion } from '../data/indiaRegions';
import { TripWizardPreferences } from '../types/yatra';
import { Language, TRANSLATIONS } from '../utils/translations';
import { getLocalizedRegion } from '../utils/localizedRegions';
import { findMatchingRegions } from '../utils/destinationResolver';
import {
  getBaselineRegionWeather,
  translateWmoCode,
  useRegionWeather,
} from '../utils/weatherService';
import { WizardInitialOptions } from './TripWizardModal';
import { ActiveBackdropPlace } from './AmbientPlaceBackdrop';
import {
  Search,
  MapPin,
  Sparkles,
  Calendar,
  ShieldAlert,
  ShieldCheck,
  ChevronRight,
  Users,
  LayoutGrid,
  List,
  Compass,
  Heart,
  Landmark,
  Mountain,
  Waves,
  Flower2,
  Trees,
  Camera,
  SlidersHorizontal,
  CloudSun,
  Droplets,
  Wind,
} from 'lucide-react';

interface YatraHeroProps {
  onSelectState: (state: IndiaRegion) => void;
  onOpenTripWizard: (stateOrOptions?: string | WizardInitialOptions) => void;
  onQuickGenerate?: (prefs: TripWizardPreferences) => void;
  onActivePlaceChange?: (place: ActiveBackdropPlace) => void;
  lang: Language;
}

const REGION_TO_BACKDROP = (region: IndiaRegion, lang: Language): ActiveBackdropPlace => {
  const loc = getLocalizedRegion(region, lang);
  const t = TRANSLATIONS[lang];
  return {
    id: region.id,
    regionId: region.id,
    title: loc.name,
    subtitle: `${loc.capital} • ${loc.zoneLabel}`,
    zone: region.zone,
    image: region.image,
    credit: t.tagline,
  };
};

export const YatraHero: React.FC<YatraHeroProps> = ({
  onOpenTripWizard,
  onQuickGenerate,
  onActivePlaceChange,
  lang,
}) => {
  const t = TRANSLATIONS[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [heroDays, setHeroDays] = useState<number>(5);
  const [heroStartDate, setHeroStartDate] = useState<string>(
    () => new Date().toISOString().split('T')[0]
  );
  const [heroAdults, setHeroAdults] = useState<number>(2);
  const [heroBudgetStyle, setHeroBudgetStyle] = useState<'budget' | 'mid-range' | 'luxury'>('mid-range');
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'recommended' | 'rating' | 'season'>('recommended');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [selectedStateModal, setSelectedStateModal] = useState<IndiaRegion | null>(null);
  const [savedFavorites, setSavedFavorites] = useState<string[]>([]);
  const [showStickySearch, setShowStickySearch] = useState(false);
  const [focusedRegionId, setFocusedRegionId] = useState<string>(ALL_INDIA_REGIONS[0].id);

  const heroSearchRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const heroBudgetINR = useMemo(() => {
    const perDayPerPerson =
      heroBudgetStyle === 'budget' ? 2200 : heroBudgetStyle === 'luxury' ? 9500 : 4500;
    return heroDays * heroAdults * perDayPerPerson;
  }, [heroDays, heroAdults, heroBudgetStyle]);

  // Parse natural queries like "5 days goa" or "gioa trip"
  const parsedSearch = useMemo(() => {
    const raw = searchQuery.trim();
    const dayMatch = raw.match(/(\d+)\s*(?:day|days|d)\b/i);
    const extractedDays = dayMatch ? Math.min(14, Math.max(2, Number(dayMatch[1]))) : null;
    const cleanQuery = raw
      .replace(/\b\d+\s*(?:day|days|d)\b/gi, '')
      .replace(/\b(?:trip|tour|plan|yatra|itinerary|for|to|in)\b/gi, '')
      .replace(/\s+/g, ' ')
      .trim();

    return {
      extractedDays,
      cleanQuery,
    };
  }, [searchQuery]);

  const effectiveDays = parsedSearch.extractedDays ?? heroDays;

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSavedFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const zones = [
    { key: 'all', label: t.allZones },
    { key: 'North', label: t.north },
    { key: 'South', label: t.south },
    { key: 'East', label: t.east },
    { key: 'West', label: t.west },
    { key: 'Central', label: t.central },
    { key: 'North-East', label: t.northEast },
    { key: 'Islands', label: t.islands },
  ];

  const categories = [
    { key: 'all', label: t.moodEvery, icon: Compass },
    { key: 'heritage', label: t.moodHeritage, icon: Landmark },
    { key: 'offbeat', label: t.moodOffbeat, icon: Trees },
    { key: 'hills', label: t.moodHills, icon: Mountain },
    { key: 'beach', label: t.moodBeach, icon: Waves },
    { key: 'spiritual', label: t.moodSpiritual, icon: Flower2 },
  ];

  const { regions: queryMatchedRegions, correctedTerm } = useMemo(() => {
    return findMatchingRegions(parsedSearch.cleanQuery);
  }, [parsedSearch.cleanQuery]);

  const filteredRegions = useMemo(() => {
    let result = queryMatchedRegions.filter((region) => {
      if (selectedZone !== 'all' && region.zone !== selectedZone) {
        return false;
      }

      if (selectedCategory === 'hills') {
        const hillMatches = [
          'himachal-pradesh',
          'uttarakhand',
          'sikkim',
          'jammu-kashmir',
          'ladakh',
          'meghalaya',
          'arunachal-pradesh',
        ];
        if (!hillMatches.includes(region.id)) return false;
      } else if (selectedCategory === 'beach') {
        const beachMatches = [
          'goa',
          'kerala',
          'tamil-nadu',
          'andhra-pradesh',
          'odisha',
          'andaman-nicobar',
          'puducherry-ut',
          'lakshadweep',
        ];
        if (!beachMatches.includes(region.id)) return false;
      } else if (selectedCategory === 'heritage') {
        const heritageMatches = [
          'rajasthan',
          'madhya-pradesh',
          'uttar-pradesh',
          'karnataka',
          'bihar',
          'delhi-ncr',
          'gujarat',
          'maharashtra',
        ];
        if (!heritageMatches.includes(region.id)) return false;
      } else if (selectedCategory === 'spiritual') {
        const spiritualMatches = [
          'uttarakhand',
          'uttar-pradesh',
          'odisha',
          'tamil-nadu',
          'punjab',
          'bihar',
          'jammu-kashmir',
        ];
        if (!spiritualMatches.includes(region.id)) return false;
      }

      return true;
    });

    if (sortBy === 'rating') {
      result = [...result].sort((a, b) => b.name.length - a.name.length);
    } else if (sortBy === 'season') {
      result = [...result].sort((a) => (a.bestSeason.includes('Oct') ? -1 : 1));
    }

    return result;
  }, [queryMatchedRegions, selectedZone, selectedCategory, sortBy]);

  // Show sticky search bar once user scrolls past the main hero search capsule
  useEffect(() => {
    const handleScroll = () => {
      if (!heroSearchRef.current) return;
      const rect = heroSearchRef.current.getBoundingClientRect();
      setShowStickySearch(rect.bottom < 84);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Immediately sync backdrop when search, filters, or language change
  useEffect(() => {
    if (filteredRegions.length === 0) return;
    const current = filteredRegions.find((r) => r.id === focusedRegionId) || filteredRegions[0];
    onActivePlaceChange?.(REGION_TO_BACKDROP(current, lang));
  }, [filteredRegions, focusedRegionId, lang, onActivePlaceChange]);

  // Scroll-driven backdrop tracking
  useEffect(() => {
    if (filteredRegions.length === 0) return;

    const ratios = new Map<string, number>();
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const regionId = entry.target.getAttribute('data-region-id');
          if (!regionId) return;
          if (entry.isIntersecting) {
            ratios.set(regionId, entry.intersectionRatio);
          } else {
            ratios.delete(regionId);
          }
        });

        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          if (ratios.size === 0) return;
          const targetY = window.innerHeight * 0.42;
          let bestId: string | null = null;
          let bestScore = -Infinity;

          ratios.forEach((ratio, id) => {
            const el = cardRefs.current[id];
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const center = rect.top + rect.height / 2;
            const distPenalty = Math.abs(center - targetY) / window.innerHeight;
            const score = ratio - distPenalty * 0.65;
            if (score > bestScore) {
              bestScore = score;
              bestId = id;
            }
          });

          if (bestId) {
            const matched = filteredRegions.find((r) => r.id === bestId);
            if (matched) {
              setFocusedRegionId(matched.id);
              onActivePlaceChange?.(REGION_TO_BACKDROP(matched, lang));
            }
          }
        }, 90);
      },
      {
        rootMargin: '-18% 0px -28% 0px',
        threshold: [0.15, 0.35, 0.6, 0.85],
      }
    );

    filteredRegions.forEach((region) => {
      const el = cardRefs.current[region.id];
      if (el) observer.observe(el);
    });

    return () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      observer.disconnect();
    };
  }, [filteredRegions, viewMode, lang, onActivePlaceChange]);

  const previewRegionInBackdrop = (region: IndiaRegion) => {
    setFocusedRegionId(region.id);
    onActivePlaceChange?.(REGION_TO_BACKDROP(region, lang));
  };

  const buildQuickPrefs = (region: IndiaRegion): TripWizardPreferences => {
    const isPlaceSpecific =
      parsedSearch.cleanQuery.length > 0 &&
      region.name.toLowerCase() !== parsedSearch.cleanQuery.toLowerCase();

    return {
      startCity: 'Bengaluru',
      destinationStateIds: [region.id],
      startDate: heroStartDate,
      daysCount: effectiveDays,
      group: {
        adults: heroAdults,
        children: 0,
        seniors: 0,
        mobilityNeeds: false,
      },
      totalBudgetINR: heroBudgetINR,
      budgetStyle: heroBudgetStyle,
      transportMode: 'own_car',
      interests: ['heritage', 'nature', 'beaches', 'food'],
      crowdPreference: 'avoid_crowds',
      famousRatio: 60,
      mustVisitText: isPlaceSpecific ? parsedSearch.cleanQuery : '',
      avoidPlacesText: '',
      foodPreference: 'all',
      healthIssuesText: '',
      comfortRemote: 'moderate',
    };
  };

  const openWizardForRegion = (region?: IndiaRegion) => {
    const targetRegion = region || filteredRegions[0];
    const isPlaceSpecific =
      targetRegion &&
      parsedSearch.cleanQuery.length > 0 &&
      targetRegion.name.toLowerCase() !== parsedSearch.cleanQuery.toLowerCase();

    onOpenTripWizard({
      stateId: targetRegion?.id,
      daysCount: effectiveDays,
      startDate: heroStartDate,
      adults: heroAdults,
      budgetStyle: heroBudgetStyle,
      totalBudgetINR: heroBudgetINR,
      mustVisitText: isPlaceSpecific ? parsedSearch.cleanQuery : '',
    });
  };

  const getEstimatedRates = (regionId: string) => {
    const hash = regionId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const dailyRate = 1800 + (hash % 18) * 150;
    const budgetStay = Math.round((dailyRate * 0.45) / 100) * 100;
    const midStay = Math.round((dailyRate * 1.1) / 100) * 100;
    const luxuryStay = Math.round((dailyRate * 2.4) / 100) * 100;
    const score = (8.8 + (hash % 12) / 10).toFixed(1);
    const reviews = 1200 + (hash % 40) * 85;
    return { dailyRate, budgetStay, midStay, luxuryStay, score, reviews };
  };

  const activeRegion =
    filteredRegions.find((r) => r.id === focusedRegionId) ||
    filteredRegions[0] ||
    ALL_INDIA_REGIONS[0];
  const activeRegionLoc = getLocalizedRegion(activeRegion, lang);
  const firstMatchedRegion = filteredRegions[0] || null;
  const firstMatchedLoc = firstMatchedRegion ? getLocalizedRegion(firstMatchedRegion, lang) : null;
  const modalLoc = selectedStateModal ? getLocalizedRegion(selectedStateModal, lang) : null;

  const activeWeather = useRegionWeather(activeRegion);
  const matchedWeather = useRegionWeather(firstMatchedRegion);
  const modalWeather = useRegionWeather(selectedStateModal);

  const effectiveFocusedId = activeRegion.id;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* STICKY FLOATING SEARCH BAR */}
      <div
        className={`fixed top-20 left-0 right-0 z-30 transition-all duration-300 ${
          showStickySearch
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-4 opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 pt-2">
          <div className="rounded-2xl bg-stone-50/88 dark:bg-slate-950/82 backdrop-blur-2xl border border-stone-300/60 dark:border-white/15 shadow-2xl px-3.5 py-2.5 flex flex-wrap items-center gap-2.5">
            <div className="flex-1 min-w-[200px] flex items-center space-x-2.5 bg-white/70 dark:bg-white/5 border border-stone-300/60 dark:border-white/10 rounded-xl px-3 py-2">
              <Search className="w-4 h-4 text-sky-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && filteredRegions.length > 0) {
                    if (onQuickGenerate && parsedSearch.cleanQuery) {
                      onQuickGenerate(buildQuickPrefs(filteredRegions[0]));
                    } else {
                      openWizardForRegion(filteredRegions[0]);
                    }
                  }
                }}
                placeholder={t.searchPlaceholder}
                className="w-full bg-transparent text-xs font-semibold text-stone-900 dark:text-white placeholder:text-stone-500 dark:placeholder:text-slate-400 outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-stone-400 hover:text-stone-700 dark:hover:text-white px-1"
                  aria-label={t.clearLabel}
                >
                  ✕
                </button>
              )}
            </div>

            {activeRegion && (
              <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-sky-500/12 border border-sky-400/25 text-[11px] font-semibold text-sky-900 dark:text-sky-200">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>
                  {t.stickyInView}: {activeRegionLoc.name}
                </span>
                {activeWeather && (
                  <>
                    <span className="text-sky-400/50">•</span>
                    <CloudSun className="w-3.5 h-3.5 text-sky-400" />
                    <span>
                      {activeWeather.tempCurrent}°C · {translateWmoCode(activeWeather.weatherCode, lang)}
                    </span>
                  </>
                )}
              </div>
            )}

            <button
              onClick={() => openWizardForRegion(activeRegion)}
              className="px-4 py-2 rounded-xl bg-sky-600/90 hover:bg-sky-500/90 text-white border border-sky-400/30 font-semibold text-xs shadow-sm transition-all flex items-center space-x-1.5 shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-200" />
              <span>
                {t.stickyPlanPrefix} {activeRegionLoc.name}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* EDITORIAL HERO SECTION */}
      <div className="relative rounded-[2rem] bg-stone-50/72 dark:bg-slate-950/60 backdrop-blur-2xl border border-stone-300/60 dark:border-white/15 p-6 sm:p-10 lg:p-12 shadow-2xl overflow-hidden">
        <div className="absolute -top-24 right-0 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-0 w-80 h-80 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-white/75 dark:bg-white/10 border border-stone-300/60 dark:border-white/15 shadow-xs backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-teal-400" />
            <span className="text-[11px] font-semibold tracking-wide text-stone-700 dark:text-sky-200/95">
              {t.heroEyebrow}
            </span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl font-normal text-stone-900 dark:text-white tracking-tight leading-[1.06]">
            {t.heroTitleLead}{' '}
            <span className="italic text-sky-700 dark:text-sky-300">{t.heroTitleHighlight}</span>
          </h1>

          <p className="text-sm sm:text-base text-stone-600 dark:text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            {t.heroSubtitleFriendly}
          </p>

          {/* GLASS SEARCH CAPSULE */}
          <div ref={heroSearchRef} className="pt-3">
            <div className="bg-white/90 dark:bg-slate-900/85 backdrop-blur-xl rounded-3xl lg:rounded-full p-2.5 shadow-2xl border border-stone-300/70 dark:border-white/15 flex flex-col lg:flex-row items-stretch lg:items-center gap-2">
              {/* Segment 1: Where to? */}
              <div className="flex-[1.3] flex items-center px-4 py-2 hover:bg-stone-100/70 dark:hover:bg-white/5 rounded-2xl lg:rounded-full transition-colors cursor-text group">
                <Search className="w-5 h-5 text-sky-500 dark:text-sky-300 shrink-0 mr-3 group-hover:scale-110 transition-transform" />
                <div className="flex-1 text-left min-w-0">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 dark:text-slate-400">
                    {t.whereToLabel}
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && filteredRegions.length > 0) {
                        if (onQuickGenerate && parsedSearch.cleanQuery) {
                          onQuickGenerate(buildQuickPrefs(filteredRegions[0]));
                        } else {
                          openWizardForRegion(filteredRegions[0]);
                        }
                      }
                    }}
                    placeholder={t.searchPlaceholder}
                    className="w-full bg-transparent text-xs sm:text-sm font-semibold text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-slate-500 outline-none truncate"
                  />
                </div>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-xs text-stone-400 hover:text-stone-700 dark:hover:text-white p-1"
                    aria-label={t.clearLabel}
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="hidden lg:block w-px h-10 bg-stone-200 dark:bg-white/10" />

              {/* Segment 2: When & How Long */}
              <div className="flex-1 flex items-center px-4 py-2 hover:bg-stone-100/70 dark:hover:bg-white/5 rounded-2xl lg:rounded-full transition-colors group">
                <Calendar className="w-5 h-5 text-sky-500 shrink-0 mr-3 group-hover:scale-110 transition-transform" />
                <div className="text-left min-w-0 flex-1">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 dark:text-slate-400">
                    {t.datesLabel}
                  </div>
                  <div className="flex items-center space-x-2">
                    <select
                      value={effectiveDays}
                      onChange={(e) => setHeroDays(Number(e.target.value))}
                      aria-label={t.tripDurationLabel}
                      className="bg-transparent text-xs sm:text-sm font-semibold text-stone-900 dark:text-white outline-none cursor-pointer"
                    >
                      {[2, 3, 4, 5, 6, 7, 8, 10, 12, 14].map((d) => (
                        <option
                          key={d}
                          value={d}
                          className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                        >
                          {d} {t.daysWord} ({d - 1} {t.nightsWord})
                        </option>
                      ))}
                    </select>
                    <input
                      type="date"
                      value={heroStartDate}
                      onChange={(e) => setHeroStartDate(e.target.value)}
                      aria-label={t.startDateLabel}
                      className="bg-transparent text-[11px] font-medium text-stone-500 dark:text-slate-400 outline-none cursor-pointer w-28"
                    />
                  </div>
                </div>
              </div>

              <div className="hidden lg:block w-px h-10 bg-stone-200 dark:bg-white/10" />

              {/* Segment 3: Travelers & Comfort */}
              <div className="flex-1 flex items-center px-4 py-2 hover:bg-stone-100/70 dark:hover:bg-white/5 rounded-2xl lg:rounded-full transition-colors group">
                <Users className="w-5 h-5 text-emerald-500 shrink-0 mr-3 group-hover:scale-110 transition-transform" />
                <div className="text-left min-w-0 flex-1">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 dark:text-slate-400">
                    {t.travelersLabel}
                  </div>
                  <div className="flex items-center space-x-1.5 text-xs sm:text-sm font-semibold text-stone-900 dark:text-white">
                    <select
                      value={heroAdults}
                      onChange={(e) => setHeroAdults(Number(e.target.value))}
                      aria-label={t.adultsLabel}
                      className="bg-transparent outline-none cursor-pointer"
                    >
                      {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                        <option
                          key={n}
                          value={n}
                          className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                        >
                          {n} {n === 1 ? t.travelerSingular : t.travelerPlural}
                        </option>
                      ))}
                    </select>
                    <span className="text-stone-300 dark:text-slate-600">•</span>
                    <select
                      value={heroBudgetStyle}
                      onChange={(e) =>
                        setHeroBudgetStyle(e.target.value as 'budget' | 'mid-range' | 'luxury')
                      }
                      aria-label={t.stayStyleLabel}
                      className="bg-transparent outline-none cursor-pointer"
                    >
                      <option value="budget" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                        {t.styleBudget}
                      </option>
                      <option value="mid-range" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                        {t.styleMid}
                      </option>
                      <option value="luxury" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                        {t.styleLuxury}
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Segment 4: Primary CTA */}
              <button
                onClick={() => openWizardForRegion(filteredRegions[0])}
                className="px-7 py-3.5 rounded-2xl lg:rounded-full bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-500 hover:to-teal-500 text-white border border-sky-400/25 font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 shrink-0 active:scale-98"
              >
                <Sparkles className="w-4 h-4 text-sky-100" />
                <span>{t.craftTrip}</span>
              </button>
            </div>

            {/* Quick Suggestion Prompts */}
            {!searchQuery.trim() && (
              <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 text-[11px]">
                <span className="text-stone-500 dark:text-slate-400 font-medium">
                  {t.popularIdeasLabel}
                </span>
                {t.quickIdeas.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => setSearchQuery(p.query)}
                    className="px-3 py-1 rounded-full bg-white/60 dark:bg-white/8 hover:bg-white dark:hover:bg-white/15 border border-stone-300/60 dark:border-white/10 text-stone-700 dark:text-slate-200 font-semibold transition-all hover:scale-[1.03]"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}

            {/* Instant Search Match Banner with Live State Weather */}
            {searchQuery.trim() && filteredRegions.length > 0 && firstMatchedLoc && (
              <div className="mt-3.5 inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-2.5 rounded-2xl bg-sky-50/90 dark:bg-slate-900/90 border border-sky-400/30 text-xs shadow-lg backdrop-blur-xl animate-in fade-in">
                <span className="text-stone-700 dark:text-slate-200 font-medium">
                  {correctedTerm ? (
                    <>
                      {t.didYouMean}{' '}
                      <strong className="text-sky-700 dark:text-sky-300">{firstMatchedLoc.name}</strong>
                    </>
                  ) : (
                    <>
                      {t.matchedLabel}:{' '}
                      <strong className="text-sky-700 dark:text-sky-300">{firstMatchedLoc.name}</strong> •{' '}
                      {effectiveDays} {t.daysWord}
                    </>
                  )}
                </span>

                {matchedWeather && (
                  <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-xl bg-sky-500/12 border border-sky-400/25 text-[11px] font-semibold text-sky-800 dark:text-sky-200">
                    <CloudSun className="w-3.5 h-3.5 text-sky-500 dark:text-sky-300 shrink-0" />
                    <span>
                      {matchedWeather.tempCurrent}°C ({matchedWeather.tempMin}°–{matchedWeather.tempMax}°C)
                    </span>
                    <span className="text-sky-400/50">•</span>
                    <span>{translateWmoCode(matchedWeather.weatherCode, lang)}</span>
                    <span className="text-sky-400/50">•</span>
                    <Droplets className="w-3 h-3 text-sky-400 shrink-0" />
                    <span>{matchedWeather.rainProb}%</span>
                  </span>
                )}

                {onQuickGenerate && (
                  <button
                    onClick={() => onQuickGenerate(buildQuickPrefs(filteredRegions[0]))}
                    className="px-3.5 py-1.5 rounded-xl bg-sky-600/90 hover:bg-sky-500/90 text-white border border-sky-400/25 font-semibold flex items-center space-x-1.5 shadow-xs transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-sky-100" />
                    <span>
                      {t.buildDaysPlanPrefix} {effectiveDays} {t.daysWord} • {firstMatchedLoc.name}{' '}
                      {t.buildDaysPlanSuffix}
                    </span>
                  </button>
                )}
                <button
                  onClick={() => openWizardForRegion(filteredRegions[0])}
                  className="px-3 py-1.5 rounded-xl bg-white/80 dark:bg-white/10 border border-stone-300/70 dark:border-white/15 text-stone-800 dark:text-white font-semibold hover:border-sky-400/60 transition-colors"
                >
                  {t.fineTuneBtn}
                </button>
              </div>
            )}
          </div>

          {/* Mood / Category Pills */}
          <div className="flex items-center justify-center flex-wrap gap-2 pt-2">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center space-x-1.5 ${
                    active
                      ? 'bg-sky-600/85 dark:bg-sky-500/25 text-white dark:text-sky-100 border border-sky-400/40 shadow-xs'
                      : 'bg-white/70 dark:bg-white/8 border border-stone-300/60 dark:border-white/10 text-stone-700 dark:text-slate-200 hover:border-sky-400/50 hover:bg-white dark:hover:bg-white/15'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* FILTER & SORT TOOLBAR */}
      <div className="space-y-4">
        {/* Zone Selector Strip */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
          {zones.map((z) => (
            <button
              key={z.key}
              onClick={() => setSelectedZone(z.key)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all backdrop-blur-md ${
                selectedZone === z.key
                  ? 'bg-sky-600/85 dark:bg-sky-500/25 text-white dark:text-sky-100 border border-sky-400/40 shadow-xs'
                  : 'bg-stone-50/75 dark:bg-slate-900/65 border border-stone-300/60 dark:border-white/10 text-stone-700 dark:text-slate-200 hover:border-sky-400/50'
              }`}
            >
              {z.label}
            </button>
          ))}
        </div>

        {/* Results Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-stone-50/70 dark:bg-slate-900/55 backdrop-blur-xl border border-stone-300/50 dark:border-white/10">
          <div className="text-xs font-semibold text-stone-600 dark:text-slate-300 flex flex-wrap items-center gap-2">
            <span className="font-black text-stone-900 dark:text-white text-sm">
              {filteredRegions.length}
            </span>
            <span>{t.regionsReady}</span>
            <span className="text-stone-400 dark:text-slate-600">•</span>
            <span className="text-emerald-700 dark:text-emerald-300 font-semibold">
              {t.balancedMix}
            </span>
            <span className="hidden md:inline text-stone-400 dark:text-slate-600">•</span>
            <span className="hidden md:inline text-sky-700 dark:text-sky-300/90 text-[11px]">
              {t.scrollHint}
            </span>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
            <div className="flex items-center space-x-1.5 text-xs text-stone-600 dark:text-slate-300">
              <SlidersHorizontal className="w-3.5 h-3.5 text-sky-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'recommended' | 'rating' | 'season')}
                aria-label={t.sortRecommended}
                className="bg-white/80 dark:bg-slate-950/70 border border-stone-300/70 dark:border-white/15 text-stone-900 dark:text-white font-semibold text-xs rounded-xl px-3 py-1.5 outline-none focus:border-sky-400"
              >
                <option value="recommended">{t.sortRecommended}</option>
                <option value="rating">{t.sortRating}</option>
                <option value="season">{t.sortSeason}</option>
              </select>
            </div>

            <div className="flex items-center bg-white/80 dark:bg-slate-950/70 border border-stone-300/70 dark:border-white/15 rounded-xl p-0.5">
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'list'
                    ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300'
                    : 'text-stone-400 hover:text-stone-700 dark:hover:text-white'
                }`}
                title={t.listViewTitle}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300'
                    : 'text-stone-400 hover:text-stone-700 dark:hover:text-white'
                }`}
                title={t.gridViewTitle}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* EMPTY SEARCH STATE */}
      {filteredRegions.length === 0 && (
        <div className="rounded-3xl bg-stone-50/80 dark:bg-slate-900/70 backdrop-blur-xl border border-stone-300/60 dark:border-white/15 p-10 text-center space-y-3">
          <Compass className="w-10 h-10 text-sky-400 mx-auto opacity-80" />
          <h3 className="font-editorial text-2xl text-stone-900 dark:text-white">
            {t.emptyTitlePrefix} &quot;{searchQuery}&quot;
          </h3>
          <p className="text-xs text-stone-600 dark:text-slate-300 max-w-md mx-auto">
            {t.emptyDesc}
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedZone('all');
              setSelectedCategory('all');
            }}
            className="px-4 py-2 rounded-xl bg-sky-600/90 hover:bg-sky-500/90 text-white font-semibold text-xs"
          >
            {t.showAllRegions}
          </button>
        </div>
      )}

      {/* VIEW 1: EDITORIAL COMPARISON CARDS */}
      {viewMode === 'list' ? (
        <div className="space-y-5">
          {filteredRegions.map((region) => {
            const loc = getLocalizedRegion(region, lang);
            const rates = getEstimatedRates(region.id);
            const isFav = savedFavorites.includes(region.id);
            const isFocused = effectiveFocusedId === region.id;
            const cardWeather =
              isFocused && activeWeather ? activeWeather : getBaselineRegionWeather(region);

            return (
              <div
                key={region.id}
                ref={(el) => {
                  cardRefs.current[region.id] = el;
                }}
                data-region-id={region.id}
                onMouseEnter={() => previewRegionInBackdrop(region)}
                onClick={() => setSelectedStateModal(region)}
                className={`yatra-glass-card group rounded-3xl bg-stone-50/82 dark:bg-slate-900/68 backdrop-blur-2xl overflow-hidden cursor-pointer flex flex-col lg:flex-row border transition-all duration-300 ${
                  isFocused
                    ? 'border-sky-400/50 ring-1 ring-sky-400/20'
                    : 'border-stone-300/60 dark:border-white/12 hover:border-sky-400/40'
                }`}
              >
                {/* Left: Scenic Photo Frame */}
                <div className="relative lg:w-80 h-56 lg:h-auto overflow-hidden bg-slate-800 shrink-0">
                  <img
                    src={region.image}
                    alt={loc.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-black/25" />

                  <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5">
                    {isFocused && (
                      <span className="px-2.5 py-1 rounded-full bg-slate-900/80 text-sky-200 border border-sky-400/30 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider shadow-sm flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                        <span>{t.inBackdropBadge}</span>
                      </span>
                    )}
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/65 backdrop-blur-md text-white text-[10px] font-semibold uppercase tracking-wide border border-white/15">
                      {loc.zoneLabel}
                    </span>
                    {region.isUnionTerritory && (
                      <span className="px-2.5 py-1 rounded-full bg-teal-700/85 text-teal-100 text-[10px] font-bold uppercase border border-teal-400/25">
                        {t.utBadge}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={(e) => toggleFavorite(e, region.id)}
                    aria-label={loc.name}
                    className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-slate-950/55 hover:bg-slate-950/80 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isFav ? 'fill-rose-400 text-rose-400' : 'text-white'
                      }`}
                    />
                  </button>

                  <div className="absolute bottom-2.5 left-3.5 right-3.5 text-[10px] text-white/85 truncate flex items-center space-x-1.5">
                    <Camera className="w-3 h-3 text-sky-300 shrink-0" />
                    <span className="truncate">{loc.name}</span>
                  </div>
                </div>

                {/* Middle: Destination Story & Highlights */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-stone-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-300 transition-colors">
                          {loc.name}
                        </h3>
                        <div className="text-xs text-stone-500 dark:text-slate-400 flex items-center space-x-1.5 mt-1">
                          <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                          <span>
                            {t.baseHubLabel}: {loc.capital} • {loc.zoneLabel}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2.5 shrink-0">
                        <div className="text-right hidden sm:block">
                          <div className="text-xs font-bold text-stone-800 dark:text-slate-100">
                            {t.travelersChoice}
                          </div>
                          <div className="text-[10px] text-stone-500 dark:text-slate-400">
                            {rates.reviews.toLocaleString()} {t.reviewsWord}
                          </div>
                        </div>
                        <div className="w-11 h-11 rounded-2xl bg-sky-600/85 text-white border border-sky-400/25 flex items-center justify-center font-bold text-sm shadow-sm">
                          {rates.score}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2 text-xs text-stone-700 dark:text-slate-200">
                      <div className="flex items-center space-x-2">
                        <Sparkles className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span className="font-bold text-stone-900 dark:text-white shrink-0">
                          {t.mustSeeLabel}
                        </span>
                        <span className="truncate text-stone-600 dark:text-slate-300">
                          {loc.famousPlaces.slice(0, 2).join(' · ')}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Compass className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                        <span className="font-bold text-teal-700 dark:text-teal-300 shrink-0">
                          {t.quietEscapeLabel}
                        </span>
                        <span className="truncate text-stone-600 dark:text-slate-300">
                          {loc.offbeatPlaces[0]}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-stone-500 dark:text-slate-400 text-[11px]">
                        <Calendar className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span className="truncate">{loc.bestSeason}</span>
                      </div>
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center gap-2">
                      {loc.permitsRequired ? (
                        <span className="px-2.5 py-1 rounded-full bg-slate-500/15 border border-slate-400/25 text-[10px] font-semibold text-stone-800 dark:text-slate-200 flex items-center space-x-1">
                          <ShieldAlert className="w-3 h-3 text-sky-400 shrink-0" />
                          <span>
                            {t.permitPrefix}: {loc.permitsRequired[0].split('(')[0]}
                          </span>
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-teal-500/12 border border-teal-400/25 text-[10px] font-semibold text-teal-900 dark:text-teal-200 flex items-center space-x-1">
                          <ShieldCheck className="w-3 h-3 text-teal-400 shrink-0" />
                          <span>{t.openEntryLabel}</span>
                        </span>
                      )}

                      <span className="px-2.5 py-1 rounded-full bg-sky-500/12 border border-sky-400/25 text-[10px] font-semibold text-sky-900 dark:text-sky-200 flex items-center space-x-1.5">
                        <CloudSun className="w-3 h-3 text-sky-400 shrink-0" />
                        <span>
                          {cardWeather.tempCurrent}°C · {translateWmoCode(cardWeather.weatherCode, lang)} · {t.rainLabel} {cardWeather.rainProb}%
                        </span>
                      </span>

                      <span className="px-2.5 py-1 rounded-full bg-stone-200/70 dark:bg-white/8 text-[10px] font-semibold text-stone-700 dark:text-slate-300">
                        {t.weatherPlanBBadge}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-stone-200/70 dark:bg-white/8 text-[10px] font-semibold text-stone-700 dark:text-slate-300">
                        {t.routeMapReadyBadge}
                      </span>
                    </div>
                  </div>

                  <div className="lg:hidden pt-2 flex items-center justify-between text-xs font-semibold text-sky-700 dark:text-sky-300">
                    <span>{t.exploreTrailLabel}</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Right: Honest Daily Estimate & Action */}
                <div className="lg:w-64 border-t lg:border-t-0 lg:border-l border-stone-300/50 dark:border-white/10 p-5 sm:p-6 flex flex-col justify-between bg-stone-100/55 dark:bg-white/[0.03] shrink-0">
                  <div>
                    <div className="text-[10px] uppercase font-extrabold tracking-wider text-stone-500 dark:text-slate-400">
                      {t.typicalDailyPace}
                    </div>
                    <div className="mt-1 flex items-baseline space-x-1">
                      <span className="text-2xl font-black text-stone-900 dark:text-white">
                        ₹{rates.dailyRate.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-stone-500 dark:text-slate-400">
                        / {t.perDay}
                      </span>
                    </div>

                    <div className="mt-3.5 space-y-1.5 text-[11px] text-stone-600 dark:text-slate-400 border-t border-stone-300/50 dark:border-white/10 pt-3">
                      <div className="flex justify-between">
                        <span>{t.homestayLabel}</span>
                        <span className="font-bold text-stone-800 dark:text-slate-200">
                          ₹{rates.budgetStay.toLocaleString('en-IN')}/{t.perNightSuffix}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t.comfortHotelLabel}</span>
                        <span className="font-bold text-sky-700 dark:text-sky-300">
                          ₹{rates.midStay.toLocaleString('en-IN')}/{t.perNightSuffix}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t.boutiqueResortLabel}</span>
                        <span className="font-bold text-stone-800 dark:text-slate-200">
                          ₹{rates.luxuryStay.toLocaleString('en-IN')}/{t.perNightSuffix}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openWizardForRegion(region);
                      }}
                      className="w-full py-2.5 px-4 rounded-xl bg-sky-600/90 hover:bg-sky-500/90 text-white border border-sky-400/25 font-semibold text-xs shadow-sm flex items-center justify-center space-x-1.5 transition-all active:scale-98"
                    >
                      <span>{t.planThisJourney}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedStateModal(region);
                      }}
                      className="w-full mt-2 text-[11px] font-bold text-stone-600 dark:text-sky-300 hover:underline text-center block"
                    >
                      {t.previewSpotsSeason}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* VIEW 2: GALLERY GRID VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredRegions.map((region) => {
            const loc = getLocalizedRegion(region, lang);
            const rates = getEstimatedRates(region.id);
            const isFocused = effectiveFocusedId === region.id;
            const cardWeather =
              isFocused && activeWeather ? activeWeather : getBaselineRegionWeather(region);

            return (
              <div
                key={region.id}
                ref={(el) => {
                  cardRefs.current[region.id] = el;
                }}
                data-region-id={region.id}
                onMouseEnter={() => previewRegionInBackdrop(region)}
                onClick={() => setSelectedStateModal(region)}
                className={`yatra-glass-card group rounded-3xl bg-stone-50/82 dark:bg-slate-900/68 backdrop-blur-2xl overflow-hidden cursor-pointer flex flex-col justify-between border transition-all duration-300 ${
                  isFocused
                    ? 'border-sky-400/50 ring-1 ring-sky-400/20'
                    : 'border-stone-300/60 dark:border-white/12 hover:border-sky-400/40'
                }`}
              >
                <div className="relative h-48 w-full overflow-hidden bg-slate-800">
                  <img
                    src={region.image}
                    alt={loc.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-black/25" />

                  <div className="absolute top-3 left-3 flex items-center space-x-1.5">
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/65 backdrop-blur-md text-white text-[10px] font-semibold uppercase tracking-wider border border-white/15">
                      {loc.zoneLabel}
                    </span>
                    {region.isUnionTerritory && (
                      <span className="px-2.5 py-1 rounded-full bg-teal-700/85 text-teal-100 text-[10px] font-bold uppercase tracking-wider border border-teal-400/25">
                        {t.utBadge}
                      </span>
                    )}
                  </div>

                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-xl bg-sky-600/85 text-white font-bold text-xs shadow-xs">
                    {rates.score}
                  </div>

                  <div className="absolute bottom-2 left-3 right-3 text-[9px] text-white/80 truncate flex items-center space-x-1">
                    <Camera className="w-3 h-3 text-sky-300 shrink-0" />
                    <span className="truncate">{loc.name}</span>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-editorial text-xl font-normal text-stone-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-300 transition-colors">
                      {loc.name}
                    </h3>
                    <div className="text-[11px] text-stone-500 dark:text-slate-400 mt-0.5">
                      {t.baseHubLabel}: {loc.capital}
                    </div>

                    <div className="mt-2.5 text-xs text-stone-600 dark:text-slate-300 font-medium flex items-center space-x-1.5">
                      <Calendar className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span className="truncate">{loc.bestSeason}</span>
                    </div>

                    <div className="mt-2 inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-sky-500/10 border border-sky-400/20 text-[11px] font-semibold text-sky-800 dark:text-sky-200">
                      <CloudSun className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span className="truncate">
                        {cardWeather.tempCurrent}°C · {translateWmoCode(cardWeather.weatherCode, lang)}
                      </span>
                    </div>

                    <div className="mt-2 space-y-1 text-[11px]">
                      <div className="truncate text-sky-700 dark:text-sky-300 font-medium">
                        {t.mustSeeLabel} {loc.famousPlaces[0]}
                      </div>
                      <div className="truncate text-teal-700 dark:text-teal-300 font-medium">
                        {t.quietEscapeLabel} {loc.offbeatPlaces[0]}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-300/50 dark:border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-[9px] text-stone-500 dark:text-slate-400 uppercase font-extrabold">
                        {t.fromLabel}
                      </div>
                      <div className="text-sm font-black text-stone-900 dark:text-white">
                        ₹{rates.dailyRate.toLocaleString('en-IN')}
                        <span className="text-[10px] font-normal text-stone-500 dark:text-slate-400">
                          /{t.perDay}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openWizardForRegion(region);
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-sky-600/90 hover:bg-sky-500/90 text-white border border-sky-400/25 text-xs font-semibold flex items-center space-x-1"
                    >
                      <span>{t.planShortBtn}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* STATE QUICK DETAIL MODAL */}
      {selectedStateModal && modalLoc && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="relative w-full max-w-2xl bg-stone-50/95 dark:bg-slate-900/92 backdrop-blur-2xl rounded-3xl shadow-2xl border border-stone-300/60 dark:border-white/15 overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            <div className="relative h-64 w-full overflow-hidden">
              <img
                src={selectedStateModal.image}
                alt={modalLoc.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              <div className="absolute top-4 right-4">
                <button
                  onClick={() => setSelectedStateModal(null)}
                  className="w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/90 transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="absolute bottom-4 left-6 right-6 text-white">
                <div className="text-xs uppercase font-bold tracking-wider text-sky-300">
                  {modalLoc.zoneLabel} • {t.baseHubLabel}: {modalLoc.capital}
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-normal">
                  {modalLoc.name}
                </h2>
                <div className="text-[10px] text-white/70 mt-0.5 flex items-center space-x-1">
                  <Camera className="w-3 h-3" />
                  <span>{t.tagline}</span>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4 text-xs text-stone-700 dark:text-slate-200">
              {modalWeather && (
                <div className="p-3.5 rounded-2xl bg-teal-500/10 border border-teal-500/25 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center space-x-2.5">
                    <CloudSun className="w-5 h-5 text-sky-400 shrink-0" />
                    <div>
                      <div className="font-bold text-stone-900 dark:text-white flex items-center space-x-2">
                        <span>
                          {t.weatherNowLabel}: {modalWeather.tempCurrent}°C · {translateWmoCode(modalWeather.weatherCode, lang)}
                        </span>
                        {modalWeather.isLive && (
                          <span className="px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-800 dark:text-teal-200 text-[10px] font-bold">
                            {t.liveWeatherTag}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-stone-600 dark:text-slate-300 flex items-center space-x-3 mt-0.5">
                        <span>
                          {modalWeather.tempMin}°C – {modalWeather.tempMax}°C
                        </span>
                        <span className="inline-flex items-center space-x-1">
                          <Droplets className="w-3 h-3 text-sky-400" />
                          <span>
                            {t.rainLabel}: {modalWeather.rainProb}%
                          </span>
                        </span>
                        <span className="inline-flex items-center space-x-1">
                          <Wind className="w-3 h-3 text-teal-400" />
                          <span>
                            {t.windShortLabel}: {modalWeather.windKmh} {t.kmUnit}/{t.hrsUnit}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="p-3.5 rounded-2xl bg-sky-500/10 border border-sky-500/25 flex items-center justify-between">
                <div>
                  <div className="font-bold text-sky-950 dark:text-sky-200 mb-0.5 flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 text-sky-500" />
                    <span>{t.bestTravelWindow}</span>
                  </div>
                  <div className="text-sky-900/90 dark:text-sky-200/90">
                    {modalLoc.bestSeason}
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-sky-600/90 text-white flex items-center justify-center font-black text-sm shrink-0 ml-3">
                  {getEstimatedRates(selectedStateModal.id).score}
                </div>
              </div>

              {modalLoc.safetyAdvisory && (
                <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/25">
                  <div className="font-bold text-rose-950 dark:text-rose-200 mb-0.5">
                    {t.seasonalSafetyNote}
                  </div>
                  <div className="text-rose-900/90 dark:text-rose-200/90">
                    {modalLoc.safetyAdvisory}
                  </div>
                </div>
              )}

              {modalLoc.permitsRequired && (
                <div className="p-3.5 rounded-2xl bg-slate-500/12 border border-slate-400/25">
                  <div className="font-bold text-stone-900 dark:text-slate-100 mb-0.5">
                    {t.permitsToArrange}
                  </div>
                  <ul className="list-disc pl-5 text-stone-700 dark:text-slate-300 space-y-0.5">
                    {modalLoc.permitsRequired.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded-2xl border border-stone-300/60 dark:border-white/10 bg-white/60 dark:bg-white/5">
                  <div className="font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 mb-2 flex items-center space-x-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span>{t.iconicHighlights60}</span>
                  </div>
                  <ul className="space-y-1.5 list-disc pl-4 text-stone-700 dark:text-slate-300">
                    {modalLoc.famousPlaces.map((fp, i) => (
                      <li key={i}>{fp}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl border border-stone-300/60 dark:border-white/10 bg-white/60 dark:bg-white/5">
                  <div className="font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300 mb-2 flex items-center space-x-1.5">
                    <Compass className="w-4 h-4" />
                    <span>{t.quietCorners40}</span>
                  </div>
                  <ul className="space-y-1.5 list-disc pl-4 text-stone-700 dark:text-slate-300">
                    {modalLoc.offbeatPlaces.map((op, i) => (
                      <li key={i}>{op}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end space-x-3 border-t border-stone-300/50 dark:border-white/10">
                <button
                  onClick={() => setSelectedStateModal(null)}
                  className="px-4 py-2.5 rounded-xl border border-stone-300/70 dark:border-white/15 text-xs font-semibold text-stone-700 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-white/10"
                >
                  {t.closeBtn}
                </button>
                <button
                  onClick={() => {
                    const reg = selectedStateModal;
                    setSelectedStateModal(null);
                    openWizardForRegion(reg);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-sky-600/90 hover:bg-sky-500/90 text-white border border-sky-400/25 text-xs font-semibold shadow-sm flex items-center space-x-1.5 active:scale-98"
                >
                  <Sparkles className="w-3.5 h-3.5 text-sky-200" />
                  <span>
                    {t.buildItineraryFor} {modalLoc.name}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
