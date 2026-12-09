import React, { useEffect, useState } from 'react';
import { Compass, MapPin } from 'lucide-react';
import { Language, TRANSLATIONS } from '../utils/translations';

export interface ActiveBackdropPlace {
  id: string;
  regionId?: string;
  title: string;
  subtitle: string;
  zone?: string;
  image: string;
  credit?: string;
}

interface AmbientPlaceBackdropProps {
  place: ActiveBackdropPlace;
  darkMode: boolean;
  lang: Language;
}

const ZONE_GRADIENTS: Record<string, string> = {
  North: 'from-indigo-950/75 via-slate-950/65 to-amber-950/55',
  South: 'from-teal-950/75 via-slate-950/65 to-emerald-950/55',
  West: 'from-orange-950/70 via-slate-950/65 to-sky-950/60',
  East: 'from-amber-950/70 via-slate-950/65 to-rose-950/55',
  Central: 'from-stone-950/75 via-slate-950/65 to-amber-950/55',
  'North-East': 'from-emerald-950/75 via-slate-950/65 to-cyan-950/55',
  Islands: 'from-cyan-950/70 via-slate-950/60 to-blue-950/65',
};

const ZONE_GLOW_ORBS: Record<string, { primary: string; secondary: string }> = {
  North: { primary: 'bg-amber-400/15', secondary: 'bg-indigo-500/15' },
  South: { primary: 'bg-emerald-400/15', secondary: 'bg-teal-400/15' },
  West: { primary: 'bg-orange-400/18', secondary: 'bg-sky-400/15' },
  East: { primary: 'bg-amber-300/15', secondary: 'bg-rose-400/12' },
  Central: { primary: 'bg-amber-500/15', secondary: 'bg-emerald-500/12' },
  'North-East': { primary: 'bg-teal-400/18', secondary: 'bg-emerald-400/15' },
  Islands: { primary: 'bg-cyan-400/20', secondary: 'bg-blue-400/15' },
};

export const AmbientPlaceBackdrop: React.FC<AmbientPlaceBackdropProps> = ({
  place,
  darkMode,
  lang,
}) => {
  const t = TRANSLATIONS[lang];
  const [activeLayer, setActiveLayer] = useState<'a' | 'b'>('a');
  const [layerA, setLayerA] = useState<string>(place.image);
  const [layerB, setLayerB] = useState<string>(place.image);

  useEffect(() => {
    if (!place.image) return;
    const currentVisible = activeLayer === 'a' ? layerA : layerB;
    if (place.image === currentVisible) return;

    let cancelled = false;
    const preloader = new Image();
    preloader.onload = () => {
      if (cancelled) return;
      if (activeLayer === 'a') {
        setLayerB(place.image);
        setActiveLayer('b');
      } else {
        setLayerA(place.image);
        setActiveLayer('a');
      }
    };
    preloader.onerror = () => {
      if (cancelled) return;
      if (activeLayer === 'a') {
        setLayerB(place.image);
        setActiveLayer('b');
      } else {
        setLayerA(place.image);
        setActiveLayer('a');
      }
    };
    preloader.src = place.image;

    return () => {
      cancelled = true;
    };
  }, [place.image, activeLayer, layerA, layerB]);

  const zoneGradient =
    (place.zone && ZONE_GRADIENTS[place.zone]) ||
    'from-slate-950/75 via-slate-950/65 to-sky-950/60';
  const orbs =
    (place.zone && ZONE_GLOW_ORBS[place.zone]) || {
      primary: 'bg-sky-400/15',
      secondary: 'bg-amber-400/12',
    };

  return (
    <>
      <div
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
        aria-hidden="true"
      >
        {/* Base warm canvas so there is never a harsh flash */}
        <div
          className={`absolute inset-0 transition-colors duration-700 ${
            darkMode ? 'bg-[#070b14]' : 'bg-[#ede5d8]'
          }`}
        />

        {/* Cross-fading Layer A */}
        <img
          src={layerA}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover animate-backdrop-drift transition-opacity duration-1000 ease-out ${
            activeLayer === 'a'
              ? darkMode
                ? 'opacity-55'
                : 'opacity-45'
              : 'opacity-0'
          }`}
        />

        {/* Cross-fading Layer B */}
        <img
          src={layerB}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover animate-backdrop-drift transition-opacity duration-1000 ease-out ${
            activeLayer === 'b'
              ? darkMode
                ? 'opacity-55'
                : 'opacity-45'
              : 'opacity-0'
          }`}
        />

        {/* Atmospheric Color Grading Overlay */}
        {darkMode ? (
          <div
            className={`absolute inset-0 bg-gradient-to-br ${zoneGradient} transition-all duration-1000`}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#f8f3eb]/78 via-[#f4ede2]/68 to-[#e8dfd1]/75 transition-all duration-1000" />
        )}

        {/* Depth vignette for crisp card contrast */}
        <div
          className={`absolute inset-0 ${
            darkMode
              ? 'bg-[radial-gradient(ellipse_at_top,transparent_15%,rgba(5,9,18,0.82)_85%)]'
              : 'bg-[radial-gradient(ellipse_at_top,rgba(255,250,242,0.15)_10%,rgba(237,228,214,0.75)_90%)]'
          }`}
        />

        {/* Subtle zone-tinted atmospheric light orbs */}
        <div
          className={`absolute -top-24 -right-24 w-[32rem] h-[32rem] rounded-full blur-3xl transition-colors duration-1000 ${orbs.primary}`}
        />
        <div
          className={`absolute -bottom-32 -left-24 w-[28rem] h-[28rem] rounded-full blur-3xl transition-colors duration-1000 ${orbs.secondary}`}
        />
      </div>

      {/* Live "Now Framing" Backdrop Pill (Bottom-Left) */}
      <div className="fixed bottom-4 left-4 z-30 hidden sm:flex items-center space-x-2.5 px-3.5 py-2 rounded-full bg-slate-950/75 dark:bg-slate-950/80 text-white backdrop-blur-xl border border-white/15 shadow-2xl pointer-events-none transition-all duration-500">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-65" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400" />
        </span>
        <div className="flex items-center space-x-2 text-[11px] leading-none">
          <span className="text-sky-300/90 font-semibold flex items-center space-x-1">
            <Compass className="w-3 h-3" />
            <span>{t.backdropLabel}</span>
          </span>
          <span className="text-white/30">•</span>
          <span className="font-bold text-white flex items-center space-x-1">
            <MapPin className="w-3 h-3 text-sky-300" />
            <span>{place.title}</span>
          </span>
          <span className="text-white/60 hidden md:inline">{place.subtitle}</span>
        </div>
      </div>
    </>
  );
};
