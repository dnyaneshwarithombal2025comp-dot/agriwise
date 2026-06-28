import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

// Default prices (fallback if everything fails)
const defaultPrices = [
  { crop: 'Pomegranate', price: 80, change: '+2', trend: 'up' },
  { crop: 'Sugarcane', price: 4, change: '0', trend: 'stable' },
  { crop: 'Cotton', price: 60, change: '-3', trend: 'down' },
  { crop: 'Onion', price: 20, change: '+5', trend: 'up' },
  { crop: 'Wheat', price: 25, change: '+1', trend: 'up' },
  { crop: 'Corn', price: 20, change: '-2', trend: 'down' },
];

export default function MarketPrices() {
  const { t } = useLanguage();
  const [prices, setPrices] = useState(defaultPrices);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [lastFetchTime, setLastFetchTime] = useState(null);
  const [apiStatus, setApiStatus] = useState('idle'); // 'idle', 'success', 'fallback'

  // ----- Simulate Price Update (Fallback) -----
  const simulatePrices = () => {
    const updatedPrices = prices.map(item => {
      const maxChange = item.price * 0.03;
      const randomChange = (Math.random() * 2 - 1) * maxChange;
      const newPrice = Math.max(1, Math.round(item.price + randomChange));
      const diff = newPrice - item.price;
      let changeStr = '0';
      let trend = 'stable';
      if (diff > 0) { changeStr = `+${diff}`; trend = 'up'; }
      else if (diff < 0) { changeStr = `${diff}`; trend = 'down'; }
      return { ...item, price: newPrice, change: changeStr, trend };
    });
    setPrices(updatedPrices);
    setLastFetchTime(new Date().toLocaleTimeString());
    setApiStatus('fallback');
    console.log('🔄 Using simulated prices (API unavailable).');
  };

  // ----- Fetch Live Prices from Serverless API (NO CORS!) -----
  const fetchLivePrices = async () => {
    setLoading(true);
    try {
      // Call your own API endpoint (works locally via proxy, and on Vercel)
      const response = await fetch('/api/prices');
      const data = await response.json();

      if (data.success && data.prices) {
        const livePrices = data.prices;
        const updatedPrices = prices.map(item => {
          if (livePrices[item.crop] !== undefined) {
            const newPrice = livePrices[item.crop];
            const diff = newPrice - item.price;
            let changeStr = '0';
            let trend = 'stable';
            if (diff > 0) { changeStr = `+${diff}`; trend = 'up'; }
            else if (diff < 0) { changeStr = `${diff}`; trend = 'down'; }
            return { ...item, price: newPrice, change: changeStr, trend };
          }
          return item;
        });
        setPrices(updatedPrices);
        setLastFetchTime(new Date().toLocaleTimeString());
        setApiStatus('success');
        console.log('✅ Live prices fetched successfully!');
      } else {
        // If API returned fallback/simulation, use that data
        console.warn('⚠️ API returned fallback data.');
        setApiStatus('fallback');
        if (data.prices) {
          const fallbackPrices = data.prices;
          const updatedPrices = prices.map(item => {
            if (fallbackPrices[item.crop] !== undefined) {
              const newPrice = fallbackPrices[item.crop];
              const diff = newPrice - item.price;
              let changeStr = '0';
              let trend = 'stable';
              if (diff > 0) { changeStr = `+${diff}`; trend = 'up'; }
              else if (diff < 0) { changeStr = `${diff}`; trend = 'down'; }
              return { ...item, price: newPrice, change: changeStr, trend };
            }
            return item;
          });
          setPrices(updatedPrices);
          setLastFetchTime(new Date().toLocaleTimeString());
        }
      }
    } catch (error) {
      console.error('❌ Error fetching prices:', error);
      // Fallback to simulation
      simulatePrices();
      setApiStatus('fallback');
    } finally {
      setLoading(false);
    }
  };

  // Auto-fetch on mount
  useEffect(() => {
    fetchLivePrices();
  }, []);

  // ----- Edit handlers -----
  const handlePriceChange = (index, newPrice) => {
    const updated = [...prices];
    updated[index].price = parseFloat(newPrice) || 0;
    setPrices(updated);
  };

  const handleChangeChange = (index, newChange) => {
    const updated = [...prices];
    updated[index].change = newChange;
    if (newChange.startsWith('+')) updated[index].trend = 'up';
    else if (newChange.startsWith('-')) updated[index].trend = 'down';
    else updated[index].trend = 'stable';
    setPrices(updated);
  };

  const getTrendIcon = (trend) => {
    if (trend === 'up' || trend === 'Up') return '📈';
    if (trend === 'down' || trend === 'Down') return '📉';
    return '➖';
  };

  const getTrendColor = (trend) => {
    if (trend === 'up') return 'text-green-600';
    if (trend === 'down') return 'text-red-600';
    return 'text-gray-500';
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 mb-6">
      <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
        <h3 className="text-lg font-bold text-gray-800">🏪 {t('marketPrices')}</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={fetchLivePrices}
            disabled={loading}
            className={`text-sm px-3 py-1 rounded transition ${
              loading 
                ? 'bg-gray-400 text-white cursor-not-allowed' 
                : 'bg-purple-600 hover:bg-purple-700 text-white'
            }`}
          >
            {loading ? '⏳ Loading...' : '📡 Fetch Live Prices'}
          </button>
          <button
            onClick={() => setEditing(!editing)}
            className="text-sm bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition"
          >
            {editing ? t('savePrices') : t('editPrices')}
          </button>
        </div>
      </div>

      {lastFetchTime && (
        <p className="text-xs text-gray-400 mb-2">
          🔄 Last updated: {lastFetchTime}
          {apiStatus === 'fallback' && (
            <span className="ml-2 text-purple-500">(simulated)</span>
          )}
          {apiStatus === 'success' && (
            <span className="ml-2 text-green-500">(live data)</span>
          )}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left p-2 font-semibold">{t('crop')}</th>
              <th className="text-right p-2 font-semibold">{t('price')} (₹/kg)</th>
              <th className="text-center p-2 font-semibold">{t('change')}</th>
              <th className="text-center p-2 font-semibold">{t('trend')}</th>
            </tr>
          </thead>
          <tbody>
            {prices.map((item, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-2 font-medium">{t(item.crop)}</td>
                <td className="p-2 text-right">
                  {editing ? (
                    <input
                      type="number"
                      step="0.5"
                      value={item.price}
                      onChange={(e) => handlePriceChange(index, e.target.value)}
                      className="w-20 border rounded px-1 text-right"
                    />
                  ) : (
                    `₹${item.price}`
                  )}
                </td>
                <td className="p-2 text-center">
                  {editing ? (
                    <input
                      type="text"
                      value={item.change}
                      onChange={(e) => handleChangeChange(index, e.target.value)}
                      className="w-16 border rounded px-1 text-center"
                      placeholder="+2"
                    />
                  ) : (
                    <span className={getTrendColor(item.trend)}>
                      {item.change.startsWith('+') ? '+' : ''}{item.change}
                    </span>
                  )}
                </td>
                <td className="p-2 text-center text-lg">
                  {getTrendIcon(item.trend)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-gray-400 mt-2 flex flex-wrap gap-4">
        <span>💡 {t('priceNote')}</span>
        {apiStatus === 'success' && (
          <span className="text-green-500">✅ Live data from commodities-api.com</span>
        )}
        {apiStatus === 'fallback' && (
          <span className="text-purple-500">🔄 Using smart simulation (real API unavailable)</span>
        )}
        {apiStatus === 'idle' && (
          <span className="text-gray-400">📡 Click "Fetch" to update prices</span>
        )}
      </p>
    </div>
  );
}