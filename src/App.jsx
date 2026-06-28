import { useState, useEffect } from 'react';
import useFarmStore from './store/farmStore';
import AddPlotForm from './components/AddPlotForm';
import PlotCard from './components/PlotCard';
import WeatherDisplay from './components/WeatherDisplay';
import CropAlertBanner from './components/CropAlertBanner';
import ShareButtons from './components/ShareButtons';
import FarmCharts from './components/FarmCharts';
import TodoList from './components/TodoList';
import MarketPrices from './components/MarketPrices';
import InventoryManager from './components/InventoryManager';
import { useLanguage } from './context/LanguageContext';

function App() {
  const plots = useFarmStore((state) => state.plots);
  const getTotalWater = useFarmStore((state) => state.getTotalWater);
  const getTotalPumpHours = useFarmStore((state) => state.getTotalPumpHours);
  const getTotalElectricityCost = useFarmStore((state) => state.getTotalElectricityCost);
  const getTotalProfit = useFarmStore((state) => state.getTotalProfit);
  const getTotalFarmExpense = useFarmStore((state) => state.getTotalFarmExpense);
  const generateTasks = useFarmStore((state) => state.generateTasks);
  const tasks = useFarmStore((state) => state.tasks);
  const pumpCapacity = useFarmStore((state) => state.pumpCapacity);
  const setPumpCapacity = useFarmStore((state) => state.setPumpCapacity);
  const electricityRate = useFarmStore((state) => state.electricityRate);
  const setElectricityRate = useFarmStore((state) => state.setElectricityRate);
  const setLocation = useFarmStore((state) => state.setLocation);
  const fetchWeather = useFarmStore((state) => state.fetchWeather);
  const farmName = useFarmStore((state) => state.farmName);
  const setFarmName = useFarmStore((state) => state.setFarmName);
  const { t, language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    if (language === 'en') setLanguage('hi');
    else if (language === 'hi') setLanguage('mr');
    else setLanguage('en');
  };

  const getButtonText = () => {
    if (language === 'en') return 'हिन्दी';
    if (language === 'hi') return 'मराठी';
    return 'English';
  };

  // Browser Notifications
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    const showWelcomeNotification = () => {
      if ('Notification' in window && Notification.permission === 'granted') {
        const pending = tasks.filter(t => !t.done).length;
        if (pending > 0) {
          new Notification('🌾 AgriWise Reminder', {
            body: `You have ${pending} pending task(s) for your farm today!`,
            icon: '/favicon.svg'
          });
        } else {
          new Notification('🌾 AgriWise', {
            body: 'All tasks completed! Great job, farmer! 🎉',
            icon: '/favicon.svg'
          });
        }
      }
    };

    const timer = setTimeout(showWelcomeNotification, 2000);
    return () => clearTimeout(timer);
  }, [tasks]);

  useEffect(() => {
    generateTasks();
  }, [generateTasks, plots.length]);

  const totalWater = getTotalWater();
  const totalHours = getTotalPumpHours();
  const totalCost = getTotalElectricityCost();
  const totalProfit = getTotalProfit();
  const totalFarmExpense = getTotalFarmExpense();

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
          <div className="bg-yellow-100 p-2 rounded text-sm flex flex-wrap items-center gap-3">
            {/* Farm Name Input */}
            <label className="text-sm font-medium flex items-center gap-1">
              🏡
              <input
                type="text"
                value={farmName}
                onChange={(e) => setFarmName(e.target.value)}
                className="border rounded px-2 py-0.5 text-sm w-44 bg-white"
                placeholder="Enter farm name"
              />
            </label>
            <label>💧 Pump (L/hr):
              <input type="number" value={pumpCapacity} onChange={(e) => setPumpCapacity(parseFloat(e.target.value))} className="ml-1 w-24 border rounded px-1" />
            </label>
            <label>₹/kWh:
              <input type="number" step="0.5" value={electricityRate} onChange={(e) => setElectricityRate(parseFloat(e.target.value))} className="ml-1 w-20 border rounded px-1" />
            </label>
            <button onClick={() => { setLocation(18.5204, 73.8567); fetchWeather(); }} className="bg-gray-600 text-white px-2 py-1 rounded text-xs">📍 Pune</button>
            <button onClick={() => { if (navigator.geolocation) { navigator.geolocation.getCurrentPosition((pos) => { setLocation(pos.coords.latitude, pos.coords.longitude); fetchWeather(); }); } }} className="bg-blue-600 text-white px-2 py-1 rounded text-xs">📍 My Location</button>
          </div>
          <button onClick={toggleLanguage} className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">
            {getButtonText()}
          </button>
        </div>

        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-green-800">{t('appTitle')}</h1>
          <p className="text-gray-600 mt-2">{t('tagline')}</p>
          <p className="text-sm text-gray-500 mt-1">{t('dataSaved')}</p>
        </header>

        <WeatherDisplay />
        <CropAlertBanner />
        <TodoList />
        <MarketPrices />
        <InventoryManager />
        <AddPlotForm />
        <ShareButtons />
        <FarmCharts />

        {plots.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500">{t('noPlots')}</div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {plots.map((plot) => <PlotCard key={plot.id} plot={plot} />)}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-800 text-white rounded-xl p-5 text-center">
                <h2 className="text-xl font-semibold">{t('totalWater')}</h2>
                <p className="text-4xl font-bold mt-2">{totalWater.toLocaleString()} {t('liters')}</p>
                <p className="text-lg mt-1">⏱️ {totalHours.toFixed(1)} hrs/day</p>
                <p className="text-sm mt-1">{t('forAllPlots').replace('{count}', plots.length)}</p>
              </div>

              <div className="bg-blue-700 text-white rounded-xl p-5 text-center">
                <h2 className="text-xl font-semibold">💰 {t('totalFarmExpense')}</h2>
                <p className="text-4xl font-bold mt-2">₹{totalFarmExpense.toLocaleString()}</p>
                <p className="text-sm mt-1">All plots (season total)</p>
              </div>

              <div className={`rounded-xl p-5 text-center text-white ${totalProfit >= 0 ? 'bg-purple-700' : 'bg-red-700'}`}>
                <h2 className="text-xl font-semibold">📊 {t('netProfit')}</h2>
                <p className="text-4xl font-bold mt-2">₹{totalProfit.toLocaleString()}</p>
                <p className="text-sm mt-1">For all {plots.length} plots</p>
              </div>
            </div>
          </>
        )}

        <footer className="text-center text-gray-400 text-sm mt-8">{t('footer')}</footer>
      </div>
    </div>
  );
}

export default App;