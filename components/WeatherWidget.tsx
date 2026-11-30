'use client';

import { CloudSun, Droplets, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocale } from './LocaleProvider';

type Weather = {
  temperature: number;
  humidity: number;
  code: number;
};

const weatherText = (code: number, locale: 'bn' | 'en') => {
  if (code === 0) return locale === 'bn' ? 'আকাশ পরিষ্কার' : 'Clear';
  if (code <= 3) return locale === 'bn' ? 'আংশিক মেঘলা' : 'Partly cloudy';
  if (code <= 48) return locale === 'bn' ? 'কুয়াশা' : 'Fog';
  if (code <= 67) return locale === 'bn' ? 'বৃষ্টি' : 'Rain';
  if (code <= 77) return locale === 'bn' ? 'তুষার বা বৃষ্টি' : 'Sleet';
  if (code <= 82) return locale === 'bn' ? 'দ্রুত বৃষ্টি' : 'Showers';
  return locale === 'bn' ? 'বজ্রঝড়' : 'Thunderstorm';
};

export function WeatherWidget() {
  const { locale } = useLocale();
  const [weather, setWeather] = useState<Weather | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('https://api.open-meteo.com/v1/forecast?latitude=23.242&longitude=89.198&current=temperature_2m,relative_humidity_2m,weather_code&timezone=Asia%2FDhaka', { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (!data?.current) return;
        setWeather({
          temperature: Math.round(data.current.temperature_2m),
          humidity: Math.round(data.current.relative_humidity_2m),
          code: data.current.weather_code,
        });
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  return (
    <div className="weather-widget" title={locale === 'bn' ? 'চৌগাছার লাইভ আবহাওয়া' : 'Live weather in Chougachha'}>
      <CloudSun size={16} />
      <div>
        <span><MapPin size={10} /> {locale === 'bn' ? 'চৌগাছা' : 'Chougachha'}</span>
        <strong>{weather ? `${weather.temperature}°C` : '--°C'}</strong>
      </div>
      {weather && (
        <small><Droplets size={10} /> {weather.humidity}% · {weatherText(weather.code, locale)}</small>
      )}
    </div>
  );
}
