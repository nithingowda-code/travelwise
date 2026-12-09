import { useEffect, useState } from 'react';
import { IndiaRegion } from '../data/indiaRegions';
import { YATRA_DESTINATIONS } from '../data/yatraDestinations';
import { Language } from './translations';

export interface LiveWeatherSummary {
  tempCurrent: number;
  tempMin: number;
  tempMax: number;
  rainProb: number;
  windKmh: number;
  weatherCode: number;
  isLive: boolean;
  daily?: {
    date: string;
    weatherCode: number;
    tempMin: number;
    tempMax: number;
    rainProb: number;
    windMax: number;
  }[];
}

interface CacheEntry {
  data: LiveWeatherSummary;
  fetchedAt: number;
}

const WEATHER_CLIENT_CACHE = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 15 * 60 * 1000;

const MOUNTAIN_STATE_IDS = new Set([
  'himachal-pradesh',
  'uttarakhand',
  'ladakh',
  'jammu-kashmir',
  'sikkim',
  'arunachal-pradesh',
]);

export function translateWmoCode(code: number, lang: Language): string {
  const dict: Record<string, Record<Language, string>> = {
    clear: {
      en: 'Clear Sky',
      hi: 'साफ आसमान',
      kn: 'ಸ್ಪಷ್ಟ ಆಕಾಶ',
      ta: 'தெளிவான வானம்',
      te: 'నిర్మల ఆకాశం',
    },
    partlyCloudy: {
      en: 'Partly Cloudy',
      hi: 'हल्के बादल',
      kn: 'ಭಾಗಶಃ ಮೋಡ',
      ta: 'பகுதி மேகமூட்டம்',
      te: 'పాక్షికంగా మేఘావృతం',
    },
    fog: {
      en: 'Misty / Foggy',
      hi: 'कोहरा / धुंध',
      kn: 'ಮಂಜು / ಮಬ್ಬು',
      ta: 'பனிமூட்டம்',
      te: 'పొగమంచు',
    },
    rain: {
      en: 'Light Showers',
      hi: 'हल्की बारिश',
      kn: 'ಸಣ್ಣ ಮಳೆ',
      ta: 'லேசான மழை',
      te: 'తేలికపాటి జల్లులు',
    },
    heavyRain: {
      en: 'Rainy',
      hi: 'बारिश',
      kn: 'ಮಳೆ',
      ta: 'மழை',
      te: 'వర్షం',
    },
    snow: {
      en: 'Snowfall',
      hi: 'बर्फबारी',
      kn: 'ಹಿಮಪಾತ',
      ta: 'பனிப்பொழிவு',
      te: 'మంచు కురుస్తోంది',
    },
    storm: {
      en: 'Thunderstorm',
      hi: 'आंधी-तूफान',
      kn: 'ಗುಡುಗು ಸಹಿತ ಮಳೆ',
      ta: 'இடியுடன் மழை',
      te: 'ఉరుములతో వర్షం',
    },
  };

  if (code === 0) return dict.clear[lang];
  if (code >= 1 && code <= 3) return dict.partlyCloudy[lang];
  if (code === 45 || code === 48) return dict.fog[lang];
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return dict.snow[lang];
  if (code >= 95) return dict.storm[lang];
  if ((code >= 63 && code <= 67) || code === 81 || code === 82) return dict.heavyRain[lang];
  if (code >= 51 && code <= 82) return dict.rain[lang];
  return dict.partlyCloudy[lang];
}

export function getBaselineRegionWeather(region: IndiaRegion): LiveWeatherSummary {
  const curated = YATRA_DESTINATIONS.find((d) => d.stateId === region.id);
  if (curated) {
    return {
      tempCurrent: curated.weather.tempCurrent,
      tempMin: curated.weather.tempMin,
      tempMax: curated.weather.tempMax,
      rainProb: curated.weather.rainProb,
      windKmh: curated.weather.windKmh,
      weatherCode: curated.weather.rainProb > 35 ? 61 : curated.weather.rainProb > 15 ? 2 : 0,
      isLive: false,
    };
  }

  const isMountain = MOUNTAIN_STATE_IDS.has(region.id);
  const hash = region.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const baseTemp = isMountain ? 12 + (hash % 8) : 25 + (hash % 7);

  return {
    tempCurrent: baseTemp,
    tempMin: baseTemp - 5,
    tempMax: baseTemp + 4,
    rainProb: region.zone === 'North-East' || region.zone === 'Islands' ? 25 : 10,
    windKmh: 9 + (hash % 8),
    weatherCode: region.zone === 'North-East' ? 2 : 0,
    isLive: false,
  };
}

