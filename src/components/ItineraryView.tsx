import React, { useEffect, useRef } from 'react';
import { GeneratedYatraPlan, YatraDestination } from '../types/yatra';
import { ActiveBackdropPlace } from './AmbientPlaceBackdrop';
import { ALL_INDIA_REGIONS } from '../data/indiaRegions';
import { Language, TRANSLATIONS } from '../utils/translations';
import { getCrowdLabel, getDataStatusLabel, getSlotLabel } from '../utils/localizedItinerary';
import {
  Sparkles,
  CloudSun,
  ShieldCheck,
  RefreshCw,
  ExternalLink,
  Utensils,
  Wind,
  Droplets,
  Navigation,
  Eye,
  Route,
} from 'lucide-react';

interface ItineraryViewProps {
  plan: GeneratedYatraPlan;
  onSwapWeatherSlot: (dayNumber: number, slotIndex: number) => void;
  onOpenPhotoModal?: (dest: YatraDestination) => void;
  onViewRouteOnMap?: () => void;
  onActivePlaceChange?: (place: ActiveBackdropPlace) => void;
  lang: Language;
}

export const ItineraryView: React.FC<ItineraryViewProps> = ({
  plan,
  onSwapWeatherSlot,
  onOpenPhotoModal,
  onViewRouteOnMap,
  onActivePlaceChange,
  lang,
}) => {
  const dayRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const t = TRANSLATIONS[lang];
  const primaryDay = plan.days[0];

  useEffect(() => {
    if (!onActivePlaceChange || plan.days.length === 0) return;

    const firstDest = plan.days[0]?.slots[0]?.destination;
    if (firstDest) {
      const reg = ALL_INDIA_REGIONS.find((r) => r.id === firstDest.stateId);
      onActivePlaceChange({
        id: firstDest.id,
        title: firstDest.name,
        subtitle: `${t.dayWord} 1 • ${firstDest.cityOrDistrict}`,
        zone: reg?.zone,
        image: firstDest.image,
        credit: firstDest.imageCredit,
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;
        const dayNum = Number(visible.target.getAttribute('data-day-number'));
        const matchedDay = plan.days.find((d) => d.dayNumber === dayNum);
        const dest = matchedDay?.slots[0]?.destination;
        if (dest) {
          const reg = ALL_INDIA_REGIONS.find((r) => r.id === dest.stateId);
          onActivePlaceChange({
            id: dest.id,
            title: dest.name,
            subtitle: `${t.dayWord} ${dayNum} • ${dest.cityOrDistrict}`,
            zone: reg?.zone,
            image: dest.image,
            credit: dest.imageCredit,
          });
        }
      },
      { rootMargin: '-20% 0px -30% 0px', threshold: [0.2, 0.5] }
    );

    plan.days.forEach((d) => {
      const el = dayRefs.current[d.dayNumber];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [plan, lang, t.dayWord, onActivePlaceChange]);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Trip Meta Overview Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-[#0c3f59]/90 via-slate-950/85 to-slate-950/90 backdrop-blur-2xl text-white shadow-xl border border-white/15 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-sky-500/12 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center space-x-2 text-sky-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>{t.smartSchedule}</span>
              <span className="text-white/40">•</span>
              <span>
                {t.fitScoreLabel}: {plan.fitScore}%
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight">
              {plan.title}
            </h2>
            <p className="text-sm text-sky-100/90 mt-1 max-w-2xl">{plan.routeSummary}</p>
            {primaryDay && (
              <div className="mt-3 inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs text-sky-100">
                <CloudSun className="w-4 h-4 text-sky-300 shrink-0" />
                <span className="font-semibold">
                  {primaryDay.stateName} • {t.weatherNowLabel}: {primaryDay.weather.tempCurrent}°C (
                  {primaryDay.weather.tempMin}°–{primaryDay.weather.tempMax}°C) · {primaryDay.weather.condition}
                </span>
                <span className="text-white/40">•</span>
                <span>
                  {t.rainLabel}: {primaryDay.weather.rainProb}%
                </span>
                <span className="text-white/40">•</span>
                <span>
                  {t.windShortLabel}: {primaryDay.weather.windKmh} {t.kmUnit}/{t.hrsUnit}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-center">
              <div className="text-[10px] uppercase font-bold text-sky-300">{t.totalDuration}</div>
              <div className="text-lg font-black">
                {plan.totalDays} {t.daysWord}
              </div>
            </div>

            <div className="px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-center">
              <div className="text-[10px] uppercase font-bold text-teal-300">
                {t.balanceMixLabel}
              </div>
              <div className="text-lg font-black">
                {plan.famousPercentage}% {t.famousWord} / {plan.offbeatPercentage}% {t.offbeatWord}
              </div>
            </div>

            <div className="px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-center">
              <div className="text-[10px] uppercase font-bold text-emerald-300">
                {t.estTotalCost}
              </div>
              <div className="text-lg font-black text-emerald-300">
                ₹{plan.budget.totalEstimatedINR.toLocaleString('en-IN')}
              </div>
            </div>

            {onViewRouteOnMap && (
              <button
                onClick={onViewRouteOnMap}
                className="px-4 py-2.5 rounded-2xl bg-sky-600/90 hover:bg-sky-500/90 text-white border border-sky-400/25 font-semibold text-xs flex items-center space-x-1.5 shadow-md transition-all"
              >
                <Route className="w-4 h-4 text-white" />
                <span>{t.viewFullCircuit}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Day by Day Cards */}
      <div className="space-y-8">
        {plan.days.map((day) => {
          const googleMapsDayRouteUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
            day.travelRoute.from
          )}&destination=${encodeURIComponent(day.travelRoute.to)}&travelmode=driving`;

          return (
            <div
              key={day.dayNumber}
              ref={(el) => {
                dayRefs.current[day.dayNumber] = el;
              }}
              data-day-number={day.dayNumber}
              className="yatra-glass-card rounded-3xl bg-stone-50/82 dark:bg-slate-900/68 backdrop-blur-2xl border border-stone-300/60 dark:border-white/12 shadow-xl overflow-hidden transition-all"
            >
              {/* Day Header & Live Weather Strip */}
              <div className="p-5 bg-stone-100/70 dark:bg-slate-950/45 border-b border-stone-300/50 dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2.5">
                    <span className="w-8 h-8 rounded-xl bg-sky-600/90 text-white font-extrabold flex items-center justify-center text-sm shadow-sm">
                      {day.dayNumber}
                    </span>
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                        {day.dayTitle}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        <span>{day.date}</span>
                        <span>•</span>
                        <span>
                          {t.routePrefix}: {day.travelRoute.from} ➔ {day.travelRoute.to} (
                          {day.travelRoute.distanceKm} {t.kmUnit}, ~
                          {day.travelRoute.estimatedDrivingHours} {t.hrsUnit})
                        </span>
                        <a
                          href={googleMapsDayRouteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sky-600 dark:text-sky-300 font-bold hover:underline inline-flex items-center space-x-1 ml-1"
                        >
                          <span>[{t.openDayRoute}]</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Weather Strip */}
                <div className="px-4 py-2 rounded-2xl bg-teal-50/80 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-900/60 flex flex-wrap items-center gap-4 text-xs">
                  <div className="flex items-center space-x-1.5 font-bold text-teal-950 dark:text-teal-200">
                    <CloudSun className="w-4 h-4 text-sky-500" />
                    <span>{day.weather.tempCurrent}°C</span>
                    <span className="text-[11px] font-normal text-slate-500">
                      ({day.weather.tempMin}° - {day.weather.tempMax}°C)
                    </span>
                  </div>

                  <div className="flex items-center space-x-1 text-slate-600 dark:text-slate-300">
                    <Droplets className="w-3.5 h-3.5 text-blue-500" />
                    <span>
                      {t.rainLabel}: {day.weather.rainProb}%
                    </span>
                  </div>

                  <div className="flex items-center space-x-1 text-slate-600 dark:text-slate-300">
                    <Wind className="w-3.5 h-3.5 text-teal-500" />
                    <span>
                      {day.weather.windKmh} {t.kmUnit}/{t.hrsUnit}
                    </span>
                  </div>

                  <div className="px-2 py-0.5 rounded-lg bg-teal-600 text-white font-bold text-[10px] tracking-wide">
                    {t.scoreLabel} {day.weather.suitabilityScore}/100
                  </div>

                  <div className="text-[10px] text-slate-400 italic">
                    [{getDataStatusLabel(day.weather.status, lang)} • {day.weather.source}]
                  </div>
                </div>
              </div>

              {/* Time Slots Timeline */}
              <div className="p-6 space-y-6">
                {day.slots.map((slot, sIdx) => {
                  const dest = slot.destination;
                  const isSwapped = slot.isWeatherSwapped;
                  const googleMapsNavUrl = `https://www.google.com/maps/dir/?api=1&destination=${dest.coordinates[0]},${dest.coordinates[1]}&travelmode=driving`;

                  return (
                    <div
                      key={sIdx}
                      className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                        isSwapped
                          ? 'bg-sky-50/70 dark:bg-sky-950/20 border-sky-300 dark:border-sky-800'
                          : 'bg-white/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row gap-5">
                        {/* Real Photo */}
                        <div
                          className="relative w-full md:w-56 h-40 rounded-2xl overflow-hidden shrink-0 shadow-sm cursor-pointer group"
                          onClick={() => onOpenPhotoModal && onOpenPhotoModal(dest)}
                          title={t.enlargePhoto}
                        >
                          <img
                            src={dest.image}
                            alt={dest.name}
                            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 group-hover:bg-black/20 transition-colors" />

                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="px-3 py-1.5 rounded-full bg-black/60 text-white text-xs font-bold flex items-center space-x-1 backdrop-blur-md">
                              <Eye className="w-3.5 h-3.5" />
                              <span>{t.enlargePhoto}</span>
                            </span>
                          </div>

                          <div className="absolute top-2 left-2">
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                                dest.isOffbeat
                                  ? 'bg-teal-600 text-white shadow-sm'
                                  : 'bg-sky-600 text-white shadow-sm'
                              }`}
                            >
                              {dest.isOffbeat ? t.hiddenGemLabel : t.famousHighlightLabel}
                            </span>
                          </div>

                          <div className="absolute bottom-1.5 left-2 right-2 text-[9px] text-white/90 truncate">
                            {dest.name}
                          </div>
                        </div>

                        {/* Destination Details */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                              <div className="flex items-center space-x-2">
                                <span className="text-xs font-black uppercase tracking-wider text-sky-600 dark:text-sky-300">
                                  {getSlotLabel(slot.timeSlot, lang)}
                                </span>
                                <span className="text-slate-300 dark:text-slate-700">•</span>
                                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                                  {dest.cityOrDistrict}, {dest.stateName}
                                </span>
                              </div>

                              <div className="flex items-center space-x-2">
                                <span
                                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold flex items-center space-x-1 ${
                                    slot.crowdStatus === 'low'
                                      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                                      : slot.crowdStatus === 'moderate'
                                        ? 'bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300'
                                        : 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300'
                                  }`}
                                >
                                  <span>
                                    {t.crowdPrefix}: {getCrowdLabel(slot.crowdStatus, lang)}
                                  </span>
                                </span>
                              </div>
                            </div>

                            <h4 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mb-1">
                              {dest.name}
                            </h4>

                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                              {slot.scheduledActivity}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-slate-200/80 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                            <div className="flex flex-wrap items-center gap-3 text-slate-500 dark:text-slate-400">
                              <span>
                                {t.bestPrefix}: {dest.bestTimeOfDay}
                              </span>
                              <span>
                                {t.entryPrefix}: ₹{dest.entryFeeINR}
                              </span>
                              <span>
                                {t.hoursPrefix}: {dest.openingHours}
                              </span>
                              {dest.permitRequired && (
                                <span className="text-sky-600 dark:text-sky-300 font-bold">
                                  {t.permitLabel}: {dest.permitRequired}
                                </span>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <a
                                href={googleMapsNavUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold text-xs flex items-center space-x-1.5 transition-colors shadow-sm"
                              >
                                <Navigation className="w-3.5 h-3.5 text-sky-400" />
                                <span>{t.googleMapsBtn}</span>
                                <ExternalLink className="w-3 h-3 text-slate-400" />
                              </a>

                              {dest.badWeatherAlternative && (
                                <button
                                  type="button"
                                  onClick={() => onSwapWeatherSlot(day.dayNumber, sIdx)}
                                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                                    isSwapped
                                      ? 'bg-sky-600 text-white shadow-sm'
                                      : 'bg-sky-100 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200 hover:bg-sky-200'
                                  }`}
                                >
                                  <RefreshCw className="w-3.5 h-3.5" />
                                  <span>{isSwapped ? t.revertOutdoor : t.badWeatherSwap}</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Meals Breaks Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-teal-50/50 dark:bg-teal-950/20 border border-teal-200/60 dark:border-teal-900/40 flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl bg-teal-100 dark:bg-teal-900 flex items-center justify-center text-teal-700 dark:text-teal-300 shrink-0">
                      <Utensils className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-extrabold text-slate-900 dark:text-slate-100">
                        {t.lunchStop}: {day.lunchBreak.restaurant.name}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {day.lunchBreak.restaurant.specialty} • ~₹
                        {day.lunchBreak.restaurant.costPerPersonINR}/{t.perPersonShort}
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-cyan-50/50 dark:bg-cyan-950/20 border border-cyan-200/60 dark:border-cyan-900/40 flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl bg-cyan-100 dark:bg-cyan-900 flex items-center justify-center text-cyan-700 dark:text-cyan-300 shrink-0">
                      <Utensils className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-extrabold text-slate-900 dark:text-slate-100">
                        {t.dinnerStop}: {day.dinnerBreak.restaurant.name}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {day.dinnerBreak.restaurant.specialty} • ~₹
                        {day.dinnerBreak.restaurant.costPerPersonINR}/{t.perPersonShort}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contingency Plans Plan B & Plan C */}
                <div className="p-4 rounded-2xl bg-slate-100/70 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                  <div className="font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                    <ShieldCheck className="w-4 h-4 text-teal-500" />
                    <span>
                      {t.dayWord} {day.dayNumber} — {t.safetyBackupsTitle}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-slate-600 dark:text-slate-400">
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200">{t.planBLabel}: </strong>
                      {day.planB_WeatherDisruption}
                    </div>
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200">{t.planCLabel}: </strong>
                      {day.planC_BreakdownOrClosure}
                    </div>
                    <div className="pt-1 flex flex-wrap gap-4 text-[11px] text-slate-500">
                      <span>
                        {t.hospitalLabel}: {day.medicalEmergency.hospitalName} (
                        {day.medicalEmergency.emergencyPhone})
                      </span>
                      <span>
                        {t.networkLabel}: {day.networkConnectivity.mobileNetwork}
                      </span>
                      <span>
                        {t.fuelLabel}: ~{day.networkConnectivity.fuelPumpDistanceKm} {t.kmUnit}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
