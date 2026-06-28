import { useEffect, useState } from 'react';
import useFarmStore from '../store/farmStore';

export default function CropAlertBanner() {
  const [alerts, setAlerts] = useState([]);
  const getCropAlerts = useFarmStore((state) => state.getCropAlerts);

  useEffect(() => {
    const updateAlerts = () => {
      setAlerts(getCropAlerts());
    };
    updateAlerts();
    // Refresh alerts every minute
    const interval = setInterval(updateAlerts, 60000);
    return () => clearInterval(interval);
  }, [getCropAlerts]);

  if (alerts.length === 0) {
    return null;
  }

  return (
    <div className="mb-4 space-y-2">
      {alerts.map((alert, index) => (
        <div 
          key={`${alert.crop}-${alert.type}-${index}`}
          className={`p-3 rounded-lg ${
            alert.type === 'sowing' 
              ? 'bg-green-100 border-green-500 border-l-4 text-green-800' 
              : 'bg-yellow-100 border-yellow-500 border-l-4 text-yellow-800'
          }`}
        >
          {alert.message}
        </div>
      ))}
    </div>
  );
}