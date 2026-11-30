import { BookOpen, Lightbulb, ListChecks } from 'lucide-react';
import type { Note } from '@/types';

interface NotesCardProps {
  notes: Note;
}

export function NotesCard({ notes }: NotesCardProps) {
  return (
    <section className="space-y-4">
      <header className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400">
          <BookOpen className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Notes
          </h2>
          <h3 className="text-2xl font-bold leading-tight text-slate-900 dark:text-white">
            {notes.title}
          </h3>
        </div>
      </header>

      <div className="card p-5 sm:p-6">
        <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <Lightbulb className="h-4 w-4 text-amber-500" />
          Overview
        </h4>
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">
          {notes.definition}
        </p>

        <h4 className="mb-3 mt-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <ListChecks className="h-4 w-4 text-primary-500" />
          Key Points
        </h4>
        <ul className="space-y-3">
          {notes.keyPoints.map((point, i) => (
            <li key={i} className="flex gap-3 text-slate-700 dark:text-slate-300">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-100 text-[11px] font-bold text-primary-700 dark:bg-primary-500/15 dark:text-primary-300">
                {i + 1}
              </span>
              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-500/20 dark:bg-emerald-500/10">
          <h4 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <Lightbulb className="h-4 w-4" />
            Key Takeaways
          </h4>
          <ul className="space-y-2">
            {notes.takeaways.map((point, i) => (
              <li
                key={i}
                className="flex gap-2.5 text-sm leading-relaxed text-emerald-800 dark:text-emerald-300"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
