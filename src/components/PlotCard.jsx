import { useState } from 'react';
import useFarmStore from '../store/farmStore';
import { useLanguage } from '../context/LanguageContext';
import ActivityLogForm from './ActivityLogForm';
import ActivityTimeline from './ActivityTimeline';
import FertilizerCalculator from './FertilizerCalculator';
import CropRotationAdvisor from './CropRotationAdvisor';

export default function PlotCard({ plot }) {
  const [showLogForm, setShowLogForm] = useState(false);
  const removePlot = useFarmStore((state) => state.removePlot);
  const calculatePlotWater = useFarmStore((state) => state.calculatePlotWater);
  const calculatePumpHours = useFarmStore((state) => state.calculatePumpHours);
  const calculateElectricityCost = useFarmStore((state) => state.calculateElectricityCost);
  const calculateYield = useFarmStore((state) => state.calculateYield);
  const calculateRevenue = useFarmStore((state) => state.calculateRevenue);
  const calculateInputCost = useFarmStore((state) => state.calculateInputCost);
  const calculateTotalExpense = useFarmStore((state) => state.calculateTotalExpense);
  const calculateProfit = useFarmStore((state) => state.calculateProfit);
  const { t } = useLanguage();

  const waterPerDay = calculatePlotWater(plot);
  const pumpHours = calculatePumpHours(plot);
  const electricityCost = calculateElectricityCost(plot);
  const yieldTotal = calculateYield(plot);
  const revenue = calculateRevenue(plot);
  const inputCost = calculateInputCost(plot);
  const totalExpense = calculateTotalExpense(plot);
  const profit = calculateProfit(plot);
  const logCost = plot.logs ? plot.logs.reduce((sum, log) => sum + (Number(log.cost) || 0), 0) : 0;

  return (
    <div className="bg-white rounded-xl shadow-md p-4 border-l-8 border-green-500">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-green-800">{t(plot.crop)}</h3>
          <p className="text-gray-600 text-sm">
            {plot.acres} {t('acres')} • {t(plot.season.toLowerCase())} • {t(plot.soilType.toLowerCase())} {t('soil')}
          </p>
          <p className="text-gray-600 text-sm">
            {t(plot.irrigationMethod.toLowerCase())} irrigation • {plot.pumpHP} HP pump • {t(plot.growthStage)}
          </p>

          {/* Water & Energy */}
          <div className="mt-2 space-y-1">
            <p className="text-2xl font-semibold text-blue-600">
              {waterPerDay.toLocaleString()} {t('litersPerDay')}
            </p>
            <p className="text-sm text-gray-700">
              ⏱️ {pumpHours} {t('hoursPerDay')} • 💰 ₹{electricityCost}/{t('day')}
            </p>
          </div>

          {/* Cost & Profit */}
          <div className="mt-2 p-2 bg-gray-50 rounded-lg border border-gray-200 text-sm">
            <p className="text-gray-600">🌾 {t('yield')}: {yieldTotal.toLocaleString()} kg</p>
            <p className="text-gray-600">💵 {t('revenue')}: ₹{revenue.toLocaleString()}</p>
            <p className="text-gray-600">
              📦 {t('inputCost')}: ₹{inputCost.toLocaleString()} • 💧 {t('waterCost')}: ₹{electricityCost.toLocaleString()}
              {logCost > 0 && ` • 📝 ${t('logCost')}: ₹${logCost.toLocaleString()}`}
            </p>
            <p className={`text-lg font-bold mt-1 ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {profit >= 0 ? '✅' : '❌'} {t('netProfit')}: ₹{profit.toLocaleString()}
            </p>
          </div>

          {/* Option 2: Crop Rotation Advisor */}
          <CropRotationAdvisor plot={plot} />

          {/* Option 1: Fertilizer Calculator */}
          <FertilizerCalculator plot={plot} />

          {/* Activity Timeline */}
          <ActivityTimeline plotId={plot.id} />
        </div>

        <div className="flex flex-col gap-2 ml-2">
          {/* Add Activity Button */}
          <button
            onClick={() => setShowLogForm(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1.5 rounded-lg transition"
            title={t('addActivity')}
          >
            📝 {t('addActivity')}
          </button>

          {/* Delete Plot Button */}
          <button
            onClick={() => removePlot(plot.id)}
            className="text-red-500 hover:text-red-700 text-xl font-bold"
            title={t('delete')}
          >
            ✕
          </button>
        </div>
      </div>

      {/* Activity Log Form Modal */}
      {showLogForm && (
        <ActivityLogForm plotId={plot.id} onClose={() => setShowLogForm(false)} />
      )}
    </div>
  );
}