function parseOpenMeteoPayload(payload: any): LiveWeatherSummary | null {
  const daily = payload?.daily;
  if (!daily || !Array.isArray(daily.time) || daily.time.length === 0) {
    return null;
  }

  const hourly = payload?.hourly;
  const nowHourIdx = Math.min(new Date().getHours(), (hourly?.temperature_2m?.length || 1) - 1);

  const tempMax0 = Math.round(daily.temperature_2m_max?.[0] ?? 26);
  const tempMin0 = Math.round(daily.temperature_2m_min?.[0] ?? 18);
  const tempCur = Math.round(
    hourly?.temperature_2m?.[nowHourIdx] ?? (tempMax0 + tempMin0) / 2
  );
  const rain0 = Math.round(daily.precipitation_probability_max?.[0] ?? 10);
  const wind0 = Math.round(daily.windspeed_10m_max?.[0] ?? 11);
  const code0 = Number(daily.weathercode?.[0] ?? 1);

  const dailyList = daily.time.map((date: string, i: number) => ({
    date,
    weatherCode: Number(daily.weathercode?.[i] ?? code0),
    tempMin: Math.round(daily.temperature_2m_min?.[i] ?? tempMin0),
    tempMax: Math.round(daily.temperature_2m_max?.[i] ?? tempMax0),
    rainProb: Math.round(daily.precipitation_probability_max?.[i] ?? rain0),
    windMax: Math.round(daily.windspeed_10m_max?.[i] ?? wind0),
  }));

  return {
    tempCurrent: tempCur,
    tempMin: tempMin0,
    tempMax: tempMax0,
    rainProb: rain0,
    windKmh: wind0,
    weatherCode: code0,
    isLive: true,
    daily: dailyList,
  };
}

export async function fetchRegionWeather(region: IndiaRegion): Promise<LiveWeatherSummary> {
  const [lat, lng] = region.center;
  const key = `${lat.toFixed(2)}_${lng.toFixed(2)}`;
  const cached = WEATHER_CLIENT_CACHE.get(key);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.data;
  }

  try {
    const res = await fetch(`/api/weather?lat=${lat}&lng=${lng}`);
    if (res.ok) {
      const json = await res.json();
      const parsed = parseOpenMeteoPayload(json?.data);
      if (parsed) {
        WEATHER_CLIENT_CACHE.set(key, { data: parsed, fetchedAt: Date.now() });
        return parsed;
      }
    }
  } catch {
    // Try direct Open-Meteo browser fetch below
  }

  try {
    const directUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&forecast_days=16&timezone=auto` +
      `&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max,windspeed_10m_max` +
      `&hourly=temperature_2m`;
    const directRes = await fetch(directUrl);
    if (directRes.ok) {
      const directJson = await directRes.json();
      const parsed = parseOpenMeteoPayload(directJson);
      if (parsed) {
        WEATHER_CLIENT_CACHE.set(key, { data: parsed, fetchedAt: Date.now() });
        return parsed;
      }
    }
  } catch {
    // Fall back gracefully to regional baseline below
  }

  return getBaselineRegionWeather(region);
}

export function useRegionWeather(region: IndiaRegion | null | undefined): LiveWeatherSummary | null {
  const [liveState, setLiveState] = useState<{
    regionId: string;
    data: LiveWeatherSummary;
  } | null>(null);

  useEffect(() => {
    if (!region) return;
    let cancelled = false;

    fetchRegionWeather(region).then((live) => {
      if (!cancelled) {
        setLiveState({ regionId: region.id, data: live });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [region]);

  if (!region) return null;
  if (liveState && liveState.regionId === region.id) {
    return liveState.data;
  }
  return getBaselineRegionWeather(region);
}
