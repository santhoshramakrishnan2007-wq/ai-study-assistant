import { GraduationCap, History, LayoutDashboard, Layers, Moon, Settings, Sun, Swords } from 'lucide-react';
import type { View } from '@/types';

interface SidebarProps {
  view: View;
  onNavigate: (view: View) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onClose?: () => void;
}

const NAV_ITEMS: { view: View; label: string; icon: typeof LayoutDashboard }[] = [
  { view: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { view: 'history', label: 'My Study History', icon: History },
  { view: 'flashcards', label: 'Flashcards', icon: Layers },
  { view: 'quiz', label: 'Quiz Practice', icon: Swords },
  { view: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({
  view,
  onNavigate,
  theme,
  onToggleTheme,
  onClose,
}: SidebarProps) {
  return (
    <aside className="flex h-full flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      {/* Brand */}
      <div className="flex items-center justify-between px-5 pt-6 pb-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </span>
          <div>
            <p className="text-base font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
              Study Assistant
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Learn. Practice. Master.
            </p>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            title="Close menu"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-300 lg:hidden"
          >
            <span className="text-lg leading-none">&times;</span>
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map(({ view: v, label, icon: Icon }) => {
          const active = view === v;
          return (
            <button
              key={v}
              onClick={() => onNavigate(v)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-300'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Icon className={`h-[18px] w-[18px] ${active ? 'text-primary-600 dark:text-primary-400' : ''}`} />
              {label}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-200 p-4 dark:border-slate-800">
        <button
          onClick={onToggleTheme}
          className="flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <span className="flex items-center gap-3">
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" />
            ) : (
              <Moon className="h-[18px] w-[18px]" />
            )}
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </span>
          <span
            className={`relative h-5 w-9 rounded-full transition-colors ${
              theme === 'dark' ? 'bg-primary-500' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
                theme === 'dark' ? 'left-[18px]' : 'left-0.5'
              }`}
            />
          </span>
        </button>
      </div>
    </aside>
  );
}
