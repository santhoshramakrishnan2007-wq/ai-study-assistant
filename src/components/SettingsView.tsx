import { Moon, Settings, Sun } from 'lucide-react';

interface SettingsViewProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function SettingsView({ theme, onToggleTheme }: SettingsViewProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Settings
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Customize how Study Assistant looks and behaves.
        </p>
      </div>

      <div className="card divide-y divide-slate-100 dark:divide-slate-800">
        <div className="flex items-center justify-between gap-4 p-5">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400">
              {theme === 'dark' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </span>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                Appearance
              </p>
              <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                Currently in {theme} mode. Your preference is saved on this device.
              </p>
            </div>
          </div>
          <button
            onClick={onToggleTheme}
            className="btn-secondary shrink-0"
          >
            Switch to {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>

        <div className="flex items-start gap-4 p-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
            <Settings className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">
              Study content
            </p>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Notes and questions are generated on your device — no account or
              internet connection required. Your history is stored locally in
              this browser.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
