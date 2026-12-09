import React, { useState, useEffect, useMemo } from 'react';
import { 
  TripWizardPreferences, 
  GeneratedYatraPlan,
  YatraDestination
} from './types/yatra';
import { generateYatraItinerary, swapTimeSlotActivity } from './utils/itineraryEngine';
import { Language, TRANSLATIONS } from './utils/translations';
import { getLocalizedRegion } from './utils/localizedRegions';
import { getLocalizedDestination, localizePlan } from './utils/localizedItinerary';
import { fetchRegionWeather, translateWmoCode } from './utils/weatherService';
import { Navbar } from './components/Navbar';
import { YatraHero } from './components/YatraHero';
import { TripWizardModal, WizardInitialOptions } from './components/TripWizardModal';
import { ItineraryView } from './components/ItineraryView';
import { RouteMapHub } from './components/RouteMapHub';
import { BudgetEstimator } from './components/BudgetEstimator';
import { ChecklistsView } from './components/ChecklistsView';
import { EmergencyModeModal } from './components/EmergencyModeModal';
import { PhotoModal } from './components/PhotoModal';
import { AmbientPlaceBackdrop, ActiveBackdropPlace } from './components/AmbientPlaceBackdrop';
import { YatraLogo } from './components/YatraLogo';
import { getDestinationsForStates } from './utils/destinationResolver';
import { ALL_INDIA_REGIONS } from './data/indiaRegions';
import { 
  Sparkles, 
  Share2, 
  CheckCircle2, 
  Compass, 
  Printer, 
  Route
} from 'lucide-react';

