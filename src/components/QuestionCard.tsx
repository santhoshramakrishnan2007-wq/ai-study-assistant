import { useState } from 'react';
import { CheckCircle2, ChevronDown, Eye } from 'lucide-react';
import type { Question } from '@/types';

interface QuestionCardProps {
  question: Question;
  index: number;
  selectedOption: string | null;
  onSelectOption: (option: string) => void;
}

export function QuestionCard({
  question,
  index,
  selectedOption,
  onSelectOption,
}: QuestionCardProps) {
  const [revealed, setRevealed] = useState(false);

  const isMcq = question.type === 'mcq';

  return (
    <article className="card p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {index + 1}
        </span>
        <p className="pt-0.5 font-medium leading-relaxed text-slate-900 dark:text-white">
          {question.question}
          <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 align-middle text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            {isMcq ? 'Multiple Choice' : 'Short Answer'}
          </span>
        </p>
      </div>

      {isMcq && (
        <div className="mt-4 ml-10 grid gap-2 sm:grid-cols-2">
          {(question as Extract<Question, { type: 'mcq' }>).options.map(
            (option) => {
              const isSelected = selectedOption === option;
              const isCorrect = option === question.answer;
              const showState = selectedOption !== null;
              return (
                <button
                  key={option}
                  onClick={() => onSelectOption(option)}
                  disabled={showState}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-left text-sm transition-all ${
                    showState && isCorrect
                      ? 'border-emerald-400 bg-emerald-50 font-medium text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300'
                      : showState && isSelected && !isCorrect
                        ? 'border-red-300 bg-red-50 text-red-600 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-400'
                        : 'border-slate-200 text-slate-700 hover:border-primary-300 hover:bg-primary-50 dark:border-slate-700 dark:text-slate-300 dark:hover:border-primary-500/40 dark:hover:bg-primary-500/10'
                  } ${showState ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  {showState && isCorrect && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  )}
                  {option}
                </button>
              );
            }
          )}
        </div>
      )}

      <div className="mt-4 ml-10">
        <button
          onClick={() => setRevealed((r) => !r)}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-primary-600 transition-colors hover:bg-primary-50 dark:text-primary-400 dark:hover:bg-primary-500/10"
        >
          <Eye className="h-4 w-4" />
          {revealed ? 'Hide Answer' : 'Show Answer'}
          <ChevronDown
            className={`h-4 w-4 transition-transform ${revealed ? 'rotate-180' : ''}`}
          />
        </button>

        {revealed && (
          <div className="mt-3 rounded-xl border border-primary-100 bg-primary-50 p-4 text-sm leading-relaxed text-slate-700 dark:border-primary-500/20 dark:bg-primary-500/10 dark:text-slate-300">
            <span className="font-semibold text-primary-700 dark:text-primary-300">
              Answer:{' '}
            </span>
            {isMcq ? question.answer : (question as { answer: string }).answer}
          </div>
        )}
      </div>
    </article>
  );
}
