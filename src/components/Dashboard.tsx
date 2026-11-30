import { useState } from 'react';
import { ArrowRight, BookOpen, Database, Layers, Network, Search, Server, Swords, TrendingUp } from 'lucide-react';
import type { HistoryEntry } from '@/types';

interface DashboardProps {
  history: HistoryEntry[];
  onSelectTopic: (topic: string) => void;
  onNavigate: (view: 'flashcards' | 'quiz' | 'history') => void;
}

const EXAMPLE_TOPICS = [
  { topic: 'DBMS', icon: Database, tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400' },
  { topic: 'Python', icon: BookOpen, tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' },
  { topic: 'Operating Systems', icon: Server, tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' },
  { topic: 'Computer Networks', icon: Network, tint: 'bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400' },
];

export function Dashboard({ history, onSelectTopic, onNavigate }: DashboardProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed) onSelectTopic(trimmed);
  };

  const quickAction = (
    label: string,
    desc: string,
    icon: React.ElementType,
    target: 'flashcards' | 'quiz' | 'history',
    tint: string
  ) => {
    const Icon = icon;
    return (
      <button
        key={label}
        onClick={() => onNavigate(target)}
        className="card group flex items-start gap-4 p-5 text-left transition-shadow hover:shadow-md"
      >
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tint}`}>
          <Icon className="h-5 w-5" />
        </span>
        <span>
          <span className="block font-semibold text-slate-900 dark:text-white">{label}</span>
          <span className="mt-0.5 block text-sm text-slate-500 dark:text-slate-400">{desc}</span>
        </span>
        <ArrowRight className="ml-auto mt-1 h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-primary-500 dark:text-slate-600" />
      </button>
    );
  };

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          What would you like to{' '}
          <span className="text-primary-600 dark:text-primary-400">learn today?</span>
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-slate-500 dark:text-slate-400">
          Type any topic to get structured notes, practice questions, flashcards
          and a quiz — instantly.
        </p>

        <form onSubmit={handleSubmit} className="relative mx-auto mt-8 max-w-xl">
          <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search a topic, e.g. DBMS, Python, SQL Joins…"
            className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-32 text-base shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-primary-400 focus:ring-4 focus:ring-primary-500/10 dark:border-slate-700 dark:bg-slate-900 dark:placeholder:text-slate-500 dark:focus:border-primary-500"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="btn-primary absolute right-2 top-1/2 -translate-y-1/2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Study
          </button>
        </form>
      </section>

      {/* Example topics */}
      <section>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Popular Topics
        </h3>
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {EXAMPLE_TOPICS.map(({ topic, icon: Icon, tint }) => (
            <button
              key={topic}
              onClick={() => onSelectTopic(topic)}
              className="card group flex flex-col items-center gap-3 p-6 text-center transition-shadow hover:shadow-md"
            >
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${tint}`}>
                <Icon className="h-6 w-6" />
              </span>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{topic}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Quick actions */}
      <section>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Study Tools
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {quickAction('Flashcards', 'Review key points as cards', Layers, 'flashcards', 'bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400')}
          {quickAction('Quiz Practice', 'Test yourself and score', Swords, 'quiz', 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400')}
          {quickAction('Study History', 'Revisit past topics', TrendingUp, 'history', 'bg-sky-100 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400')}
        </div>
      </section>

      {/* Recent history preview */}
      {history.length > 0 && (
        <section>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Continue Studying
            </h3>
            <button
              onClick={() => onNavigate('history')}
              className="text-sm font-medium text-primary-600 hover:underline dark:text-primary-400"
            >
              View all
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {history.slice(0, 6).map((entry) => (
              <button
                key={entry.topic}
                onClick={() => onSelectTopic(entry.topic)}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-primary-300 hover:bg-primary-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-primary-500/40 dark:hover:bg-primary-500/10"
              >
                {entry.topic}
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
