import { useState } from 'react';
import { ChevronLeft, ChevronRight, Layers, RotateCcw } from 'lucide-react';
import type { Note } from '@/types';

interface FlashcardsProps {
  notes: Note;
  topic: string;
  onExit: () => void;
}

/** Builds a short prompt for the front of each key point card. */
function promptFor(index: number, topic: string): string {
  const prompts = [
    `What should you know about ${topic}?`,
    'Which habit makes new material stick?',
    'How do the ideas in this subject connect?',
    'What turns theory into lasting knowledge?',
    'Which study technique beats re-reading?',
  ];
  return prompts[index % prompts.length];
}

export function Flashcards({ notes, topic, onExit }: FlashcardsProps) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const cards = notes.keyPoints;
  const total = cards.length;
  const go = (dir: number) => {
    setFlipped(false);
    setIndex((i) => (i + dir + total) % total);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            <Layers className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            Flashcards
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {topic} — Card {index + 1} of {total}
          </p>
        </div>
        <button
          onClick={() => {
            setFlipped(false);
            setIndex(0);
          }}
          title="Restart deck"
          className="rounded-xl border border-slate-300 bg-white p-2.5 text-slate-600 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {/* Flip card */}
      <div className="mx-auto max-w-2xl" style={{ perspective: '1200px' }}>
        <button
          onClick={() => setFlipped((f) => !f)}
          className="block w-full focus:outline-none"
          aria-label={flipped ? 'Show prompt' : 'Reveal answer'}
        >
          <div
            className="relative h-72 w-full transition-transform duration-500 sm:h-80"
            style={{
              transformStyle: 'preserve-3d',
              transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            {/* Front */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <span className="absolute left-5 top-5 rounded-full bg-primary-100 px-3 py-1 text-xs font-bold text-primary-700 dark:bg-primary-500/15 dark:text-primary-300">
                Prompt
              </span>
              <span className="text-5xl text-slate-200 dark:text-slate-700">
                &ldquo;
              </span>
              <p className="max-w-md text-xl font-medium leading-relaxed text-slate-900 dark:text-white sm:text-2xl">
                {promptFor(index, topic)}
              </p>
              <p className="mt-8 text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Tap to reveal
              </p>
            </div>

            {/* Back */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-primary-200 bg-primary-50 p-8 text-center shadow-sm dark:border-primary-500/30 dark:bg-primary-500/10"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <span className="absolute left-5 top-5 rounded-full bg-primary-600 px-3 py-1 text-xs font-bold text-white">
                Answer
              </span>
              <p className="max-w-md text-lg font-medium leading-relaxed text-slate-800 dark:text-slate-100 sm:text-xl">
                {cards[index]}
              </p>
              <p className="mt-8 text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Tap to flip back
              </p>
            </div>
          </div>
        </button>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => go(-1)}
          disabled={total <= 1}
          className="btn-secondary inline-flex items-center gap-2 disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </button>
        <div className="flex gap-1.5">
          {cards.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setFlipped(false);
                setIndex(i);
              }}
              title={`Go to card ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                i === index
                  ? 'w-6 bg-primary-500'
                  : 'w-2.5 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700 dark:hover:bg-slate-600'
              }`}
            />
          ))}
        </div>
        <button
          onClick={() => go(1)}
          disabled={total <= 1}
          className="btn-primary inline-flex items-center gap-2 disabled:opacity-40"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="text-center">
        <button
          onClick={onExit}
          className="text-sm font-medium text-slate-500 hover:text-slate-700 hover:underline dark:text-slate-400 dark:hover:text-slate-300"
        >
          Back to study material
        </button>
      </div>
    </div>
  );
}
