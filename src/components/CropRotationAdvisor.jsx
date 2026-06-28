import { useLanguage } from '../context/LanguageContext';

// Mapping: Current Crop -> Recommended Next Crop + Reason
const rotationData = {
  'Sugarcane': {
    nextCrop: 'Pulses (Gram / Moong)',
    reason: 'Pulses fix nitrogen in the soil, replenishing what Sugarcane depletes.',
  },
  'Cotton': {
    nextCrop: 'Wheat or Corn',
    reason: 'Rotating cereals breaks the cotton pest cycle and reduces disease risk.',
  },
  'Pomegranate': {
    nextCrop: 'Onion or Garlic',
    reason: 'Alliums act as natural pest repellents and improve soil microbiome.',
  },
  'Wheat': {
    nextCrop: 'Sugarcane or Cotton',
    reason: 'Deep-rooted crops break hardpan and utilize nutrients from deeper layers.',
  },
  'Corn': {
    nextCrop: 'Wheat or Onion',
    reason: 'Improves soil organic matter and balances nutrient depletion.',
  },
  'Onion': {
    nextCrop: 'Corn or Sugarcane',
    reason: 'Rotating with cereals prevents soil-borne fungal diseases.',
  },
};

export default function CropRotationAdvisor({ plot }) {
  const { t } = useLanguage();
  const crop = plot.crop;
  const advice = rotationData[crop];

  if (!advice) {
    return (
      <div className="mt-2 p-2 bg-yellow-50 rounded-lg border border-yellow-200">
        <p className="text-xs text-gray-600">🌱 {t('rotationAdvice')}: {t('genericRotation')}</p>
      </div>
    );
  }

  return (
    <div className="mt-2 p-2 bg-blue-50 rounded-lg border border-blue-200">
      <div className="flex items-start gap-1">
        <span className="text-sm">🌱</span>
        <div>
          <p className="text-xs font-semibold text-blue-700">
            {t('nextCropSuggestion')}: <span className="font-bold">{advice.nextCrop}</span>
          </p>
          <p className="text-xs text-gray-600 mt-0.5">💡 {advice.reason}</p>
        </div>
      </div>
    </div>
  );
}