import { useState } from 'react';
import useFarmStore from '../store/farmStore';
import { useLanguage } from '../context/LanguageContext';
import VoiceInput from './VoiceInput';

const cropOptions = ['Pomegranate', 'Sugarcane', 'Cotton', 'Onion', 'Wheat', 'Corn'];
const seasonOptions = ['Summer', 'Rainy', 'Winter'];
const soilOptions = ['Sandy', 'Loamy', 'Clay'];
const irrigationOptions = ['Drip', 'Flood'];
const hpOptions = [3, 5, 7.5, 10, 15];
const growthStageOptions = ['Early (Seedling)', 'Mid (Vegetative)', 'Late (Flowering/Ripening)'];

export default function AddPlotForm() {
  const addPlot = useFarmStore((state) => state.addPlot);
  const { t } = useLanguage();
  const [crop, setCrop] = useState('Pomegranate');
  const [acres, setAcres] = useState(1);
  const [season, setSeason] = useState('Summer');
  const [soilType, setSoilType] = useState('Loamy');
  const [irrigationMethod, setIrrigationMethod] = useState('Drip');
  const [pumpHP, setPumpHP] = useState(5);
  const [growthStage, setGrowthStage] = useState('Mid (Vegetative)');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!acres || acres <= 0) return;
    addPlot({ crop, acres: parseFloat(acres), season, soilType, irrigationMethod, pumpHP, growthStage });
    setAcres(1);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow-md mb-6">
      <h2 className="text-xl font-semibold mb-3 text-green-700">{t('addPlot')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        <select value={crop} onChange={(e) => setCrop(e.target.value)} className="border p-2 rounded">
          {cropOptions.map((c) => <option key={c} value={c}>{t(c)}</option>)}
        </select>

        <div className="flex items-center">
          <input type="number" step="0.1" min="0.1" value={acres} onChange={(e) => setAcres(e.target.value)} placeholder={t('acres')} className="border p-2 rounded flex-1" required />
          <VoiceInput onResult={(val) => setAcres(val)} />
        </div>

        <select value={season} onChange={(e) => setSeason(e.target.value)} className="border p-2 rounded">
          {seasonOptions.map((s) => <option key={s} value={s}>{t(s.toLowerCase())}</option>)}
        </select>

        <select value={soilType} onChange={(e) => setSoilType(e.target.value)} className="border p-2 rounded">
          {soilOptions.map((s) => <option key={s} value={s}>{t(s.toLowerCase())}</option>)}
        </select>

        <select value={irrigationMethod} onChange={(e) => setIrrigationMethod(e.target.value)} className="border p-2 rounded">
          {irrigationOptions.map((i) => <option key={i} value={i}>{t(i.toLowerCase())}</option>)}
        </select>

        <select value={pumpHP} onChange={(e) => setPumpHP(parseFloat(e.target.value))} className="border p-2 rounded">
          {hpOptions.map((hp) => <option key={hp} value={hp}>{hp} HP</option>)}
        </select>

        {/* NEW: Growth Stage Dropdown */}
        <select value={growthStage} onChange={(e) => setGrowthStage(e.target.value)} className="border p-2 rounded">
          {growthStageOptions.map((stage) => <option key={stage} value={stage}>{t(stage)}</option>)}
        </select>
      </div>
      <button type="submit" className="mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
        {t('addPlotBtn')}
      </button>
    </form>
  );
}