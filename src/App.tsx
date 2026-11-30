import { useCallback, useState } from 'react';
import { BookOpen, Download, Menu, RefreshCw } from 'lucide-react';
import { DarkModeToggle } from '@/components/DarkModeToggle';
import { Dashboard } from '@/components/Dashboard';
import { Flashcards } from '@/components/Flashcards';
import { HistoryView } from '@/components/HistoryView';
import { NotesCard } from '@/components/NotesCard';
import { QuestionCard } from '@/components/QuestionCard';
import { QuizMode } from '@/components/QuizMode';
import { SettingsView } from '@/components/SettingsView';
import { Sidebar } from '@/components/Sidebar';
import { Spinner } from '@/components/Spinner';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useTheme } from '@/hooks/useTheme';
import { generateStudyContent } from '@/lib/generate';
import { exportToPdf } from '@/lib/exportPdf';
import type { HistoryEntry, StudyContent, View } from '@/types';

export default function App() {
  const { theme, toggle } = useTheme();
  const [history, setHistory] = useLocalStorage<HistoryEntry[]>('sa-history', []);
  const [view, setView] = useState<View>('dashboard');
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [content, setContent] = useState<StudyContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const loadTopic = useCallback(
    async (rawTopic: string) => {
      const trimmed = rawTopic.trim();
      if (!trimmed || loading) return;

      setActiveTopic(trimmed);
      setError(null);
      setLoading(true);
      setMobileNavOpen(false);

      try {
        const data = await generateStudyContent(trimmed);
        setContent(data);
        setHistory((prev) => {
          const rest = prev.filter(
            (e) => e.topic.toLowerCase() !== trimmed.toLowerCase()
          );
          return [{ topic: trimmed, timestamp: Date.now() }, ...rest].slice(0, 20);
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Something went wrong. Please try again.'
        );
        setContent(null);
      } finally {
        setLoading(false);
      }
    },
    [loading, setHistory]
  );

  const navigate = (next: View) => {
    setView(next);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0 });
  };

  const removeFromHistory = (removed: string) => {
    setHistory((prev) => prev.filter((e) => e.topic !== removed));
  };

  const clearHistory = () => setHistory([]);

  const handleNav = (next: View) => {
    if ((next === 'flashcards' || next === 'quiz') && !content) return;
    navigate(next);
  };

  const VIEW_TITLES: Record<string, string> = {
    dashboard: 'Dashboard',
    history: 'My Study History',
    flashcards: 'Flashcards',
    quiz: 'Quiz Practice',
    settings: 'Settings',
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex max-w-[1400px]">
        {/* Desktop sidebar */}
        <div className="fixed inset-y-0 left-0 z-30 hidden w-72 lg:block">
          <Sidebar
            view={view}
            onNavigate={handleNav}
            theme={theme}
            onToggleTheme={toggle}
          />
        </div>

        {/* Mobile sidebar */}
        {mobileNavOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div
              className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
              onClick={() => setMobileNavOpen(false)}
            />
            <div className="absolute left-0 top-0 h-full w-72 max-w-[85vw] shadow-2xl">
              <Sidebar
                view={view}
                onNavigate={handleNav}
                theme={theme}
                onToggleTheme={toggle}
                onClose={() => setMobileNavOpen(false)}
              />
            </div>
          </div>
        )}

        <main className="min-w-0 flex-1 lg:ml-72">
          {/* Top bar */}
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-slate-50/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
            <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-8">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileNavOpen(true)}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 lg:hidden"
                  title="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </button>
                <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                  {VIEW_TITLES[view]}
                </h2>
              </div>
              <DarkModeToggle theme={theme} onToggle={toggle} />
            </div>
          </header>

          <div className="px-4 py-6 sm:px-8 sm:py-8">
            <div className="mx-auto max-w-4xl">
              {loading && <Spinner label="Preparing your study material…" />}

              {error && !loading && (
                <div className="mt-10 rounded-2xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-500/30 dark:bg-red-500/10">
                  <p className="font-medium text-red-700 dark:text-red-400">{error}</p>
                  <button
                    onClick={() => loadTopic(activeTopic ?? '')}
                    className="btn-secondary mt-4"
                  >
                    Try Again
                  </button>
                </div>
              )}

              {!loading && (
                <>
                  {view === 'dashboard' && (
                    <Dashboard
                      history={history}
                      onSelectTopic={(t) => {
                        navigate('dashboard');
                        loadTopic(t);
                      }}
                      onNavigate={handleNav}
                    />
                  )}

                  {view === 'history' && (
                    <HistoryView
                      history={history}
                      onSelectTopic={loadTopic}
                      onRemove={removeFromHistory}
                      onClear={clearHistory}
                    />
                  )}

                  {view === 'settings' && (
                    <SettingsView theme={theme} onToggleTheme={toggle} />
                  )}

                  {view === 'flashcards' &&
                    (content ? (
                      <Flashcards
                        notes={content.notes}
                        topic={activeTopic ?? ''}
                        onExit={() => navigate('dashboard')}
                      />
                    ) : (
                      <EmptyToolState onGoDashboard={() => navigate('dashboard')} />
                    ))}

                  {view === 'quiz' &&
                    (content ? (
                      <QuizMode
                        questions={content.questions}
                        topic={activeTopic ?? ''}
                        onExit={() => navigate('dashboard')}
                      />
                    ) : (
                      <EmptyToolState onGoDashboard={() => navigate('dashboard')} />
                    ))}

                  {/* Study material view (visible after a topic is loaded) */}
                  {content && view === 'dashboard' && (
                    <div className="mt-10 space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h2 className="sr-only">Study material</h2>
                        <div className="flex flex-wrap gap-3">
                          <button
                            onClick={() => navigate('flashcards')}
                            className="btn-secondary inline-flex items-center gap-2"
                          >
                            Flashcards
                          </button>
                          <button
                            onClick={() => navigate('quiz')}
                            className="btn-primary inline-flex items-center gap-2"
                          >
                            Start Quiz Mode
                          </button>
                          <button
                            onClick={() =>
                              exportToPdf(activeTopic ?? '', content)
                            }
                            className="btn-secondary inline-flex items-center gap-2"
                          >
                            <Download className="h-4 w-4" />
                            Export PDF
                          </button>
                          <button
                            onClick={() => loadTopic(activeTopic ?? '')}
                            disabled={loading}
                            className="btn-secondary inline-flex items-center gap-2 disabled:opacity-50"
                          >
                            <RefreshCw className="h-4 w-4" />
                            Regenerate
                          </button>
                        </div>
                      </div>

                      <NotesCard notes={content.notes} />

                      <section className="space-y-4">
                        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Practice Questions — {content.questions.length} total
                        </h2>
                        {content.questions.map((q, i) => (
                          <QuestionCard
                            key={q.id}
                            question={q}
                            index={i}
                            selectedOption={null}
                            onSelectOption={() => {}}
                          />
                        ))}
                      </section>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function EmptyToolState({ onGoDashboard }: { onGoDashboard: () => void }) {
  return (
    <div className="card flex flex-col items-center p-12 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
        <BookOpen className="h-7 w-7" />
      </span>
      <p className="mt-4 font-medium text-slate-600 dark:text-slate-300">
        No topic loaded yet
      </p>
      <p className="mt-1 text-sm text-slate-400 dark:text-slate-500">
        Study a topic first, then come back to use this tool.
      </p>
      <button onClick={onGoDashboard} className="btn-primary mt-6">
        Go to Dashboard
      </button>
    </div>
  );
}
