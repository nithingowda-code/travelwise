import React from 'react';
import { GeneratedYatraPlan } from '../types/yatra';
import { Language, TRANSLATIONS } from '../utils/translations';
import {
  X,
  ShieldAlert,
  Hospital,
  Fuel,
  WifiOff,
  CreditCard,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

interface EmergencyModeModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: GeneratedYatraPlan | null;
  lang: Language;
}

export const EmergencyModeModal: React.FC<EmergencyModeModalProps> = ({
  isOpen,
  onClose,
  plan,
  lang,
}) => {
  if (!isOpen) return null;

  const t = TRANSLATIONS[lang];
  const currentDay = plan?.days[0];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-rose-500/50 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200">
        {/* Urgent Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-rose-700 via-rose-600 to-slate-800 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
              <ShieldAlert className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-extrabold tracking-tight">{t.emergencyTitle}</h2>
                <span className="text-[10px] bg-white text-rose-700 px-2 py-0.5 rounded-full font-black uppercase">
                  {t.offlineReadyBadge}
                </span>
              </div>
              <p className="text-xs text-rose-100">{t.emergencySubtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-slate-800 dark:text-slate-100">
          {/* Quick SOS Dialers */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              {t.hotlinesHeading}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <a
                href="tel:112"
                className="p-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-center shadow-md flex flex-col items-center justify-center space-y-1 transition-transform hover:scale-105"
              >
                <span className="text-2xl">112</span>
                <span className="text-[10px] uppercase tracking-wider">{t.nationalSos}</span>
              </a>

              <a
                href="tel:108"
                className="p-3.5 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-center shadow-md flex flex-col items-center justify-center space-y-1 transition-transform hover:scale-105"
              >
                <span className="text-2xl">108</span>
                <span className="text-[10px] uppercase tracking-wider">{t.freeAmbulance}</span>
              </a>

              <a
                href="tel:1033"
                className="p-3.5 rounded-2xl bg-sky-700 hover:bg-sky-600 text-white font-extrabold text-center shadow-md flex flex-col items-center justify-center space-y-1 transition-transform hover:scale-105"
              >
                <span className="text-2xl">1033</span>
                <span className="text-[10px] uppercase tracking-wider">{t.highwaySos}</span>
              </a>

              <a
                href="tel:1363"
                className="p-3.5 rounded-2xl bg-teal-700 hover:bg-teal-600 text-white font-extrabold text-center shadow-md flex flex-col items-center justify-center space-y-1 transition-transform hover:scale-105"
              >
                <span className="text-2xl">1363</span>
                <span className="text-[10px] uppercase tracking-wider">{t.touristHelpline}</span>
              </a>
            </div>
          </div>

          {currentDay && (
            <div className="p-5 rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-950/20 space-y-3">
              <div className="flex items-center space-x-2 text-rose-900 dark:text-rose-300 font-bold text-sm">
                <Hospital className="w-5 h-5 text-rose-600" />
                <span>
                  {t.medicalSupport} ({currentDay.stateName})
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-rose-100 dark:border-rose-900/40">
                  <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">
                    {t.nearestHospital}
                  </div>
                  <div className="font-extrabold text-slate-900 dark:text-slate-100">
                    {currentDay.medicalEmergency.hospitalName}
                  </div>
                  <div className="text-slate-500 mt-1">
                    {t.distanceLabel}: ~{currentDay.medicalEmergency.distanceKm} {t.kmUnit}
                  </div>
                  <div className="mt-2 text-rose-600 dark:text-rose-400 font-bold">
                    {t.directPhone}: {currentDay.medicalEmergency.emergencyPhone}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-rose-100 dark:border-rose-900/40">
                  <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">
                    {t.nearestPharmacy}
                  </div>
                  <div className="font-extrabold text-slate-900 dark:text-slate-100">
                    {currentDay.medicalEmergency.pharmacyName}
                  </div>
                  <div className="text-slate-500 mt-1">{t.pharmacyStock}</div>
                  <div className="mt-2 text-emerald-600 dark:text-emerald-400 font-bold">
                    {t.open24Hours}
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentDay && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                {t.vitalCheckHeading}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center space-x-2 text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    <WifiOff className="w-4 h-4 text-sky-500" />
                    <span>{t.mobileSignal}</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {currentDay.networkConnectivity.mobileNetwork}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center space-x-2 text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    <Fuel className="w-4 h-4 text-sky-500" />
                    <span>{t.nextFuelPump}</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    ~{currentDay.networkConnectivity.fuelPumpDistanceKm} {t.kmUnit} {t.fromSightseeing}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center space-x-2 text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    <CreditCard className="w-4 h-4 text-emerald-500" />
                    <span>{t.cashAtmStatus}</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {currentDay.networkConnectivity.atmAvailability}
                  </div>
                </div>
              </div>
            </div>
          )}

          {plan && (
            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <span>{t.offlineChecklistHeading}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                {plan.offlineChecklist.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="text-teal-600 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900/60 text-xs text-slate-900 dark:text-sky-200 space-y-1">
            <div className="font-bold flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-sky-500" />
              <span>{t.altitudeTitle}</span>
            </div>
            <p className="text-[11px] opacity-90 leading-relaxed">{t.altitudeDesc}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs hover:opacity-90 transition-opacity"
          >
            {t.closeEmergency}
          </button>
        </div>
      </div>
    </div>
  );
};