export function App() {
  // Navigation & Theme (default to atmospheric dark glass so there is no harsh white background)
  const [activeTab, setActiveTab] = useState<'explore' | 'itinerary' | 'routes' | 'budget' | 'checklists'>('explore');
  const [lang, setLang] = useState<Language>('en');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [activeBackdrop, setActiveBackdrop] = useState<ActiveBackdropPlace>(() => ({
    id: ALL_INDIA_REGIONS[0].id,
    title: ALL_INDIA_REGIONS[0].name,
    subtitle: `${ALL_INDIA_REGIONS[0].capital} • ${ALL_INDIA_REGIONS[0].zone} India`,
    zone: ALL_INDIA_REGIONS[0].zone,
    image: ALL_INDIA_REGIONS[0].image,
    credit: ALL_INDIA_REGIONS[0].imageCredit,
  }));

  // Modals
  const [wizardOpen, setWizardOpen] = useState<boolean>(false);
  const [wizardInitialState, setWizardInitialState] = useState<string | undefined>(undefined);
  const [wizardInitialOptions, setWizardInitialOptions] = useState<WizardInitialOptions | undefined>(undefined);
  const [emergencyOpen, setEmergencyOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Photo Lightbox Modal
  const [photoModalData, setPhotoModalData] = useState<{
    isOpen: boolean;
    photoUrl: string;
    title: string;
    location: string;
    credit: string;
    coordinates?: [number, number];
  }>({
    isOpen: false,
    photoUrl: '',
    title: '',
    location: '',
    credit: '',
  });

  // Current Yatra Plan (Pre-initialized with an exemplary 4-day Karnataka journey)
  const [currentPlan, setCurrentPlan] = useState<GeneratedYatraPlan>(() => {
    return generateYatraItinerary({
      startCity: 'Bengaluru',
      destinationStateIds: ['karnataka'],
      startDate: new Date().toISOString().split('T')[0],
      daysCount: 4,
      group: {
        adults: 2,
        children: 0,
        seniors: 0,
        mobilityNeeds: false
      },
      totalBudgetINR: 45000,
      budgetStyle: 'mid-range',
      transportMode: 'own_car',
      interests: ['heritage', 'nature', 'food'],
      crowdPreference: 'avoid_crowds',
      famousRatio: 60,
      mustVisitText: 'Hampi Stone Chariot',
      avoidPlacesText: '',
      foodPreference: 'all',
      healthIssuesText: '',
      comfortRemote: 'moderate'
    });
  });

  // Apply dark mode class to root HTML
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const hydratePlanWithLiveWeather = async (planToHydrate: GeneratedYatraPlan) => {
    const primaryStateId = planToHydrate.days[0]?.slots[0]?.destination.stateId;
    const region = ALL_INDIA_REGIONS.find(r => r.id === primaryStateId);
    if (!region) return;

    const live = await fetchRegionWeather(region);
    if (!live.daily || live.daily.length === 0) return;

    setCurrentPlan(prev => {
      if (prev.id !== planToHydrate.id) return prev;
      return {
        ...prev,
        days: prev.days.map((day, idx) => {
          const forecast = live.daily![idx % live.daily!.length];
          const cond = translateWmoCode(forecast.weatherCode, 'en');
          const suitability = Math.max(45, Math.min(98, 96 - Math.round(forecast.rainProb * 0.45)));
          return {
            ...day,
            weather: {
              ...day.weather,
              tempMin: forecast.tempMin,
              tempMax: forecast.tempMax,
              tempCurrent: idx === 0 ? live.tempCurrent : Math.round((forecast.tempMin + forecast.tempMax) / 2),
              condition: cond,
              rainProb: forecast.rainProb,
              windKmh: forecast.windMax,
              suitabilityScore: suitability,
              status: 'Live',
              source: 'Open-Meteo Live Forecast',
            },
          };
        }),
      };
    });
  };

  const initialPlanId = currentPlan.id;
  const initialStateId = currentPlan.days[0]?.slots[0]?.destination.stateId;

  useEffect(() => {
    const region = ALL_INDIA_REGIONS.find(r => r.id === initialStateId);
    if (!region) return;
    let cancelled = false;

    fetchRegionWeather(region).then(live => {
      if (cancelled || !live.daily || live.daily.length === 0) return;
      setCurrentPlan(prev => {
        if (prev.id !== initialPlanId) return prev;
        return {
          ...prev,
          days: prev.days.map((day, idx) => {
            const forecast = live.daily![idx % live.daily!.length];
            const cond = translateWmoCode(forecast.weatherCode, 'en');
            const suitability = Math.max(45, Math.min(98, 96 - Math.round(forecast.rainProb * 0.45)));
            return {
              ...day,
              weather: {
                ...day.weather,
                tempMin: forecast.tempMin,
                tempMax: forecast.tempMax,
                tempCurrent: idx === 0 ? live.tempCurrent : Math.round((forecast.tempMin + forecast.tempMax) / 2),
                condition: cond,
                rainProb: forecast.rainProb,
                windKmh: forecast.windMax,
                suitabilityScore: suitability,
                status: 'Live',
                source: 'Open-Meteo Live Forecast',
              },
            };
          }),
        };
      });
    });

    return () => {
      cancelled = true;
    };
  }, [initialPlanId, initialStateId]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleOpenWizardWithState = (stateOrOptions?: string | WizardInitialOptions) => {
    if (typeof stateOrOptions === 'string' || stateOrOptions === undefined) {
      setWizardInitialState(stateOrOptions);
      setWizardInitialOptions(stateOrOptions ? { stateId: stateOrOptions } : undefined);
    } else {
      setWizardInitialState(stateOrOptions.stateId);
      setWizardInitialOptions(stateOrOptions);
    }
    setWizardOpen(true);
  };

  const handleGeneratePlan = (prefs: TripWizardPreferences) => {
    const newPlan = generateYatraItinerary(prefs);
    setCurrentPlan(newPlan);
    hydratePlanWithLiveWeather(newPlan);
    const localizedGenerated = localizePlan(newPlan, lang);
    const firstDest = localizedGenerated.days[0]?.slots[0]?.destination;
    if (firstDest) {
      const region = ALL_INDIA_REGIONS.find(r => r.id === firstDest.stateId);
      setActiveBackdrop({
        id: firstDest.id,
        regionId: region?.id,
        title: firstDest.name,
        subtitle: `${firstDest.cityOrDistrict}, ${firstDest.stateName}`,
        zone: region?.zone,
        image: firstDest.image,
        credit: firstDest.imageCredit,
      });
    }
    setActiveTab('itinerary');
    showToast(`✓ ${TRANSLATIONS[lang].toastCraftedPrefix} ${localizedGenerated.title}`);
  };

  const handleSwapWeatherSlot = (dayNumber: number, slotIndex: number) => {
    const updated = swapTimeSlotActivity(currentPlan, dayNumber, slotIndex);
    setCurrentPlan(updated);
    showToast(`✓ ${TRANSLATIONS[lang].toastSwappedPrefix} ${dayNumber}`);
  };

  const handleOpenPhoto = (dest: YatraDestination) => {
    const locDest = getLocalizedDestination(dest, lang);
    setPhotoModalData({
      isOpen: true,
      photoUrl: locDest.image,
      title: locDest.name,
      location: `${locDest.cityOrDistrict}, ${locDest.stateName}`,
      credit: locDest.imageCredit,
      coordinates: locDest.coordinates,
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast(`✓ ${TRANSLATIONS[lang].toastShared}`);
    }
  };

  const t = TRANSLATIONS[lang];
  const localizedPlan = useMemo(() => localizePlan(currentPlan, lang), [currentPlan, lang]);
  const resolvedBackdrop = useMemo(() => {
    if (!activeBackdrop.regionId) return activeBackdrop;
    const region = ALL_INDIA_REGIONS.find(r => r.id === activeBackdrop.regionId);
    if (!region) return activeBackdrop;
    const loc = getLocalizedRegion(region, lang);
    return {
      ...activeBackdrop,
      title: loc.name,
      subtitle: `${loc.capital} • ${loc.zoneLabel}`,
      credit: t.tagline,
    };
  }, [activeBackdrop, lang, t.tagline]);

  return (
    <div className={`relative min-h-screen ${darkMode ? 'dark text-slate-100' : 'text-stone-900'} transition-colors duration-300`}>
      <AmbientPlaceBackdrop place={resolvedBackdrop} darkMode={darkMode} lang={lang} />
      <div className="relative z-10 flex flex-col min-h-screen">
      
      {/* Navbar Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenWizard={() => handleOpenWizardWithState()}
        onOpenEmergencyMode={() => setEmergencyOpen(true)}
        lang={lang}
        onChangeLang={setLang}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        hasPlan={!!currentPlan}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 px-4 py-3 rounded-2xl bg-[#007fad] text-white font-bold text-xs shadow-2xl flex items-center space-x-2 animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="w-4 h-4 text-sky-200" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container */}
      <main className="w-full flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TAB 1: EXPLORE 36 STATES */}
        {activeTab === 'explore' && (
          <div className="space-y-10">
            <YatraHero
              onSelectState={(state) => handleOpenWizardWithState(state.id)}
              onOpenTripWizard={(stateOrOptions) => handleOpenWizardWithState(stateOrOptions)}
              onQuickGenerate={handleGeneratePlan}
              onActivePlaceChange={setActiveBackdrop}
              lang={lang}
            />
          </div>
        )}

        {/* TAB 2: SMART ITINERARY */}
        {activeTab === 'itinerary' && (
          <div className="space-y-6">
            
            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-stone-50/80 dark:bg-slate-900/70 backdrop-blur-xl border border-stone-300/60 dark:border-white/15 shadow-lg">
              <div className="flex items-center space-x-2 text-xs font-bold text-stone-700 dark:text-slate-200">
                <Compass className="w-4 h-4 text-sky-400" />
                <span>{t.activeJourney}: {localizedPlan.title}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setActiveTab('routes')}
                  className="px-3.5 py-1.5 rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-800 dark:text-sky-200 text-xs font-bold flex items-center space-x-1.5 hover:bg-sky-500/25 transition-colors"
                >
                  <Route className="w-3.5 h-3.5 text-sky-400" />
                  <span>{t.showRoutesMap}</span>
                </button>

                <button
                  onClick={handlePrint}
                  className="px-3.5 py-1.5 rounded-xl border border-stone-300/70 dark:border-white/15 bg-white/70 dark:bg-white/5 text-stone-700 dark:text-slate-200 hover:text-stone-950 dark:hover:text-white text-xs font-bold flex items-center space-x-1.5 hover:bg-white dark:hover:bg-white/10 transition-colors"
                  title="Print or Save PDF"
                >
                  <Printer className="w-3.5 h-3.5 text-stone-500 dark:text-slate-300 shrink-0" />
                  <span>{t?.exportTrip || 'Export / Print PDF'}</span>
                </button>

                <button
                  onClick={handleShare}
                  className="px-3.5 py-1.5 rounded-xl border border-stone-300/70 dark:border-white/15 bg-white/70 dark:bg-white/5 text-stone-700 dark:text-slate-200 hover:text-stone-950 dark:hover:text-white text-xs font-bold flex items-center space-x-1.5 hover:bg-white dark:hover:bg-white/10 transition-colors"
                  title="Share Trip Link"
                >
                  <Share2 className="w-3.5 h-3.5 text-stone-500 dark:text-slate-300 shrink-0" />
                  <span>{t?.shareTrip || 'Share Yatra Plan'}</span>
                </button>

                <button
                  onClick={() => handleOpenWizardWithState()}
                  className="px-4 py-1.5 rounded-xl bg-sky-600/90 hover:bg-sky-500/90 text-white border border-sky-400/30 text-xs font-semibold flex items-center space-x-1.5 transition-colors shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5 text-sky-200" />
                  <span>{t.modifyPlan}</span>
                </button>
              </div>
            </div>

            <ItineraryView
              plan={localizedPlan}
              onSwapWeatherSlot={handleSwapWeatherSlot}
              onOpenPhotoModal={handleOpenPhoto}
              onViewRouteOnMap={() => setActiveTab('routes')}
              onActivePlaceChange={setActiveBackdrop}
              lang={lang}
            />
          </div>
        )}

        {/* TAB 3: ROUTES & GOOGLE MAPS HUB */}
        {activeTab === 'routes' && (
          <div className="space-y-6">
            <RouteMapHub
              plan={localizedPlan}
              allDestinations={getDestinationsForStates(
                Array.from(new Set(currentPlan.days.map(d => d.slots[0].destination.stateId)))
              ).map(d => getLocalizedDestination(d, lang))}
              onOpenPhotoModal={handleOpenPhoto}
              lang={lang}
            />
          </div>
        )}

        {/* TAB 4: BUDGET & EXPENSE ESTIMATOR */}
        {activeTab === 'budget' && (
          <div className="space-y-6">
            <BudgetEstimator plan={localizedPlan} lang={lang} />
          </div>
        )}

        {/* TAB 5: PERMITS & PACKING CHECKLISTS */}
        {activeTab === 'checklists' && (
          <div className="space-y-6">
            <ChecklistsView plan={localizedPlan} lang={lang} />
          </div>
        )}

      </main>

      {/* Trip Wizard Modal */}
      <TripWizardModal
        isOpen={wizardOpen}
        onClose={() => setWizardOpen(false)}
        onGeneratePlan={handleGeneratePlan}
        initialStateId={wizardInitialState}
        initialOptions={wizardInitialOptions}
        lang={lang}
      />

      {/* Emergency Mode Modal */}
      <EmergencyModeModal
        isOpen={emergencyOpen}
        onClose={() => setEmergencyOpen(false)}
        plan={localizedPlan}
        lang={lang}
      />

      {/* Authentic Photo Viewer Lightbox Modal */}
      <PhotoModal
        isOpen={photoModalData.isOpen}
        onClose={() => setPhotoModalData(prev => ({ ...prev, isOpen: false }))}
        photoUrl={photoModalData.photoUrl}
        title={photoModalData.title}
        location={photoModalData.location}
        credit={photoModalData.credit}
        coordinates={photoModalData.coordinates}
        lang={lang}
      />

      {/* Glass Footer */}
      <footer className="mt-auto border-t border-stone-300/50 dark:border-white/10 bg-stone-50/75 dark:bg-slate-950/70 backdrop-blur-2xl py-10 text-xs text-stone-600 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-stone-300/40 dark:border-white/10">
            <div className="flex items-center space-x-3">
              <YatraLogo size="sm" />
              <span className="text-stone-300 dark:text-slate-700">|</span>
              <span className="font-semibold text-stone-700 dark:text-slate-300">
                {t.tagline}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-semibold">
              <a href="#explore" onClick={(e) => { e.preventDefault(); setActiveTab('explore'); }} className="hover:text-sky-400 transition-colors">{t.navExplore}</a>
              <a href="#itinerary" onClick={(e) => { e.preventDefault(); setActiveTab('itinerary'); }} className="hover:text-sky-400 transition-colors">{t.navItinerary}</a>
              <a href="#routes" onClick={(e) => { e.preventDefault(); setActiveTab('routes'); }} className="hover:text-sky-400 transition-colors">{t.navRoutes}</a>
              <a href="#budget" onClick={(e) => { e.preventDefault(); setActiveTab('budget'); }} className="hover:text-sky-400 transition-colors">{t.navBudget}</a>
              <a href="#checklists" onClick={(e) => { e.preventDefault(); setActiveTab('checklists'); }} className="hover:text-sky-400 transition-colors">{t.navChecklists}</a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[11px]">
            <div>
              {t.footerCopyright}
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <span>{t.footerCoverage}</span>
              <span>•</span>
              <span>{t.footerWeatherCrowd}</span>
              <span>•</span>
              <span className="text-sky-600 dark:text-sky-300 font-semibold">{t.footerAtlasTag}</span>
            </div>
          </div>

        </div>
      </footer>
      </div>
    </div>
  );
}
export default App;
