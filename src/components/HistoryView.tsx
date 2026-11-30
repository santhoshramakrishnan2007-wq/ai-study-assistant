import { History, Trash2 } from 'lucide-react';
import type { HistoryEntry } from '@/types';

interface HistoryViewProps {
  history: HistoryEntry[];
  onSelectTopic: (topic: string) => void;
  onRemove: (topic: string) => void;
  onClear: () => void;
}

function formatWhen(ts: number): string {
  const mins = Math.floor((Date.now() - ts) / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.floor(hours / 24);
  return days === 1 ? 'Yesterday' : `${days} days ago`;
}

export function HistoryView({
  history,
  onSelectTopic,
  onRemove,
  onClear,
}: HistoryViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            My Study History
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {history.length === 0
              ? 'Topics you study will appear here.'
              : `${history.length} topic${history.length === 1 ? '' : 's'} studied`}
          </p>
        </div>
        {history.length > 0 && (
          <button
            onClick={onClear}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Trash2 className="h-4 w-4" />
            Clear All
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="card flex flex-col items-center p-12 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
            <History className="h-7 w-7" />
          </span>
          <p className="mt-4 font-medium text-slate-600 dark:text-slate-300">
            Nothing here yet
          </p>
          <p className="mt-1 text-sm text-slate-400 dark:text-slate-500">
            Study your first topic from the dashboard to start building history.
          </p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {history.map((entry) => (
            <div
              key={entry.topic}
              className="card group flex items-center justify-between gap-3 p-4"
            >
              <button
                onClick={() => onSelectTopic(entry.topic)}
                className="min-w-0 flex-1 text-left"
              >
                <p className="truncate font-semibold text-slate-900 dark:text-white">
                  {entry.topic}
                </p>
                <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">
                  {formatWhen(entry.timestamp)}
                </p>
              </button>
              <button
                onClick={() => onRemove(entry.topic)}
                title="Remove from history"
                className="rounded-lg p-2 text-slate-300 opacity-0 transition-all hover:bg-red-50 hover:text-red-500 group-hover:opacity-100 dark:text-slate-600 dark:hover:bg-red-500/10 dark:hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
