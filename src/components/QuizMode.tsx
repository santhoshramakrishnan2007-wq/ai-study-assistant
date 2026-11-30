import { useState } from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw, Swords, Trophy, X, XCircle } from 'lucide-react';
import type { Question } from '@/types';

interface QuizModeProps {
  questions: Question[];
  topic: string;
  onExit: () => void;
}

export function QuizMode({ questions, topic, onExit }: QuizModeProps) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const isMcq = (q: Question): q is Extract<Question, { type: 'mcq' }> =>
    q.type === 'mcq';

  const question = questions[current];
  const isCorrect = selected !== null && selected === question.answer;
  const answered = selected !== null;

  const handleMcqSelect = (option: string) => {
    if (answered) return;
    setSelected(option);
    if (option === question.answer) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const message =
      pct === 100
        ? 'Perfect score — outstanding!'
        : pct >= 70
          ? 'Great job — you know this well.'
          : pct >= 40
            ? 'Solid effort — review the notes and try again.'
            : 'Keep studying — review the notes and retake the quiz.';
    return (
      <div className="card flex flex-col items-center p-8 text-center sm:p-12">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-500 dark:bg-amber-500/10 dark:text-amber-400">
          <Trophy className="h-8 w-8" />
        </span>
        <h2 className="mt-5 text-2xl font-bold text-slate-900 dark:text-white">
          Quiz Complete
        </h2>
        <p className="mt-1 text-slate-500 dark:text-slate-400">{topic}</p>
        <p className="mt-6 text-5xl font-extrabold text-primary-600 dark:text-primary-400">
          {score}
          <span className="text-2xl text-slate-400 dark:text-slate-500">
            /{questions.length}
          </span>
        </p>
        <div className="mt-4 h-2.5 w-48 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-primary-500 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-4 text-slate-600 dark:text-slate-300">{message}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={handleRestart}
            className="btn-secondary inline-flex items-center gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            Retake Quiz
          </button>
          <button
            onClick={onExit}
            className="btn-primary inline-flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Notes
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="card p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              <Swords className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              Quiz Practice
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {topic} — Question {current + 1} of {questions.length}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-bold text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
              <Trophy className="h-4 w-4" />
              {score}
            </span>
            <button
              onClick={onExit}
              title="Exit quiz"
              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-300"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Progress dots + bar */}
        <div className="mt-4 flex items-center gap-1.5">
          {questions.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                i < current
                  ? 'bg-emerald-400 dark:bg-emerald-500'
                  : i === current
                    ? 'bg-primary-500'
                    : 'bg-slate-200 dark:bg-slate-700'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="card p-5 sm:p-6">
        <p className="text-lg font-medium leading-relaxed text-slate-900 dark:text-white">
          {question.question}
        </p>

        {isMcq(question) ? (
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {question.options.map((option) => {
              const isSelected = selected === option;
              const correct = option === question.answer;
              const showState = answered;
              return (
                <button
                  key={option}
                  onClick={() => handleMcqSelect(option)}
                  disabled={showState}
                  className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                    showState && correct
                      ? 'border-emerald-400 bg-emerald-50 font-medium text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300'
                      : showState && isSelected
                        ? 'border-red-300 bg-red-50 text-red-600 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-400'
                        : 'border-slate-200 text-slate-700 hover:border-primary-300 hover:bg-primary-50 dark:border-slate-700 dark:text-slate-300 dark:hover:border-primary-500/40 dark:hover:bg-primary-500/10'
                  }`}
                >
                  {showState && correct && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  )}
                  {showState && isSelected && !correct && (
                    <XCircle className="h-4 w-4 shrink-0 text-red-400" />
                  )}
                  {option}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-5">
            <button
              onClick={() => setSelected(answered ? null : '')}
              className="btn-secondary"
            >
              {answered ? 'Hide Answer' : 'Reveal Answer'}
            </button>
            {answered && (
              <div className="mt-4 rounded-xl border border-primary-100 bg-primary-50 p-4 text-sm leading-relaxed text-slate-700 dark:border-primary-500/20 dark:bg-primary-500/10 dark:text-slate-300">
                {question.answer}
              </div>
            )}
            <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
              Short-answer questions are self-scored and not counted toward your
              final result.
            </p>
          </div>
        )}

        {/* Answer feedback banner */}
        {answered && isMcq(question) && (
          <div
            className={`mt-5 rounded-xl border p-4 ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-500/30 dark:bg-emerald-500/10'
                : 'border-red-200 bg-red-50 dark:border-red-500/30 dark:bg-red-500/10'
            }`}
          >
            <p
              className={`flex items-center gap-2 text-sm font-bold ${
                isCorrect
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-red-600 dark:text-red-400'
              }`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Correct!
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4" /> Not quite — the correct answer
                  is highlighted.
                </>
              )}
            </p>
            {isMcq(question) && question.explanation && (
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {question.explanation}
              </p>
            )}
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            onClick={handleNext}
            disabled={isMcq(question) && !answered}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            {current + 1 >= questions.length ? 'Finish Quiz' : 'Next Question'}
          </button>
        </div>
      </div>
    </div>
  );
}
