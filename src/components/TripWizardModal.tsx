import React, { useEffect, useMemo, useState } from 'react';
import { TripWizardPreferences, ActivityCategory } from '../types/yatra';
import { ALL_INDIA_REGIONS } from '../data/indiaRegions';
import { Language, TRANSLATIONS } from '../utils/translations';
import { getLocalizedRegion } from '../utils/localizedRegions';
import { findMatchingRegions } from '../utils/destinationResolver';
import { translateWmoCode, useRegionWeather } from '../utils/weatherService';
import { YatraLogo } from './YatraLogo';
import {
  X,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Flame,
  Search,
  CloudSun,
  Droplets,
  Wind,
} from 'lucide-react';

export interface WizardInitialOptions {
  stateId?: string;
  daysCount?: number;
  startDate?: string;
  adults?: number;
  budgetStyle?: 'budget' | 'mid-range' | 'luxury';
  totalBudgetINR?: number;
  mustVisitText?: string;
}

interface TripWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGeneratePlan: (prefs: TripWizardPreferences) => void;
  initialStateId?: string;
  initialOptions?: WizardInitialOptions;
  lang: Language;
}

export const TripWizardModal: React.FC<TripWizardModalProps> = ({
  isOpen,
  onClose,
  onGeneratePlan,
  initialStateId,
  initialOptions,
  lang,
}) => {
  const t = TRANSLATIONS[lang];
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [stateFilterQuery, setStateFilterQuery] = useState<string>('');

  const [startCity, setStartCity] = useState('Bengaluru');
  const [selectedStates, setSelectedStates] = useState<string[]>(
    initialStateId ? [initialStateId] : ['goa']
  );
  const [startDate, setStartDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [daysCount, setDaysCount] = useState<number>(4);

  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [childrenAges, setChildrenAges] = useState<string>('');
  const [seniors, setSeniors] = useState<number>(0);
  const [mobilityNeeds, setMobilityNeeds] = useState<boolean>(false);
  const [mobilityDetails, setMobilityDetails] = useState<string>('');

  const [totalBudgetINR, setTotalBudgetINR] = useState<number>(45000);
  const [budgetStyle, setBudgetStyle] = useState<'budget' | 'mid-range' | 'luxury'>('mid-range');
  const [transportMode, setTransportMode] = useState<
    'own_car' | 'rented_car' | 'rented_bike' | 'train' | 'bus' | 'flight' | 'mixed'
  >('own_car');

  const [interests, setInterests] = useState<ActivityCategory[]>(['heritage', 'nature', 'food']);
  const [crowdPreference, setCrowdPreference] = useState<'avoid_crowds' | 'dont_mind'>(
    'avoid_crowds'
  );
  const [famousRatio, setFamousRatio] = useState<number>(60);

  const [mustVisitText, setMustVisitText] = useState<string>('');
  const [avoidPlacesText, setAvoidPlacesText] = useState<string>('');
  const [foodPreference, setFoodPreference] = useState<'all' | 'veg' | 'jain' | 'halal' | 'vegan'>(
    'all'
  );
  const [healthIssuesText, setHealthIssuesText] = useState<string>('');

  useEffect(() => {
    if (!isOpen) return;
    setCurrentStep(1);
    setStateFilterQuery('');

    const targetState = initialOptions?.stateId ?? initialStateId;
    if (targetState) {
      setSelectedStates([targetState]);
    }
    if (initialOptions?.daysCount) {
      setDaysCount(initialOptions.daysCount);
    }
    if (initialOptions?.startDate) {
      setStartDate(initialOptions.startDate);
    }
    if (initialOptions?.adults) {
      setAdults(initialOptions.adults);
    }
    if (initialOptions?.budgetStyle) {
      setBudgetStyle(initialOptions.budgetStyle);
    }
    if (initialOptions?.totalBudgetINR) {
      setTotalBudgetINR(initialOptions.totalBudgetINR);
    }
    if (initialOptions?.mustVisitText !== undefined) {
      setMustVisitText(initialOptions.mustVisitText);
    }
  }, [isOpen, initialStateId, initialOptions]);

  const filteredModalRegions = useMemo(() => {
    if (!stateFilterQuery.trim()) return ALL_INDIA_REGIONS;
    return findMatchingRegions(stateFilterQuery).regions;
  }, [stateFilterQuery]);

  const activeWizardRegion = useMemo(() => {
    const primaryId = selectedStates[0];
    if (primaryId && primaryId !== 'surprise') {
      return ALL_INDIA_REGIONS.find((r) => r.id === primaryId) || ALL_INDIA_REGIONS[0];
    }
    return filteredModalRegions[0] || ALL_INDIA_REGIONS[0];
  }, [selectedStates, filteredModalRegions]);

  const wizardWeather = useRegionWeather(activeWizardRegion);
  const wizardRegionLoc = getLocalizedRegion(activeWizardRegion, lang);

  if (!isOpen) return null;

  const toggleStateSelection = (stateId: string) => {
    if (stateId === 'surprise') {
      setSelectedStates(['surprise']);
      return;
    }
    const filtered = selectedStates.filter((s) => s !== 'surprise');
    if (filtered.includes(stateId)) {
      if (filtered.length > 1) {
        setSelectedStates(filtered.filter((s) => s !== stateId));
      }
    } else if (filtered.length >= 3) {
      setSelectedStates([...filtered.slice(1), stateId]);
    } else {
      setSelectedStates([...filtered, stateId]);
    }
  };

  const toggleInterest = (cat: ActivityCategory) => {
    if (interests.includes(cat)) {
      if (interests.length > 1) {
        setInterests(interests.filter((i) => i !== cat));
      }
    } else {
      setInterests([...interests, cat]);
    }
  };

  const handleFinish = () => {
    const resolvedStates =
      selectedStates.length > 0
        ? selectedStates
        : initialOptions?.stateId
          ? [initialOptions.stateId]
          : initialStateId
            ? [initialStateId]
            : ['goa'];

    const prefs: TripWizardPreferences = {
      startCity,
      destinationStateIds: resolvedStates,
      startDate,
      daysCount,
      group: {
        adults,
        children,
        childrenAges,
        seniors,
        mobilityNeeds,
        mobilityDetails,
      },
      totalBudgetINR,
      budgetStyle,
      transportMode,
      interests,
      crowdPreference,
      famousRatio,
      mustVisitText,
      avoidPlacesText,
      foodPreference,
      healthIssuesText,
      comfortRemote: 'moderate',
    };
    onGeneratePlan(prefs);
    onClose();
  };

  const interestOptions: { key: ActivityCategory; label: string }[] = [
    { key: 'heritage', label: t.intHeritage },
    { key: 'nature', label: t.intNature },
    { key: 'spiritual', label: t.intSpiritual },
    { key: 'trekking', label: t.intTrekking },
    { key: 'wildlife', label: t.intWildlife },
    { key: 'beaches', label: t.intBeaches },
    { key: 'food', label: t.intFood },
    { key: 'adventure', label: t.intAdventure },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200">
        {/* Top Header Bar */}
        <div className="px-6 py-5 bg-white dark:bg-[#0a1128] border-b border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <YatraLogo size="sm" showWordmark={false} />
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-sky-600 via-teal-500 to-cyan-500 dark:from-sky-300 dark:via-teal-200 dark:to-cyan-300 bg-clip-text text-transparent">
                  yatra
                </span>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  {t.wizardTitle}
                </span>
                <span className="text-[10px] bg-sky-600 text-white px-2 py-0.5 rounded-full font-extrabold uppercase">
                  {t.stepWord} {currentStep} {t.ofWord} 4
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.wizardSubtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Step Progress Bar */}
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 flex">
          <div
            className="bg-sky-600 h-full transition-all duration-300"
            style={{ width: `${(currentStep / 4) * 100}%` }}
          />
        </div>

        {/* Scrollable Form Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-slate-800 dark:text-slate-100">
          {/* STEP 1 */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-in fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    {t.startCityLabel}
                  </label>
                  <input
                    type="text"
                    value={startCity}
                    onChange={(e) => setStartCity(e.target.value)}
                    placeholder={t.startCityPlaceholder}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                      {t.startDateLabel}
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full px-3 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                      {t.tripDurationLabel}
                    </label>
                    <select
                      value={daysCount}
                      onChange={(e) => setDaysCount(Number(e.target.value))}
                      className="w-full px-3 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                    >
                      {[2, 3, 4, 5, 6, 7, 8, 10, 12, 14].map((d) => (
                        <option key={d} value={d}>
                          {d} {t.daysWord} ({d - 1} {t.nightsWord})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* State & Region Selector */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.selectStatesLabel}
                  </label>
                  <button
                    type="button"
                    onClick={() => toggleStateSelection('surprise')}
                    className={`text-xs px-3 py-1 rounded-xl font-bold flex items-center space-x-1.5 transition-all ${
                      selectedStates.includes('surprise')
                        ? 'bg-sky-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-sky-100'
                    }`}
                  >
                    <span>{t.surpriseMeBtn}</span>
                  </button>
                </div>

                <div className="relative mb-2.5">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                  <input
                    type="text"
                    value={stateFilterQuery}
                    onChange={(e) => setStateFilterQuery(e.target.value)}
                    placeholder={t.wizardSearchPlaceholder}
                    className="w-full pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-56 overflow-y-auto p-1.5 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900/50">
                  {filteredModalRegions.map((reg) => {
                    const loc = getLocalizedRegion(reg, lang);
                    const isSelected = selectedStates.includes(reg.id);
                    return (
                      <button
                        key={reg.id}
                        type="button"
                        onClick={() => toggleStateSelection(reg.id)}
                        className={`text-left p-2.5 rounded-xl border text-xs font-medium transition-all flex flex-col justify-between ${
                          isSelected
                            ? 'bg-sky-50 dark:bg-sky-900/35 border-sky-500 text-sky-900 dark:text-sky-200 font-bold shadow-sm ring-1 ring-sky-500'
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-sky-400/50'
                        }`}
                      >
                        <span className="truncate">{loc.name}</span>
                        <span className="text-[10px] text-slate-400 font-normal truncate">
                          {loc.capital}
                        </span>
                      </button>
                    );
                  })}
                  {filteredModalRegions.length === 0 && (
                    <div className="col-span-full py-6 text-center text-xs text-slate-400">
                      {t.noMatchingWizard}
                    </div>
                  )}
                </div>
              </div>

              {/* Live State Weather Strip inside Trip Wizard */}
              {wizardWeather && (
                <div className="p-3.5 rounded-2xl bg-sky-500/10 border border-sky-400/25 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center space-x-2.5">
                    <CloudSun className="w-5 h-5 text-sky-500 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
                        <span>
                          {wizardRegionLoc.name} • {t.weatherNowLabel}: {wizardWeather.tempCurrent}°C ·{' '}
                          {translateWmoCode(wizardWeather.weatherCode, lang)}
                        </span>
                        {wizardWeather.isLive && (
                          <span className="px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-700 dark:text-teal-200 text-[10px] font-bold">
                            {t.liveWeatherTag}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-300 flex items-center space-x-3 mt-0.5">
                        <span>
                          {wizardWeather.tempMin}°C – {wizardWeather.tempMax}°C
                        </span>
                        <span className="inline-flex items-center space-x-1">
                          <Droplets className="w-3 h-3 text-sky-500" />
                          <span>
                            {t.rainLabel}: {wizardWeather.rainProb}%
                          </span>
                        </span>
                        <span className="inline-flex items-center space-x-1">
                          <Wind className="w-3 h-3 text-teal-500" />
                          <span>
                            {t.windShortLabel}: {wizardWeather.windKmh} {t.kmUnit}/{t.hrsUnit}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Balance Ratio */}
              <div className="p-4 rounded-2xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-sky-200 mb-2">
                  <div className="flex items-center space-x-2">
                    <Flame className="w-4 h-4 text-sky-500" />
                    <span>{t.balanceRatioLabel}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-lg bg-sky-600 text-white font-extrabold text-[11px]">
                    {famousRatio}% {t.famousWord} + {100 - famousRatio}% {t.offbeatWord}
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="80"
                  step="10"
                  value={famousRatio}
                  onChange={(e) => setFamousRatio(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                  <span>{t.tranquilMix}</span>
                  <span>{t.balancedDefault}</span>
                  <span>{t.iconicMix}</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-in fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    {t.adultsLabel}
                  </label>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="w-10 h-10 rounded-xl bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 font-bold text-lg flex items-center justify-center hover:bg-slate-100"
                    >
                      -
                    </button>
                    <span className="text-xl font-bold flex-1 text-center">{adults}</span>
                    <button
                      type="button"
                      onClick={() => setAdults(adults + 1)}
                      className="w-10 h-10 rounded-xl bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 font-bold text-lg flex items-center justify-center hover:bg-slate-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    {t.childrenLabel}
                  </label>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => setChildren(Math.max(0, children - 1))}
                      className="w-10 h-10 rounded-xl bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 font-bold text-lg flex items-center justify-center hover:bg-slate-100"
                    >
                      -
                    </button>
                    <span className="text-xl font-bold flex-1 text-center">{children}</span>
                    <button
                      type="button"
                      onClick={() => setChildren(children + 1)}
                      className="w-10 h-10 rounded-xl bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 font-bold text-lg flex items-center justify-center hover:bg-slate-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    {t.seniorsLabel}
                  </label>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => setSeniors(Math.max(0, seniors - 1))}
                      className="w-10 h-10 rounded-xl bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 font-bold text-lg flex items-center justify-center hover:bg-slate-100"
                    >
                      -
                    </button>
                    <span className="text-xl font-bold flex-1 text-center">{seniors}</span>
                    <button
                      type="button"
                      onClick={() => setSeniors(seniors + 1)}
                      className="w-10 h-10 rounded-xl bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 font-bold text-lg flex items-center justify-center hover:bg-slate-100"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {children > 0 && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    {t.childrenAgesLabel}
                  </label>
                  <input
                    type="text"
                    value={childrenAges}
                    onChange={(e) => setChildrenAges(e.target.value)}
                    placeholder={t.childrenAgesPlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              )}

              <div className="p-4 rounded-2xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/50 dark:bg-sky-950/20 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-sky-200">
                      {t.mobilityTitle}
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300">
                      {t.mobilityDesc}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={mobilityNeeds}
                    onChange={(e) => setMobilityNeeds(e.target.checked)}
                    className="w-5 h-5 accent-sky-600 cursor-pointer"
                  />
                </div>

                {mobilityNeeds && (
                  <input
                    type="text"
                    value={mobilityDetails}
                    onChange={(e) => setMobilityDetails(e.target.value)}
                    placeholder={t.mobilityPlaceholder}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-sky-300 dark:border-sky-800 text-xs outline-none"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  {t.healthLabel}
                </label>
                <input
                  type="text"
                  value={healthIssuesText}
                  onChange={(e) => setHealthIssuesText(e.target.value)}
                  placeholder={t.healthPlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    {t.totalBudgetLabel}
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-slate-400 font-bold text-sm">
                      ₹
                    </span>
                    <input
                      type="number"
                      step="5000"
                      value={totalBudgetINR}
                      onChange={(e) => setTotalBudgetINR(Number(e.target.value))}
                      className="w-full pl-8 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold focus:ring-2 focus:ring-sky-500 outline-none"
                    />
                  </div>
                  <span className="text-[11px] text-slate-400 mt-1 block">
                    {t.approxWord} ₹
                    {Math.round(
                      totalBudgetINR / Math.max(1, adults + children + seniors)
                    ).toLocaleString('en-IN')}{' '}
                    {t.perTravelerShort}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    {t.stayStyleLabel}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { key: 'budget', label: t.budgetStyleLabel, desc: t.budgetDesc },
                      { key: 'mid-range', label: t.midStyleLabel, desc: t.midDesc },
                      { key: 'luxury', label: t.luxuryStyleLabel, desc: t.luxuryDesc },
                    ].map((style) => (
                      <button
                        key={style.key}
                        type="button"
                        onClick={() => setBudgetStyle(style.key as 'budget' | 'mid-range' | 'luxury')}
                        className={`p-3 rounded-2xl border text-left transition-all ${
                          budgetStyle === style.key
                            ? 'bg-sky-600 text-white border-sky-600 shadow-md'
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <div className="text-xs font-bold">{style.label}</div>
                        <div className="text-[10px] opacity-80">{style.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  {t.transportLabel}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { key: 'own_car', label: t.transOwnCar },
                    { key: 'rented_car', label: t.transRentedCar },
                    { key: 'train', label: t.transTrain },
                    { key: 'flight', label: t.transFlight },
                    { key: 'rented_bike', label: t.transRentedBike },
                    { key: 'bus', label: t.transBus },
                    { key: 'mixed', label: t.transMixed },
                  ].map((trans) => (
                    <button
                      key={trans.key}
                      type="button"
                      onClick={() =>
                        setTransportMode(
                          trans.key as
                            | 'own_car'
                            | 'rented_car'
                            | 'rented_bike'
                            | 'train'
                            | 'bus'
                            | 'flight'
                            | 'mixed'
                        )
                      }
                      className={`p-3 rounded-2xl border text-left text-xs font-medium transition-all ${
                        transportMode === trans.key
                          ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-500 text-sky-900 dark:text-sky-200 font-bold'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span className="truncate block">{trans.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  {t.foodLabel}
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: 'all', label: t.foodAll },
                    { key: 'veg', label: t.foodVeg },
                    { key: 'jain', label: t.foodJain },
                    { key: 'halal', label: t.foodHalal },
                    { key: 'vegan', label: t.foodVegan },
                  ].map((food) => (
                    <button
                      key={food.key}
                      type="button"
                      onClick={() =>
                        setFoodPreference(food.key as 'all' | 'veg' | 'jain' | 'halal' | 'vegan')
                      }
                      className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                        foodPreference === food.key
                          ? 'bg-teal-600 text-white border-teal-600 font-bold'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {food.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-in fade-in">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  {t.interestsLabel}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {interestOptions.map((opt) => {
                    const active = interests.includes(opt.key);
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => toggleInterest(opt.key)}
                        className={`p-3.5 rounded-2xl border text-left text-xs font-medium transition-all ${
                          active
                            ? 'bg-sky-500/15 border-sky-500 text-sky-950 dark:text-sky-200 font-bold shadow-sm'
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setCrowdPreference('avoid_crowds')}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    crowdPreference === 'avoid_crowds'
                      ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-500 text-sky-900 dark:text-sky-200 font-bold shadow-sm'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <div className="text-xs font-bold mb-1">{t.avoidCrowdsTitle}</div>
                  <p className="text-[11px] font-normal opacity-80">{t.avoidCrowdsDesc}</p>
                </button>

                <button
                  type="button"
                  onClick={() => setCrowdPreference('dont_mind')}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    crowdPreference === 'dont_mind'
                      ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-500 text-sky-900 dark:text-sky-200 font-bold shadow-sm'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <div className="text-xs font-bold mb-1">{t.dontMindTitle}</div>
                  <p className="text-[11px] font-normal opacity-80">{t.dontMindDesc}</p>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    {t.mustVisitLabel}
                  </label>
                  <input
                    type="text"
                    value={mustVisitText}
                    onChange={(e) => setMustVisitText(e.target.value)}
                    placeholder={t.mustVisitPlaceholder}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    {t.avoidPlacesLabel}
                  </label>
                  <input
                    type="text"
                    value={avoidPlacesText}
                    onChange={(e) => setAvoidPlacesText(e.target.value)}
                    placeholder={t.avoidPlacesPlaceholder}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation Buttons */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={() => setCurrentStep(currentStep - 1)}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-1.5 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{t.backBtn}</span>
            </button>
          ) : (
            <div />
          )}

          {currentStep < 4 ? (
            <button
              type="button"
              onClick={() => setCurrentStep(currentStep + 1)}
              className="px-6 py-2.5 rounded-xl bg-sky-600/90 hover:bg-sky-500/90 text-white text-xs font-semibold flex items-center space-x-1.5 shadow-sm transition-all"
            >
              <span>{t.nextStepBtn}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="px-7 py-3 rounded-2xl bg-sky-600/90 hover:bg-sky-500/90 text-white text-xs font-bold flex items-center space-x-2 shadow-md transition-all"
            >
              <Sparkles className="w-4 h-4 text-sky-200" />
              <span>{t.generateBtn}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
