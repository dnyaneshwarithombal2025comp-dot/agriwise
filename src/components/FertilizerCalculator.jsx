import { useState } from 'react';
import useFarmStore from '../store/farmStore';
import { useLanguage } from '../context/LanguageContext';

export default function FertilizerCalculator({ plot }) {
  const { t } = useLanguage();
  const getFertilizerRecommendation = useFarmStore((state) => state.getFertilizerRecommendation);
  const applyFertilizer = useFarmStore((state) => state.applyFertilizer);
  const inventory = useFarmStore((state) => state.inventory);
  const [selectedFertilizer, setSelectedFertilizer] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [customCost, setCustomCost] = useState('');

  const recommendations = getFertilizerRecommendation(plot);
  if (!recommendations || Object.keys(recommendations).length === 0) {
    return null;
  }

  const fertilizerNames = Object.keys(recommendations);

  const costPerUnit = {
    'Urea': 50,
    'DAP': 60,
    'Potash': 70,
    'Pesticide': 200,
  };

  const getStock = (name) => {
    const item = inventory.find(i => i.name === name);
    return item ? item.quantity : 0;
  };

  const getStockUnit = (name) => {
    const item = inventory.find(i => i.name === name);
    return item ? item.unit : (name === 'Pesticide' ? 'L' : 'kg');
  };

  const handleApply = (name, quantity) => {
    const estimatedCost = customCost ? parseFloat(customCost) : Math.round(quantity * (costPerUnit[name] || 50));
    applyFertilizer(plot.id, name, quantity, estimatedCost);
    setShowModal(false);
    setSelectedFertilizer(null);
    setCustomCost('');
  };

  const openModal = (name) => {
    setSelectedFertilizer(name);
    const qty = recommendations[name];
    const estCost = Math.round(qty * (costPerUnit[name] || 50));
    setCustomCost(estCost.toString());
    setShowModal(true);
  };

  const getUnit = (name) => name === 'Pesticide' ? 'L' : 'kg';

  return (
    <div className="mt-2 p-2 bg-green-50 rounded-lg border border-green-200">
      <p className="text-xs font-semibold text-green-700 mb-1">🧪 {t('fertilizerRecommendation')}</p>
      <div className="flex flex-wrap gap-1">
        {fertilizerNames.map((name) => {
          const qty = recommendations[name];
          const unit = getUnit(name);
          const stock = getStock(name);
          const hasStock = stock > 0;
          const stockUnit = getStockUnit(name);
          return (
            <button
              key={name}
              onClick={() => openModal(name)}
              className={`text-xs px-2 py-1 rounded transition border ${
                hasStock 
                  ? 'bg-green-100 hover:bg-green-200 text-green-800 border-green-300' 
                  : 'bg-yellow-100 hover:bg-yellow-200 text-yellow-800 border-yellow-300'
              }`}
            >
              {name}: {qty} {unit}
              {hasStock && ` 📦(${stock} ${stockUnit})`}
            </button>
          );
        })}
      </div>

      {/* Modal for applying */}
      {showModal && selectedFertilizer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full">
            <h4 className="text-lg font-bold text-green-700 mb-2">
              🧪 {t('applyNow')}
            </h4>
            <p className="text-sm text-gray-600 mb-3">
              {t('applyFertilizerMessage')}
            </p>
            <div className="bg-gray-50 p-3 rounded mb-3">
              <p className="text-sm"><strong>{selectedFertilizer}</strong></p>
              <p className="text-sm">📦 {t('quantity')}: {recommendations[selectedFertilizer]} {getUnit(selectedFertilizer)}</p>
              
              {/* Show stock status */}
              {(() => {
                const stock = getStock(selectedFertilizer);
                const unit = getStockUnit(selectedFertilizer);
                if (stock > 0) {
                  return (
                    <p className="text-xs text-green-600 mt-1">
                      ✅ {t('inStock')}: {stock} {unit}
                    </p>
                  );
                } else {
                  return (
                    <p className="text-xs text-red-500 mt-1">
                      ⚠️ {t('outOfStock')}
                    </p>
                  );
                }
              })()}

              <div className="mt-2">
                <label className="text-xs text-gray-600">💰 {t('estimatedCost')} (₹):</label>
                <input
                  type="number"
                  value={customCost}
                  onChange={(e) => setCustomCost(e.target.value)}
                  className="w-full border rounded px-2 py-1 text-sm mt-1"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  const qty = recommendations[selectedFertilizer];
                  handleApply(selectedFertilizer, qty);
                }}
                className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
              >
                ✅ {t('applyNow')}
              </button>
              <button
                onClick={() => {
                  setShowModal(false);
                  setSelectedFertilizer(null);
                  setCustomCost('');
                }}
                className="flex-1 bg-gray-300 text-gray-700 py-2 rounded hover:bg-gray-400 transition"
              >
                ❌ {t('cancel')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}