import { useEffect, useState } from 'react';
import useFarmStore from '../store/farmStore';
import { useLanguage } from '../context/LanguageContext';

export default function WeatherDisplay() {
  const { weather, weatherLoading, weatherError, fetchWeather, lat, lon, setLocation } = useFarmStore();
  const { t } = useLanguage();
  const [useMyLocation, setUseMyLocation] = useState(false);

  // Auto-fetch weather on mount or when lat/lon changes
  useEffect(() => {
    // Try to get user's location if enabled
    if (useMyLocation && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation(pos.coords.latitude, pos.coords.longitude);
          fetchWeather();
        },
        () => {
          // Fallback to default (Pune)
          fetchWeather();
        }
      );
    } else {
      fetchWeather();
    }
  }, [lat, lon, useMyLocation]);

  // Refresh weather every 10 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      fetchWeather();
    }, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  if (weatherLoading) {
    return (
      <div className="bg-gray-200 p-4 rounded-xl text-center text-gray-600 mb-4">
        ⏳ Loading weather...
      </div>
    );
  }

  if (weatherError) {
    return (
      <div className="bg-yellow-100 p-4 rounded-xl text-center text-yellow-700 mb-4">
        ⚠️ {t('weatherError')}
        <button onClick={fetchWeather} className="ml-2 underline text-blue-500">Retry</button>
      </div>
    );
  }

  if (!weather) {
    return null;
  }

  const { temp, rainChance, tomorrowRain, condition } = weather;
  const isHot = temp > 35;
  const rainWarning = tomorrowRain > 60;

  return (
    <div className={`p-4 rounded-xl mb-4 ${isHot ? 'bg-orange-100 border-orange-400' : 'bg-blue-50 border-blue-400'} border-2`}>
      <div className="flex flex-wrap justify-between items-center">
        <div>
          <p className="text-2xl font-bold">{temp}°C</p>
          <p className="text-sm text-gray-600">{condition}</p>
        </div>
        <div className="text-sm">
          <p>🌧️ Today Rain: {rainChance}%</p>
          <p>🌧️ Tomorrow Rain: {tomorrowRain}%</p>
        </div>
        <div>
          {isHot && <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm">🔥 {t('heatAlert')}</span>}
          {rainWarning && <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm ml-2">☔ {t('rainAlert')}</span>}
        </div>
      </div>
      <div className="mt-2 text-sm">
        {isHot && <p className="text-red-600">💡 {t('heatTip')}</p>}
        {rainWarning && <p className="text-blue-600">💡 {t('rainTip')}</p>}
        {!isHot && !rainWarning && <p className="text-green-600">✅ {t('goodWeatherTip')}</p>}
      </div>
    </div>
  );
}