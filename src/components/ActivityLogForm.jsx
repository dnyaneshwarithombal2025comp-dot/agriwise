import { useState } from 'react';
import useFarmStore from '../store/farmStore';
import { useLanguage } from '../context/LanguageContext';

export default function ActivityLogForm({ plotId, onClose }) {
  const addLog = useFarmStore((state) => state.addLog);
  const getActivityTypes = useFarmStore((state) => state.getActivityTypes);
  const { t } = useLanguage();

  const [activityType, setActivityType] = useState(getActivityTypes()[0]);
  const [cost, setCost] = useState('');
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!activityType) return;
    addLog(plotId, {
      type: activityType,
      cost: parseFloat(cost) || 0,
      notes: notes || '',
      date: date,
    });
    onClose();
  };

  const activityTypes = getActivityTypes();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full">
        <h3 className="text-xl font-bold text-green-700 mb-4">📝 {t('addActivity')}</h3>
        <form onSubmit={handleSubmit}>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('activityType')}
              </label>
              <select
                value={activityType}
                onChange={(e) => setActivityType(e.target.value)}
                className="w-full border p-2 rounded focus:ring-2 focus:ring-green-500"
                required
              >
                {activityTypes.map((type) => (
                  <option key={type} value={type}>{t(type.toLowerCase()) || type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                📅 {t('date')}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border p-2 rounded focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                💰 {t('cost')} (₹)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
                placeholder="e.g., 500"
                className="w-full border p-2 rounded focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                📝 {t('notes')}
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Applied DAP fertilizer"
                rows="2"
                className="w-full border p-2 rounded focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <button
              type="submit"
              className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
            >
              ✅ {t('saveActivity')}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-2 rounded hover:bg-gray-400 transition"
            >
              ❌ {t('cancel')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}