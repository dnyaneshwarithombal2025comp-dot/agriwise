import { useEffect } from 'react';
import useFarmStore from '../store/farmStore';
import { useLanguage } from '../context/LanguageContext';

export default function TodoList() {
  const tasks = useFarmStore((state) => state.tasks);
  const toggleTask = useFarmStore((state) => state.toggleTask);
  const removeTask = useFarmStore((state) => state.removeTask);
  const clearDoneTasks = useFarmStore((state) => state.clearDoneTasks);
  const generateTasks = useFarmStore((state) => state.generateTasks);
  const weather = useFarmStore((state) => state.weather);
  const { t } = useLanguage();

  // Auto-generate tasks when plots change or weather updates
  useEffect(() => {
    generateTasks();
  }, [generateTasks, weather]);

  const pendingTasks = tasks.filter(t => !t.done);
  const doneTasks = tasks.filter(t => t.done);

  if (tasks.length === 0) {
    return (
      <div className="bg-gray-100 rounded-xl shadow p-4 text-center text-gray-500 mb-6">
        ✅ {t('noTasks')}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-4 mb-6">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-bold text-gray-800">📋 {t('todayTasks')}</h3>
        <div className="flex gap-2">
          <span className="text-sm bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
            {pendingTasks.length} {t('pending')}
          </span>
          {doneTasks.length > 0 && (
            <button
              onClick={clearDoneTasks}
              className="text-xs bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-0.5 rounded transition"
            >
              {t('clearDone')}
            </button>
          )}
          <button
            onClick={generateTasks}
            className="text-xs bg-green-500 hover:bg-green-600 text-white px-3 py-0.5 rounded transition"
          >
            🔄 {t('refreshTasks')}
          </button>
        </div>
      </div>

      {/* Pending Tasks */}
      {pendingTasks.length === 0 && doneTasks.length > 0 && (
        <p className="text-green-600 text-sm mb-2">🎉 {t('allDone')}</p>
      )}

      <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
        {pendingTasks.map((task) => (
          <div
            key={task.id}
            className="flex items-start gap-2 bg-gray-50 p-1.5 rounded border-l-4 border-blue-400 text-sm hover:bg-gray-100 transition"
          >
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
              className="mt-0.5 w-3.5 h-3.5 cursor-pointer"
            />
            <div className="flex-1 min-w-0">
              {/* Task text only - crop name is already in the text */}
              <p className="text-xs sm:text-sm text-gray-800 break-words">{task.text}</p>
              {task.date && (
                <p className="text-[10px] text-gray-400 mt-0.5">📅 {task.date}</p>
              )}
            </div>
            <button
              onClick={() => removeTask(task.id)}
              className="text-red-400 hover:text-red-600 text-xs flex-shrink-0"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Done tasks (collapsed) */}
      {doneTasks.length > 0 && (
        <details className="mt-3">
          <summary className="text-sm text-gray-500 cursor-pointer">
            ✅ {t('completed')} ({doneTasks.length})
          </summary>
          <div className="mt-2 space-y-1 max-h-40 overflow-y-auto">
            {doneTasks.map((task) => (
              <div key={task.id} className="flex items-start gap-2 bg-gray-100 p-1 rounded opacity-60">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  className="mt-0.5 w-3 h-3 cursor-pointer"
                />
                <p className="text-xs text-gray-500 line-through flex-1">{task.text}</p>
              </div>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}