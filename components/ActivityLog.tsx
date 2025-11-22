"use client";

import { useStore } from "@/store/useStore";
import { formatDate } from "@/lib/utils";

export default function ActivityLog() {
  const { activityLogs } = useStore();

  const getActionColor = (action: string) => {
    switch (action) {
      case "added":
        return "text-green-600 dark:text-green-400";
      case "edited":
        return "text-blue-600 dark:text-blue-400";
      case "deleted":
        return "text-red-600 dark:text-red-400";
      default:
        return "text-gray-600 dark:text-gray-400";
    }
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case "added":
        return "➕";
      case "edited":
        return "✏️";
      case "deleted":
        return "🗑️";
      default:
        return "•";
    }
  };

  return (
    <div className="w-full lg:w-80 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 p-4 overflow-y-auto">
      <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
        Activity Log
      </h2>
      <div className="space-y-3">
        {activityLogs.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            No activity yet
          </p>
        ) : (
          activityLogs.map((log) => (
            <div
              key={log.id}
              className="flex items-start space-x-2 p-2 rounded-lg bg-gray-50 dark:bg-gray-800"
            >
              <span className="text-lg">{getActionIcon(log.action)}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900 dark:text-white">
                  <span className={`font-medium ${getActionColor(log.action)}`}>
                    {log.action.charAt(0).toUpperCase() + log.action.slice(1)}
                  </span>{" "}
                  <span className="font-medium">{log.userName}</span>
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {formatDate(new Date(log.timestamp))}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
