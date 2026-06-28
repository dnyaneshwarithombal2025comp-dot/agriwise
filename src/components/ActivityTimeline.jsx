import useFarmStore from '../store/farmStore';
import { useLanguage } from '../context/LanguageContext';

export default function ActivityTimeline({ plotId }) {
  const getPlotLogs = useFarmStore((state) => state.getPlotLogs);
  const removeLog = useFarmStore((state) => state.removeLog);
  const { t } = useLanguage();
  const logs = getPlotLogs(plotId);

  if (logs.length === 0) {
    return (
      <div className="text-sm text-gray-400 italic mt-2">
        📭 {t('noActivitiesYet')}
      </div>
    );
  }

  // Sort logs by date (newest first)
  const sortedLogs = [...logs].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="mt-3 border-t border-gray-200 pt-3">
      <h4 className="text-sm font-semibold text-gray-700 mb-2">📋 {t('activityTimeline')}</h4>
      <div className="space-y-2 max-h-48 overflow-y-auto">
        {sortedLogs.map((log) => (
          <div
            key={log.id}
            className="flex justify-between items-start bg-gray-50 p-2 rounded border-l-4 border-green-400 text-sm"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-medium text-gray-800">{t(log.type.toLowerCase()) || log.type}</span>
                <span className="text-gray-400 text-xs">📅 {log.date}</span>
                {log.cost > 0 && (
                  <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">
                    ₹{log.cost.toLocaleString()}
                  </span>
                )}
              </div>
              {log.notes && <p className="text-gray-500 text-xs mt-0.5">{log.notes}</p>}
            </div>
            <button
              onClick={() => removeLog(plotId, log.id)}
              className="text-red-400 hover:text-red-600 text-xs ml-2"
              title={t('delete')}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}