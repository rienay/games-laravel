import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Flame, CheckCircle2, XCircle, Sparkles, BookMarked } from 'lucide-react';
import type { Lesson, QuizQuestion } from '../types/game';
import { sound } from '../lib/sound';
import { Mascot } from './Mascot';
import { ConfettiBurst } from './ConfettiBurst';

interface LessonPlayerProps {
  lesson: Lesson;
  unitColor: string;
  hearts: number;
  onLoseHeart: () => void;
  onComplete: (xpEarned: number) => void;
  onClose: () => void;
}

function shuffleArray<T>(arr: T[], seed: string): T[] {
  const copy = [...arr];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  for (let i = copy.length - 1; i > 0; i--) {
    hash = (hash * 1664525 + 1013904223) | 0;
    const j = Math.abs(hash) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function LessonPlayer({
  lesson,
  unitColor,
  hearts,
  onLoseHeart,
  onComplete,
  onClose,
}: LessonPlayerProps) {
  const [queue, setQueue] = useState<QuizQuestion[]>(() => [...lesson.questions]);
  const [idx, setIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [selectedBlank, setSelectedBlank] = useState<string | null>(null);
  const [orderedIndices, setOrderedIndices] = useState<number[]>([]);
  const [checkedState, setCheckedState] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [combo, setCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [finished, setFinished] = useState(false);

  const q: QuizQuestion = queue[idx];
  const isRetry = idx >= lesson.questions.length;
  const progressPct = finished ? 100 : (correctCount / lesson.questions.length) * 100;

  const shuffledTokens = useMemo(() => {
    if (q.type !== 'code-order') return [];
    const all = [...(q.tokens || []), ...(q.distractorTokens || [])];
    return shuffleArray(all, q.id);
  }, [q]);

  const canCheck = useMemo(() => {
    if (checkedState !== 'idle') return false;
    if (q.type === 'multiple-choice' || q.type === 'bug-hunt') return selectedOption !== null;
    if (q.type === 'fill-blank') return selectedBlank !== null;
    if (q.type === 'code-order') return orderedIndices.length > 0;
    return false;
  }, [q, checkedState, selectedOption, selectedBlank, orderedIndices]);

  const evaluateAnswer = (overrideOption?: number, overrideBlank?: string) => {
    if (checkedState !== 'idle') return;
    let isCorrect = false;
    if (q.type === 'multiple-choice' || q.type === 'bug-hunt') {
      const opt = overrideOption !== undefined ? overrideOption : selectedOption;
      isCorrect = opt === q.correctIndex;
    } else if (q.type === 'fill-blank') {
      const blank = overrideBlank !== undefined ? overrideBlank : selectedBlank;
      isCorrect = blank === q.blankAnswer;
    } else if (q.type === 'code-order') {
      const userAnswer = orderedIndices.map((i) => shuffledTokens[i]);
      const target = q.tokens || [];
      isCorrect =
        userAnswer.length === target.length &&
        userAnswer.every((val, i) => val === target[i]);
    }

    setAttempts((a) => a + 1);
    if (isCorrect) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setCorrectCount((c) => c + 1);
      setCheckedState('correct');
      sound.playCorrect(nextCombo);
    } else {
      setCombo(0);
      setCheckedState('wrong');
      setQueue((prev) => [...prev, q]);
      sound.playWrong();
      onLoseHeart();
    }
  };

  const handleNext = useCallback(() => {
    if (idx + 1 >= queue.length) {
      setFinished(true);
      sound.playLessonComplete();
    } else {
      setIdx((i) => i + 1);
      setSelectedOption(null);
      setSelectedBlank(null);
      setOrderedIndices([]);
      setCheckedState('idle');
    }
  }, [idx, queue.length]);

  useEffect(() => {
    if (checkedState === 'idle' || finished) return;
    const timer = setTimeout(() => {
      handleNext();
    }, 1500);
    return () => clearTimeout(timer);
  }, [checkedState, finished, handleNext]);

  const earnedXp = lesson.xpReward + Math.min(combo * 2, 10);
  const accuracy = attempts > 0 ? Math.round((correctCount / attempts) * 100) : 100;

  if (finished) {
    return (
      <div className="fixed inset-0 z-50 bg-(--bg-app) flex flex-col items-center justify-center p-6">
        <ConfettiBurst active />
        <motion.div
          initial={{ opacity: 0, transform: 'scale(0.92) translateY(20px)' }}
          animate={{ opacity: 1, transform: 'scale(1) translateY(0px)' }}
          transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
          className="w-full max-w-md text-center space-y-6"
        >
          <div className="flex justify-center">
            <Mascot mood="happy" size={110} />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-500 font-extrabold text-xs uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Pelajaran Selesai!
            </div>
            <h1 className="text-3xl font-black tracking-tight">{lesson.title}</h1>
            <p className="text-sm text-(--text-muted) mt-1">
              Satu langkah lebih dekat menguasai Laravel 13 untuk Tugas Akhir!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border-2 border-amber-400 bg-amber-400/10 p-4">
              <div className="text-xs font-extrabold uppercase text-amber-600 dark:text-amber-400">Total XP</div>
              <div className="text-2xl font-black text-amber-500 mt-1">+{earnedXp} XP</div>
            </div>
            <div className="rounded-2xl border-2 border-emerald-500 bg-emerald-500/10 p-4">
              <div className="text-xs font-extrabold uppercase text-emerald-600 dark:text-emerald-400">Akurasi</div>
              <div className="text-2xl font-black text-emerald-500 mt-1">{accuracy}%</div>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playTap();
              onComplete(earnedXp);
            }}
            className="btn-3d w-full py-4 rounded-2xl font-extrabold text-white text-base tracking-wide shadow-[0_5px_0_var(--duo-green-dark)] bg-(--duo-green)"
          >
            LANJUTKAN
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-(--bg-app) flex flex-col app-shell">
      {/* Top Bar */}
      <div className="max-w-2xl w-full mx-auto px-4 pt-4 pb-2 flex items-center gap-3">
        <button
          onClick={() => {
            sound.playTap();
            onClose();
          }}
          className="p-2 -ml-2 rounded-xl text-(--text-muted) hover:bg-(--bg-subtle)"
          aria-label="Keluar pelajaran"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Progress Bar */}
        <div className="flex-1 h-4 bg-(--bg-subtle) border border-(--border-card) rounded-full overflow-hidden p-0.5">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: unitColor }}
            initial={{ width: 0 }}
            animate={{ width: `${Math.max(8, progressPct)}%` }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
          />
        </div>

        {/* Combo */}
        <AnimatePresence>
          {combo >= 2 && (
            <motion.div
              initial={{ opacity: 0, transform: 'scale(0.8)' }}
              animate={{ opacity: 1, transform: 'scale(1)' }}
              exit={{ opacity: 0, transform: 'scale(0.8)' }}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-500 font-black text-xs"
            >
              <Flame className="w-3.5 h-3.5 fill-orange-500" />
              {combo}x
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hearts */}
        <div className="flex items-center gap-1 font-extrabold text-rose-500 text-sm">
          <Heart className="w-5 h-5 fill-rose-500" />
          <span>{hearts}</span>
        </div>
      </div>

      {/* Question Body */}
      <div className="flex-1 overflow-y-auto px-4 py-4 max-w-2xl w-full mx-auto flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${q.id}-${idx}`}
            initial={{ opacity: 0, transform: 'translateX(20px)' }}
            animate={{ opacity: 1, transform: 'translateX(0px)' }}
            exit={{ opacity: 0, transform: 'translateX(-20px)' }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="space-y-5 flex-1"
          >
            <div className="flex items-center gap-3">
              <Mascot
                mood={checkedState === 'correct' ? 'happy' : checkedState === 'wrong' ? 'sad' : 'idle'}
                size={52}
              />
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-extrabold uppercase tracking-wider text-(--text-muted)">
                  {q.type === 'code-order' && 'Susun Kode Laravel'}
                  {q.type === 'fill-blank' && 'Lengkapi Kode'}
                  {q.type === 'bug-hunt' && 'Temukan Bug'}
                  {q.type === 'multiple-choice' && 'Pilih Jawaban Benar'}
                </span>
                {isRetry && (
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
                    Ulangi Sampai Benar
                  </span>
                )}
              </div>
            </div>

            <h2 className="text-xl font-extrabold leading-snug">{q.prompt}</h2>

            {q.codeSnippet && (
              <pre className="rounded-2xl bg-slate-900 text-slate-100 p-4 text-xs sm:text-sm font-mono overflow-x-auto code-scroll border border-slate-800">
                {q.codeSnippet}
              </pre>
            )}

            {/* Multiple Choice & Bug Hunt */}
            {(q.type === 'multiple-choice' || q.type === 'bug-hunt') && (
              <div className="space-y-2.5">
                {q.options?.map((opt, i) => {
                  const isSelected = selectedOption === i;
                  const showCorrect = checkedState !== 'idle' && i === q.correctIndex;
                  const showWrong = checkedState === 'wrong' && isSelected && i !== q.correctIndex;

                  return (
                    <button
                      key={i}
                      disabled={checkedState !== 'idle'}
                      onClick={() => {
                        setSelectedOption(i);
                        evaluateAnswer(i, undefined);
                      }}
                      className={`btn-3d w-full text-left p-4 rounded-2xl border-2 font-bold text-sm sm:text-base transition-colors flex items-center gap-3 ${
                        showCorrect
                          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 shadow-[0_3px_0_#10b981]'
                          : showWrong
                          ? 'border-rose-500 bg-rose-500/15 text-rose-600 dark:text-rose-300 shadow-[0_3px_0_#f43f5e]'
                          : isSelected
                          ? 'border-sky-500 bg-sky-500/12 text-sky-600 dark:text-sky-300 shadow-[0_3px_0_#0ea5e9]'
                          : 'border-(--border-card) bg-(--bg-card) shadow-[0_3px_0_var(--border-card)]'
                      }`}
                    >
                      <span className="w-7 h-7 rounded-lg border border-current/25 flex items-center justify-center text-xs font-black shrink-0">
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="leading-snug">{opt}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Fill in the Blank */}
            {q.type === 'fill-blank' && (
              <div className="space-y-4">
                <div className="rounded-2xl bg-slate-900 text-slate-100 p-4 font-mono text-sm leading-relaxed overflow-x-auto code-scroll">
                  {q.blankTemplate?.split('___').map((part, i, arr) => (
                    <span key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <span
                          className={`inline-block min-w-20 px-2.5 py-0.5 mx-1 rounded-lg border-2 text-center font-bold ${
                            checkedState === 'correct'
                              ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                              : checkedState === 'wrong'
                              ? 'border-rose-400 bg-rose-500/20 text-rose-300'
                              : selectedBlank
                              ? 'border-sky-400 bg-sky-500/25 text-sky-200'
                              : 'border-dashed border-slate-500 bg-slate-800 text-slate-400'
                          }`}
                        >
                          {selectedBlank || '___'}
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {q.blankChoices?.map((choice) => {
                    const active = selectedBlank === choice;
                    return (
                      <button
                        key={choice}
                        disabled={checkedState !== 'idle'}
                        onClick={() => {
                          setSelectedBlank(choice);
                          evaluateAnswer(undefined, choice);
                        }}
                        className={`btn-3d p-3.5 rounded-2xl border-2 font-mono font-bold text-sm ${
                          checkedState !== 'idle' && choice === q.blankAnswer
                            ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 shadow-[0_3px_0_#10b981]'
                            : checkedState === 'wrong' && active && choice !== q.blankAnswer
                            ? 'border-rose-500 bg-rose-500/15 text-rose-600 dark:text-rose-300 shadow-[0_3px_0_#f43f5e]'
                            : active
                            ? 'border-sky-500 bg-sky-500/15 text-sky-600 dark:text-sky-300 shadow-[0_3px_0_#0ea5e9]'
                            : 'border-(--border-card) bg-(--bg-card) shadow-[0_3px_0_var(--border-card)]'
                        }`}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Code Order */}
            {q.type === 'code-order' && (
              <div className="space-y-5">
                {/* Answer Drop Zone */}
                <div className="min-h-24 rounded-2xl border-2 border-dashed border-(--border-card) bg-(--bg-subtle) p-3.5 flex flex-wrap gap-2 items-start content-start">
                  {orderedIndices.length === 0 && (
                    <span className="text-xs font-bold text-(--text-muted) m-auto py-4">
                      Ketuk potongan kode di bawah sesuai urutan...
                    </span>
                  )}
                  {orderedIndices.map((tokenIdx) => (
                    <motion.button
                      layout
                      key={`sel-${tokenIdx}`}
                      disabled={checkedState !== 'idle'}
                      onClick={() => {
                        sound.playTap();
                        setOrderedIndices((prev) => prev.filter((x) => x !== tokenIdx));
                      }}
                      className="btn-3d px-3 py-2 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs sm:text-sm font-semibold border border-slate-700 shadow-[0_3px_0_#0f172a]"
                    >
                      {shuffledTokens[tokenIdx]}
                    </motion.button>
                  ))}
                </div>

                {/* Token Pool */}
                <div className="flex flex-wrap gap-2 justify-center">
                  {shuffledTokens.map((tok, i) => {
                    const used = orderedIndices.includes(i);
                    return (
                      <button
                        key={`pool-${i}`}
                        disabled={used || checkedState !== 'idle'}
                        onClick={() => {
                          sound.playTap();
                          setOrderedIndices((prev) => [...prev, i]);
                        }}
                        className={`btn-3d px-3 py-2 rounded-xl font-mono text-xs sm:text-sm font-bold border-2 transition-opacity ${
                          used
                            ? 'opacity-25 border-(--border-card) bg-(--bg-subtle) text-transparent'
                            : 'border-(--border-card) bg-(--bg-card) shadow-[0_3px_0_var(--border-card)]'
                        }`}
                      >
                        {tok}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Action / Feedback Sheet */}
      <div className="border-t border-(--border-card) bg-(--bg-app) relative">
        <AnimatePresence mode="wait">
          {checkedState === 'idle' ? (
            q.type === 'code-order' ? (
              <div className="max-w-2xl mx-auto p-4">
                <button
                  disabled={!canCheck}
                  onClick={() => evaluateAnswer()}
                  className={`btn-3d w-full py-3.5 rounded-2xl font-extrabold text-base tracking-wide transition ${
                    canCheck
                      ? 'bg-(--duo-green) text-white shadow-[0_4px_0_var(--duo-green-dark)]'
                      : 'bg-(--bg-subtle) text-(--text-muted) border border-(--border-card) cursor-not-allowed'
                  }`}
                >
                  PERIKSA JAWABAN
                </button>
              </div>
            ) : (
              <div className="max-w-2xl mx-auto px-4 py-3 text-center text-xs font-bold text-(--text-muted)">
                Ketuk langsung salah satu jawaban di atas ⚡
              </div>
            )
          ) : (
            <motion.div
              key="feedback"
              onClick={handleNext}
              initial={{ opacity: 0, transform: 'translateY(24px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              exit={{ opacity: 0, transform: 'translateY(24px)' }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className={`p-4 pb-5 cursor-pointer ${
                checkedState === 'correct'
                  ? 'bg-emerald-500/15 border-t-2 border-emerald-500/40'
                  : 'bg-rose-500/15 border-t-2 border-rose-500/40'
              }`}
            >
              <div className="max-w-2xl mx-auto space-y-2.5">
                <div className="flex items-start gap-3">
                  {checkedState === 'correct' ? (
                    <CheckCircle2 className="w-7 h-7 text-emerald-500 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-7 h-7 text-rose-500 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-black text-base ${
                          checkedState === 'correct'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {checkedState === 'correct' ? 'Mantap! Jawaban Benar' : 'Kurang Tepat'}
                      </span>
                      <span className="text-[11px] font-bold text-(--text-muted)">
                        Otomatis lanjut...
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-(--text-main) mt-0.5 leading-relaxed">
                      {q.explanation}
                    </p>
                    <div className="inline-flex items-center gap-1 mt-1 text-[11px] font-bold text-(--text-muted)">
                      <BookMarked className="w-3 h-3" /> {q.docsRef}
                    </div>
                  </div>
                </div>

                {/* Auto-advance progress bar */}
                <div className="h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                  <motion.div
                    className={`h-full ${checkedState === 'correct' ? 'bg-emerald-500' : 'bg-rose-500'}`}
                    initial={{ width: '100%' }}
                    animate={{ width: '0%' }}
                    transition={{ duration: 1.5, ease: 'linear' }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
