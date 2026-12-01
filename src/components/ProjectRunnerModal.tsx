import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Play,
  RotateCcw,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Terminal,
  Database,
  FileCode2,
  Sparkles,
  Eye,
} from 'lucide-react';
import type { CodingProject } from '../types/game';
import { runLaravelSandbox, type SandboxResult } from '../lib/laravelSandbox';
import { sound } from '../lib/sound';
import { ConfettiBurst } from './ConfettiBurst';

interface ProjectRunnerModalProps {
  project: CodingProject | null;
  savedCode?: string;
  isCompleted: boolean;
  onSaveCode: (projectId: string, code: string) => void;
  onCompleteProject: (projectId: string, xpEarned: number) => void;
  onClose: () => void;
}

const QUICK_KEYS = ['->', '=>', '$', '::', 'Route::', 'DB::', 'response()->json('];

export function ProjectRunnerModal({
  project,
  savedCode,
  isCompleted,
  onSaveCode,
  onCompleteProject,
  onClose,
}: ProjectRunnerModalProps) {
  const [code, setCode] = useState(savedCode || project?.starterCode || '');
  const [result, setResult] = useState<SandboxResult | null>(null);
  const [activeTab, setActiveTab] = useState<'response' | 'tests' | 'database' | 'logs'>('response');
  const [showHints, setShowHints] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  if (!project) return null;

  const handleCodeChange = (next: string) => {
    setCode(next);
    onSaveCode(project.id, next);
  };

  const insertSnippet = (snippet: string) => {
    sound.playTap();
    const el = textareaRef.current;
    if (!el) {
      handleCodeChange(code + snippet);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = code.slice(0, start) + snippet + code.slice(end);
    handleCodeChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + snippet.length, start + snippet.length);
    });
  };

  const handleRun = () => {
    sound.playRunCode();
    const res = runLaravelSandbox(code, project);
    setResult(res);
    if (res.allPassed) {
      setActiveTab('tests');
      sound.playLessonComplete();
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2200);
      if (!isCompleted) {
        onCompleteProject(project.id, project.xpReward);
      }
    } else {
      setActiveTab(res.error ? 'response' : 'tests');
    }
  };

  const handleReset = () => {
    sound.playTap();
    handleCodeChange(project.starterCode);
    setResult(null);
  };

  const handleLoadSolution = () => {
    sound.playTap();
    handleCodeChange(project.solutionCode);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-(--bg-app) flex flex-col app-shell"
      >
        <ConfettiBurst active={showConfetti} />

        {/* Top Header */}
        <header className="px-4 py-3 border-b border-(--border-card) bg-(--bg-card) flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={() => {
                sound.playTap();
                onClose();
              }}
              className="p-2 -ml-2 rounded-xl text-(--text-muted) hover:bg-(--bg-subtle)"
              aria-label="Tutup Sandbox"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-500">
                  {project.difficulty}
                </span>
                <span className="text-[11px] font-bold text-amber-500">+{project.xpReward} XP</span>
              </div>
              <h2 className="font-extrabold text-sm sm:text-base truncate">{project.title}</h2>
            </div>
          </div>

          <button
            onClick={handleRun}
            className="btn-3d px-4 py-2 rounded-xl bg-(--duo-green) text-white font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shadow-[0_3px_0_var(--duo-green-dark)] shrink-0"
          >
            <Play className="w-4 h-4 fill-white" />
            Run Code
          </button>
        </header>

        {/* Main Split / Scrollable Workspace */}
        <div className="flex-1 overflow-y-auto p-4 max-w-4xl w-full mx-auto space-y-4">
          {/* Scenario Card */}
          <div className="rounded-2xl border border-(--border-card) bg-(--bg-subtle) p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs sm:text-sm font-bold">{project.description}</p>
              <button
                onClick={() => {
                  sound.playTap();
                  setShowHints((s) => !s);
                }}
                className="shrink-0 text-xs font-extrabold text-amber-500 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10"
              >
                <Lightbulb className="w-3.5 h-3.5" /> Hint
              </button>
            </div>
            <p className="text-xs text-(--text-muted)">{project.scenario}</p>

            {project.simulatedRequest && (
              <div className="text-[11px] font-mono bg-slate-900 text-sky-300 px-3 py-1.5 rounded-lg inline-block">
                Simulasi Request: {project.simulatedRequest.method} {project.simulatedRequest.path}
                {project.simulatedRequest.body ? ` | Body: ${JSON.stringify(project.simulatedRequest.body)}` : ''}
              </div>
            )}

            {showHints && (
              <div className="pt-2 border-t border-(--border-card) space-y-1.5">
                {project.hints.map((h, i) => (
                  <div key={i} className="text-xs text-amber-600 dark:text-amber-300 flex items-start gap-1.5">
                    <span>•</span>
                    <span>{h}</span>
                  </div>
                ))}
                <button
                  onClick={handleLoadSolution}
                  className="text-xs font-bold text-sky-500 flex items-center gap-1 pt-1"
                >
                  <Eye className="w-3.5 h-3.5" /> Isi dengan Kode Solusi
                </button>
              </div>
            )}
          </div>

          {/* Code Editor */}
          <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-lg">
            <div className="px-3.5 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <FileCode2 className="w-4 h-4 text-rose-400" />
                <span>routes/sandbox.php</span>
              </div>
              <button
                onClick={handleReset}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1 font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>

            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => handleCodeChange(e.target.value)}
              spellCheck={false}
              autoCapitalize="none"
              autoCorrect="off"
              rows={11}
              className="w-full bg-slate-950 text-emerald-300 font-mono text-xs sm:text-sm p-3.5 outline-none resize-y leading-relaxed"
            />

            {/* Mobile Quick-Insert Bar */}
            <div className="px-2.5 py-2 bg-slate-900 border-t border-slate-800 flex items-center gap-1.5 overflow-x-auto code-scroll">
              {QUICK_KEYS.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => insertSnippet(k)}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs font-bold shrink-0"
                >
                  {k}
                </button>
              ))}
            </div>
          </div>

          {/* Execution Output Panel */}
          {result && (
            <motion.div
              initial={{ opacity: 0, transform: 'translateY(12px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="rounded-2xl border border-(--border-card) bg-(--bg-card) overflow-hidden"
            >
              {/* Result Tabs */}
              <div className="flex items-center justify-between border-b border-(--border-card) px-3 bg-(--bg-subtle)">
                <div className="flex items-center gap-1 overflow-x-auto">
                  {(
                    [
                      { id: 'response', label: 'Response', icon: Terminal },
                      { id: 'tests', label: `Tests (${result.testResults.filter((t) => t.passed).length}/${result.testResults.length})`, icon: CheckCircle2 },
                      { id: 'database', label: 'Database', icon: Database },
                      { id: 'logs', label: 'Logs', icon: FileCode2 },
                    ] as const
                  ).map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          sound.playTap();
                          setActiveTab(tab.id);
                        }}
                        className={`px-3 py-2.5 text-xs font-extrabold flex items-center gap-1.5 border-b-2 transition-colors whitespace-nowrap ${
                          active
                            ? 'border-(--laravel-red) text-(--laravel-red)'
                            : 'border-transparent text-(--text-muted)'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
                <span className="text-[11px] font-mono text-(--text-muted) shrink-0">
                  {result.executionMs}ms
                </span>
              </div>

              <div className="p-4">
                {result.allPassed && (
                  <div className="mb-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 p-3 flex items-center gap-2.5 text-emerald-600 dark:text-emerald-300 text-xs sm:text-sm font-extrabold">
                    <Sparkles className="w-5 h-5 shrink-0 text-emerald-500" />
                    Semua Test Lulus! Proyek berhasil diselesaikan!
                  </div>
                )}

                {activeTab === 'response' && (
                  <div className="space-y-2.5">
                    {result.error ? (
                      <div className="rounded-xl bg-rose-500/15 border border-rose-500/30 p-3 text-rose-500 font-mono text-xs">
                        {result.error}
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full ${
                              result.statusCode < 300
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            HTTP {result.statusCode}
                          </span>
                          <span className="text-xs text-(--text-muted)">
                            {result.isHtml ? 'text/html (Blade)' : 'application/json'}
                          </span>
                        </div>
                        {result.isHtml ? (
                          <div
                            className="rounded-xl border border-(--border-card) bg-white text-slate-900 p-4 text-sm prose-sm"
                            dangerouslySetInnerHTML={{ __html: result.responseBody }}
                          />
                        ) : (
                          <pre className="rounded-xl bg-slate-900 text-sky-300 p-3.5 text-xs font-mono overflow-x-auto code-scroll">
                            {result.responseBody}
                          </pre>
                        )}
                      </>
                    )}
                  </div>
                )}

                {activeTab === 'tests' && (
                  <div className="space-y-2">
                    {result.testResults.map((t) => (
                      <div
                        key={t.id}
                        className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-xs sm:text-sm font-bold ${
                          t.passed
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                            : 'border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-300'
                        }`}
                      >
                        {t.passed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                        )}
                        <span>{t.description}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'database' && (
                  <div className="space-y-3">
                    {Object.entries(result.dbTables).map(([tableName, rows]) => (
                      <div key={tableName} className="space-y-1">
                        <div className="text-xs font-mono font-bold text-(--text-muted)">
                          Table: {tableName} ({rows.length} rows)
                        </div>
                        {rows.length > 0 ? (
                          <pre className="rounded-xl bg-slate-900 text-amber-200 p-2.5 text-[11px] font-mono overflow-x-auto code-scroll">
                            {JSON.stringify(rows, null, 2)}
                          </pre>
                        ) : (
                          <div className="text-xs text-(--text-muted) italic">Tabel masih kosong</div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'logs' && (
                  <div className="rounded-xl bg-slate-900 text-slate-200 p-3 font-mono text-xs space-y-1">
                    {result.logs.length === 0 ? (
                      <span className="text-slate-500">Tidak ada log.</span>
                    ) : (
                      result.logs.map((l, i) => <div key={i}>{l}</div>)
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
