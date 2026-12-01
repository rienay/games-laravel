import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Flame,
  Zap,
  Heart,
  Volume2,
  VolumeX,
  Moon,
  Sun,
  BookOpen,
  Code2,
  User,
  GraduationCap,
  Check,
  Play,
  Download,
  Sparkles,
  Lock,
  Star,
} from 'lucide-react';
import {
  ALL_PROJECTS,
  ALL_UNITS,
  THOUSAND_QUESTION_POOL,
  getProjectById,
  getTotalLessonsCount,
} from './data/curriculum';
import type { CodingProject, Lesson, Unit, UserProgress } from './types/game';
import { sound } from './lib/sound';
import { CHARACTER_CARDS, getCardForLevel, type CharacterCardData } from './data/cards';
import { STICKERS, rollRandomSticker, type StickerData } from './data/stickers';
import { CharacterCard } from './components/CharacterCard';
import { StickerBadge } from './components/StickerBadge';
import { Mascot } from './components/Mascot';
import { GuidebookModal } from './components/GuidebookModal';
import { LessonPlayer } from './components/LessonPlayer';
import { ProjectRunnerModal } from './components/ProjectRunnerModal';

const STORAGE_KEY = 'laravel_quest_progress_v1';

function getToday(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadProgress(): UserProgress {
  const today = getToday();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as UserProgress;
      const isNewDay = parsed.lastActiveDate !== today;
      return {
        ...parsed,
        dailyXp: isNewDay ? 0 : parsed.dailyXp || 0,
        hearts: isNewDay ? parsed.maxHearts || 5 : parsed.hearts ?? 5,
        lastActiveDate: today,
      };
    }
  } catch {
    // fallback
  }
  return {
    xp: 0,
    streak: 1,
    lastActiveDate: today,
    hearts: 5,
    maxHearts: 5,
    dailyXp: 0,
    dailyGoal: 60,
    completedLessons: [],
    completedProjects: [],
    savedProjectCode: {},
    darkMode: false,
  };
}

const MASCOT_TIPS = [
  'Ketuk aku lagi! Tip TA: Selalu pakai with() untuk cegah N+1 query Eloquent.',
  'Gunakan DB::transaction() untuk proses checkout/transfer agar data tetap konsisten!',
  'Jangan pakai env() di Controller — selalu bungkus lewat config()!',
  'Pastikan form POST di Blade selalu punya @csrf agar tidak kena error 419.',
  'Siap sidang? Coba Mode Maraton 30 Soal di bawah untuk uji hafalan Laravel 13!',
];

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);
  const [tab, setTab] = useState<'learn' | 'projects' | 'cards' | 'profile'>('learn');
  const [muted, setMuted] = useState<boolean>(() => sound.isMuted());
  const [guidebookUnit, setGuidebookUnit] = useState<Unit | null>(null);
  const [activeLesson, setActiveLesson] = useState<{
    lesson: Lesson;
    color: string;
    sticker: StickerData;
  } | null>(null);
  const [collectionTab, setCollectionTab] = useState<'cards' | 'stickers'>('cards');
  const [activeProject, setActiveProject] = useState<CodingProject | null>(null);
  const [projectFilter, setProjectFilter] = useState<string>('Semua');
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [tipIdx, setTipIdx] = useState(0);
  const [mascotHappy, setMascotHappy] = useState(false);
  const [lockNotice, setLockNotice] = useState<string | null>(null);
  const [previewCard, setPreviewCard] = useState<CharacterCardData | null>(null);

  const isUnitCompleted = (u: Unit) =>
    u.lessons.every((l) => progress.completedLessons.includes(l.id)) &&
    progress.completedProjects.includes(u.projectId);

  const isUnitUnlocked = (unitIdx: number) =>
    unitIdx === 0 || isUnitCompleted(ALL_UNITS[unitIdx - 1]);

  const showLockToast = (unitNum: number) => {
    sound.playWrong();
    setLockNotice(`Selesaikan semua level & proyek di Unit ${unitNum - 1} untuk membuka Unit ${unitNum}!`);
    setTimeout(() => setLockNotice(null), 2600);
  };

  const nextLessonId = useMemo(() => {
    for (const u of ALL_UNITS) {
      for (const l of u.lessons) {
        if (!progress.completedLessons.includes(l.id)) return l.id;
      }
    }
    return null;
  }, [progress.completedLessons]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    document.documentElement.classList.toggle('dark', progress.darkMode);
  }, [progress]);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const totalLessons = useMemo(() => getTotalLessonsCount(), []);
  const masteryPct = Math.round(
    ((progress.completedLessons.length + progress.completedProjects.length) /
      (totalLessons + ALL_PROJECTS.length)) *
      100
  );

  const handleInstallPwa = async () => {
    sound.playTap();
    if (!installPrompt) return;
    await installPrompt.prompt();
    const res = await installPrompt.userChoice;
    if (res.outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  const handleCompleteLesson = (xpEarned: number) => {
    if (!activeLesson) return;
    const lessonId = activeLesson.lesson.id;
    const stickerId = activeLesson.sticker.id;
    setProgress((prev) => {
      const prevStickers = prev.collectedStickers || {};
      return {
        ...prev,
        xp: prev.xp + xpEarned,
        dailyXp: prev.dailyXp + xpEarned,
        completedLessons: prev.completedLessons.includes(lessonId)
          ? prev.completedLessons
          : [...prev.completedLessons, lessonId],
        collectedStickers: {
          ...prevStickers,
          [stickerId]: (prevStickers[stickerId] || 0) + 1,
        },
      };
    });
    setActiveLesson(null);
  };

  const handleLoseHeart = () => {
    sound.playHeartLost();
    setProgress((prev) => ({
      ...prev,
      hearts: Math.max(1, prev.hearts - 1),
    }));
  };

  const handleSaveProjectCode = (projectId: string, code: string) => {
    setProgress((prev) => ({
      ...prev,
      savedProjectCode: { ...prev.savedProjectCode, [projectId]: code },
    }));
  };

  const handleCompleteProject = (projectId: string, xpEarned: number) => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + xpEarned,
      dailyXp: prev.dailyXp + xpEarned,
      completedProjects: prev.completedProjects.includes(projectId)
        ? prev.completedProjects
        : [...prev.completedProjects, projectId],
    }));
  };

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'Semua') return ALL_PROJECTS;
    return ALL_PROJECTS.filter((p) => p.difficulty === projectFilter);
  }, [projectFilter]);

  return (
    <div className="app-shell flex flex-col bg-(--bg-app) text-(--text-main)">
      {/* Top Sticky HUD */}
      <header className="sticky top-0 z-30 bg-(--bg-app)/90 backdrop-blur-md border-b border-(--border-card)">
        <div className="max-w-2xl mx-auto px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-(--laravel-red) text-white flex items-center justify-center font-black text-base shadow-xs">
              L
            </div>
            <span className="font-black text-base tracking-tight hidden sm:inline">
              Laravel<span className="text-(--laravel-red)">Quest</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4 text-xs sm:text-sm font-extrabold">
            <div className="flex items-center gap-1 text-orange-500" title="Streak Harian">
              <Flame className="w-4 h-4 fill-orange-500" />
              <span>{progress.streak}</span>
            </div>
            <div className="flex items-center gap-1 text-amber-500" title="Total XP">
              <Zap className="w-4 h-4 fill-amber-500" />
              <span>{progress.xp}</span>
            </div>
            <button
              onClick={() => {
                if (progress.hearts < progress.maxHearts) {
                  sound.playCorrect(1);
                  setProgress((p) => ({ ...p, hearts: p.maxHearts }));
                } else {
                  sound.playTap();
                }
              }}
              className="flex items-center gap-1 text-rose-500 px-2 py-1 rounded-xl hover:bg-rose-500/10 transition"
              title={progress.hearts < progress.maxHearts ? 'Ketuk untuk isi ulang nyawa!' : 'Nyawa Penuh'}
            >
              <Heart className="w-4 h-4 fill-rose-500" />
              <span>{progress.hearts}</span>
            </button>

            {installPrompt && (
              <button
                onClick={handleInstallPwa}
                className="px-2.5 py-1 rounded-xl bg-(--laravel-red) text-white text-xs font-extrabold flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Install</span>
              </button>
            )}

            <button
              onClick={() => setMuted(sound.toggleMute())}
              className="p-1.5 rounded-xl bg-(--bg-subtle) border border-(--border-card) text-(--text-muted)"
              aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() => {
                sound.playTap();
                setProgress((p) => ({ ...p, darkMode: !p.darkMode }));
              }}
              className="p-1.5 rounded-xl bg-(--bg-subtle) border border-(--border-card) text-(--text-muted)"
              aria-label="Ganti tema"
            >
              {progress.darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 pt-4 pb-28">
        {tab === 'learn' && (
          <div className="space-y-8">
            {/* Hero / Daily Goal Banner with Interactive Mascot */}
            <div className="rounded-3xl border border-(--border-card) bg-(--bg-card) p-4 space-y-3 shadow-xs">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    sound.playCorrect(2);
                    setTipIdx((i) => (i + 1) % MASCOT_TIPS.length);
                    setMascotHappy(true);
                    setTimeout(() => setMascotHappy(false), 600);
                  }}
                  className="shrink-0 cursor-pointer active:scale-95 transition-transform"
                  aria-label="Ketuk maskot Lary"
                >
                  <Mascot mood={mascotHappy ? 'happy' : 'idle'} size={66} />
                </button>
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h1 className="font-black text-sm sm:text-base truncate">
                      Misi Laravel 13 — Persiapan TA
                    </h1>
                    <span className="text-xs font-extrabold text-emerald-500 shrink-0">
                      {masteryPct}% Selesai
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-(--bg-subtle) border border-(--border-card) overflow-hidden p-0.5">
                    <motion.div
                      className="h-full rounded-full bg-(--duo-green)"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, Math.round((progress.dailyXp / progress.dailyGoal) * 100))}%` }}
                      transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                    />
                  </div>
                  <div className="text-[11px] font-bold text-(--text-muted) flex justify-between">
                    <span>Target Harian: {progress.dailyXp}/{progress.dailyGoal} XP</span>
                    <span>{ALL_UNITS.length} Unit • {totalLessons} Level • {THOUSAND_QUESTION_POOL.length}+ Soal</span>
                  </div>
                </div>
              </div>

              {/* Interactive Speech Bubble Tip */}
              <motion.div
                key={tipIdx}
                initial={{ opacity: 0, transform: 'translateY(4px)' }}
                animate={{ opacity: 1, transform: 'translateY(0px)' }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-(--bg-subtle) border border-(--border-card) px-3.5 py-2 text-xs font-semibold text-(--text-main)"
              >
                🦉 <span className="font-extrabold text-(--laravel-red)">Lary:</span> {MASCOT_TIPS[tipIdx]}
              </motion.div>
            </div>

            {/* Winding Duolingo Path per Unit (unit yang belum terbuka disembunyikan) */}
            {ALL_UNITS.map((unit, unitIdx) => {
              const unlocked = isUnitUnlocked(unitIdx);
              if (!unlocked) return null;
              const unitProject = getProjectById(unit.projectId);
              const projectDone = unitProject && progress.completedProjects.includes(unitProject.id);

              return (
                <section id={unit.id} key={unit.id} className="space-y-6 scroll-mt-16">
                  {/* Unit Header Banner */}
                  <div
                    className={`rounded-3xl p-4 text-white flex items-center justify-between gap-3 shadow-md transition ${
                      !unlocked ? 'grayscale opacity-75' : ''
                    }`}
                    style={{
                      backgroundColor: unlocked ? unit.color : '#64748b',
                      boxShadow: `0 5px 0 ${unlocked ? unit.shadowColor : '#475569'}`,
                    }}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider opacity-90">
                        <span>Unit {unit.number}</span>
                        {!unlocked && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/25 text-[10px]">
                            <Lock className="w-3 h-3" /> Selesaikan Unit {unit.number - 1}
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg font-black leading-tight">{unit.title}</h2>
                      <p className="text-xs opacity-90 mt-0.5 line-clamp-2">{unit.description}</p>
                    </div>
                    <button
                      onClick={() => {
                        sound.playTap();
                        setGuidebookUnit(unit);
                      }}
                      className="btn-3d shrink-0 px-3 py-2.5 rounded-2xl bg-black/15 hover:bg-black/25 border border-white/25 flex items-center gap-1.5 text-xs font-extrabold"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Panduan</span>
                    </button>
                  </div>

                  {/* Winding Path Nodes */}
                  <div className="flex flex-col items-center gap-6 py-2 relative">
                    <div className="absolute top-6 bottom-12 left-1/2 -translate-x-1/2 w-1 border-l-4 border-dashed border-(--border-card) pointer-events-none" />
                    {unit.lessons.map((lesson, idx) => {
                      const done = progress.completedLessons.includes(lesson.id);
                      const isCurrent = unlocked && lesson.id === nextLessonId;
                      const offset = idx % 2 === 0 ? -36 : 36;

                      return (
                        <div
                          key={lesson.id}
                          style={{ transform: `translateX(${offset}px)` }}
                          className="flex flex-col items-center gap-1.5 relative z-10"
                        >
                          {isCurrent && (
                            <motion.div
                              animate={{ transform: ['translateY(0px)', 'translateY(-5px)', 'translateY(0px)'] }}
                              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                              className="px-3 py-1 rounded-xl bg-(--bg-card) border-2 border-(--border-card) text-xs font-black tracking-wide shadow-md mb-1"
                              style={{ color: unit.color }}
                            >
                              MULAI!
                            </motion.div>
                          )}
                          <button
                            onClick={() => {
                              if (!unlocked) {
                                showLockToast(unit.number);
                                return;
                              }
                              sound.playTap();
                              setActiveLesson({ lesson, color: unit.color, sticker: rollRandomSticker() });
                            }}
                            style={{
                              backgroundColor: !unlocked ? '#94a3b8' : done ? '#ffc800' : unit.color,
                              boxShadow: `0 6px 0 ${!unlocked ? '#64748b' : done ? '#d9a300' : unit.shadowColor}`,
                            }}
                            className={`btn-3d w-18 h-18 rounded-full border-4 border-(--bg-app) flex items-center justify-center text-white relative ${
                              !unlocked ? 'opacity-65 cursor-not-allowed' : ''
                            }`}
                            aria-label={lesson.title}
                          >
                            {!unlocked ? (
                              <Lock className="w-6 h-6" />
                            ) : (
                              <span className="text-2xl font-black leading-none">{idx + 1}</span>
                            )}
                            {unlocked && done && (
                              <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-emerald-500 border-2 border-(--bg-app) flex items-center justify-center text-white shadow-xs">
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                              </span>
                            )}
                            {unlocked && !done && (
                              <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-(--bg-card) text-(--text-main) border border-(--border-card) text-[10px] font-black shadow-xs">
                                +{lesson.xpReward}
                              </span>
                            )}
                          </button>
                          <span className={`text-xs font-extrabold text-center max-w-36 leading-tight ${!unlocked ? 'text-(--text-muted)' : ''}`}>
                            {lesson.title}
                          </span>
                        </div>
                      );
                    })}

                    {/* Boss Coding Project Node */}
                    {unitProject && (
                      <div className="flex flex-col items-center gap-1.5 pt-1 relative z-10">
                        <button
                          onClick={() => {
                            if (!unlocked) {
                              showLockToast(unit.number);
                              return;
                            }
                            sound.playTap();
                            setActiveProject(unitProject);
                          }}
                          className={`btn-3d w-20 h-20 rounded-3xl border-4 border-(--bg-app) flex flex-col items-center justify-center text-white relative ${
                            !unlocked
                              ? 'bg-slate-400 shadow-[0_6px_0_#64748b] opacity-65 cursor-not-allowed'
                              : projectDone
                              ? 'bg-amber-400 shadow-[0_6px_0_#d97706]'
                              : 'bg-slate-900 dark:bg-slate-800 shadow-[0_6px_0_#020617]'
                          }`}
                        >
                          {!unlocked ? <Lock className="w-6 h-6" /> : <Code2 className="w-7 h-7" />}
                          <span className="text-[10px] font-black uppercase mt-0.5">Proyek</span>
                          {unlocked && projectDone && (
                            <Star className="w-4 h-4 fill-white absolute -top-2 -right-2 text-amber-500" />
                          )}
                        </button>
                        <span className={`text-xs font-black text-center max-w-44 ${unlocked ? 'text-(--laravel-red)' : 'text-(--text-muted)'}`}>
                          {unitProject.title}
                        </span>
                      </div>
                    )}
                  </div>
                </section>
              );
            })}

            {/* Next Locked Unit Teaser */}
            {(() => {
              const nextLocked = ALL_UNITS.find((_, idx) => !isUnitUnlocked(idx));
              if (!nextLocked) return null;
              return (
                <div
                  onClick={() => showLockToast(nextLocked.number)}
                  className="rounded-3xl border-2 border-dashed border-(--border-card) bg-(--bg-subtle) p-5 text-center space-y-1.5 cursor-pointer hover:opacity-90 transition"
                >
                  <div className="w-10 h-10 rounded-2xl bg-(--bg-card) border border-(--border-card) flex items-center justify-center mx-auto text-(--text-muted)">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div className="text-xs font-black uppercase tracking-wider text-(--text-muted)">
                    Unit {nextLocked.number} Masih Tersembunyi
                  </div>
                  <p className="text-xs text-(--text-muted)">
                    Selesaikan semua level & proyek di <b>Unit {nextLocked.number - 1}</b> untuk membuka Unit {nextLocked.number}.
                  </p>
                </div>
              );
            })()}
          </div>
        )}

        {tab === 'projects' && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h1 className="text-2xl font-black tracking-tight">Lab Proyek Ngoding</h1>
              <p className="text-xs sm:text-sm text-(--text-muted)">
                Tulis kode Laravel asli dan jalankan langsung di tempat (in-browser sandbox + automated tests).
              </p>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1 code-scroll">
              {['Semua', 'Pemula', 'Menengah', 'Mahir', 'Tugas Akhir'].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => {
                    sound.playTap();
                    setProjectFilter(lvl);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition shrink-0 ${
                    projectFilter === lvl
                      ? 'bg-(--laravel-red) text-white border-(--laravel-red)'
                      : 'bg-(--bg-card) border-(--border-card) text-(--text-muted)'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {filteredProjects.map((proj) => {
                const done = progress.completedProjects.includes(proj.id);
                return (
                  <div
                    key={proj.id}
                    className="rounded-2xl border border-(--border-card) bg-(--bg-card) p-4 flex items-center justify-between gap-3 shadow-xs"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-500">
                          {proj.difficulty}
                        </span>
                        <span className="text-[11px] font-extrabold text-amber-500">
                          +{proj.xpReward} XP
                        </span>
                        {done && (
                          <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500">
                            Lulus
                          </span>
                        )}
                      </div>
                      <h3 className="font-extrabold text-sm sm:text-base">{proj.title}</h3>
                      <p className="text-xs text-(--text-muted) line-clamp-2">{proj.description}</p>
                    </div>

                    <button
                      onClick={() => {
                        sound.playTap();
                        setActiveProject(proj);
                      }}
                      className="btn-3d shrink-0 px-3.5 py-2.5 rounded-2xl bg-(--duo-green) text-white font-extrabold text-xs flex items-center gap-1.5 shadow-[0_4px_0_var(--duo-green-dark)]"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      Ngoding
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'cards' && (
          <div className="space-y-5">
            <div className="rounded-3xl bg-gradient-to-br from-rose-500 via-orange-500 to-amber-500 p-5 text-white text-center space-y-1.5 shadow-md">
              <Sparkles className="w-9 h-9 mx-auto" />
              <h1 className="text-xl font-black">Koleksi Kartu & Stiker</h1>
              <p className="text-xs opacity-90">
                Kartu terbuka tiap naik level, dan Stiker acak bertingkat (Common → Legendary) didapat setiap menyelesaikan level!
              </p>
            </div>

            {/* Sub-tab Switcher */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-(--bg-subtle) border border-(--border-card)">
              <button
                onClick={() => {
                  sound.playTap();
                  setCollectionTab('cards');
                }}
                className={`py-2 rounded-xl text-xs font-black transition ${
                  collectionTab === 'cards'
                    ? 'bg-(--bg-card) text-(--laravel-red) shadow-xs'
                    : 'text-(--text-muted)'
                }`}
              >
                Kartu ({Math.min(CHARACTER_CARDS.length, progress.completedLessons.length)}/{CHARACTER_CARDS.length})
              </button>
              <button
                onClick={() => {
                  sound.playTap();
                  setCollectionTab('stickers');
                }}
                className={`py-2 rounded-xl text-xs font-black transition ${
                  collectionTab === 'stickers'
                    ? 'bg-(--bg-card) text-amber-500 shadow-xs'
                    : 'text-(--text-muted)'
                }`}
              >
                Stiker ({Object.keys(progress.collectedStickers || {}).length}/{STICKERS.length})
              </button>
            </div>

            {collectionTab === 'cards' ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {CHARACTER_CARDS.map((card, cIdx) => {
                  const isUnlockedCard = cIdx < progress.completedLessons.length;
                  if (!isUnlockedCard) {
                    return (
                      <div
                        key={card.id}
                        className="rounded-2xl border-2 border-dashed border-(--border-card) bg-(--bg-subtle) p-4 flex flex-col items-center justify-center gap-2 text-(--text-muted) min-h-36"
                      >
                        <Lock className="w-6 h-6 opacity-60" />
                        <span className="text-xs font-black">Buka di Level {cIdx + 1}</span>
                      </div>
                    );
                  }
                  return (
                    <CharacterCard
                      key={card.id}
                      card={card}
                      compact
                      onClick={() => {
                        sound.playTap();
                        setPreviewCard(card);
                      }}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {STICKERS.map((sticker) => {
                  const count = progress.collectedStickers?.[sticker.id] || 0;
                  if (count === 0) {
                    return (
                      <div
                        key={sticker.id}
                        className="rounded-3xl border-2 border-dashed border-(--border-card) bg-(--bg-subtle) p-4 flex flex-col items-center justify-center gap-1.5 text-(--text-muted) min-h-36 text-center"
                      >
                        <Lock className="w-5 h-5 opacity-55" />
                        <span className="text-[10px] font-black uppercase">{sticker.rarity}</span>
                        <span className="text-[11px] font-bold">Belum didapat</span>
                      </div>
                    );
                  }
                  return <StickerBadge key={sticker.id} sticker={sticker} count={count} />;
                })}
              </div>
            )}
          </div>
        )}

        {tab === 'profile' && (
          <div className="space-y-5">
            <div className="rounded-3xl border border-(--border-card) bg-(--bg-card) p-5 flex items-center gap-4">
              <Mascot mood="happy" size={72} />
              <div>
                <h1 className="text-xl font-black">Pejuang Tugas Akhir</h1>
                <p className="text-xs text-(--text-muted)">
                  Kurikulum Lengkap Dokumentasi Laravel 13.x
                </p>
                <div className="flex items-center gap-3 mt-2 text-xs font-extrabold">
                  <span className="text-amber-500">{progress.xp} XP</span>
                  <span>•</span>
                  <span className="text-emerald-500">{progress.completedLessons.length}/{totalLessons} Materi</span>
                  <span>•</span>
                  <span className="text-rose-500">{progress.completedProjects.length}/{ALL_PROJECTS.length} Proyek</span>
                </div>
              </div>
            </div>

            {/* PWA Install Info */}
            <div className="rounded-2xl border border-(--border-card) bg-(--bg-subtle) p-4 space-y-2">
              <div className="flex items-center gap-2 font-extrabold text-sm">
                <Sparkles className="w-4 h-4 text-(--laravel-red)" />
                <span>Install ke HP (PWA Offline)</span>
              </div>
              <p className="text-xs text-(--text-muted) leading-relaxed">
                Aplikasi ini sudah mendukung PWA. Di Android Chrome ketuk menu <b>"Install app / Tambahkan ke layar utama"</b>. Di iPhone Safari ketuk tombol <b>Share → Add to Home Screen</b>.
              </p>
              {installPrompt && (
                <button
                  onClick={handleInstallPwa}
                  className="btn-3d px-4 py-2 rounded-xl bg-(--laravel-red) text-white font-extrabold text-xs inline-flex items-center gap-1.5 shadow-[0_3px_0_var(--laravel-red-dark)]"
                >
                  <Download className="w-4 h-4" /> Install Sekarang
                </button>
              )}
            </div>

            {/* Koleksi Kartu Karakter */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-black text-base flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  Koleksi Kartu Karakter ({Math.min(CHARACTER_CARDS.length, progress.completedLessons.length)}/{CHARACTER_CARDS.length})
                </h2>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {CHARACTER_CARDS.map((card, cIdx) => {
                  const isUnlockedCard = cIdx < progress.completedLessons.length;
                  if (!isUnlockedCard) {
                    return (
                      <div
                        key={card.id}
                        className="rounded-2xl border-2 border-dashed border-(--border-card) bg-(--bg-subtle) p-3 flex flex-col items-center justify-center gap-1.5 text-(--text-muted) min-h-28"
                      >
                        <Lock className="w-5 h-5 opacity-60" />
                        <span className="text-[10px] font-black">Level {cIdx + 1}</span>
                      </div>
                    );
                  }
                  return (
                    <CharacterCard
                      key={card.id}
                      card={card}
                      compact
                      onClick={() => {
                        sound.playTap();
                        setPreviewCard(card);
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Checklist Dokumentasi Laravel 13 */}
            <div className="space-y-3">
              <h2 className="font-black text-base flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-(--laravel-red)" />
                Peta Penguasaan Dokumentasi Laravel 13
              </h2>
              <div className="space-y-2">
                {ALL_UNITS.map((u) => {
                  const doneCount = u.lessons.filter((l) =>
                    progress.completedLessons.includes(l.id)
                  ).length;
                  const projDone = progress.completedProjects.includes(u.projectId);
                  const allDone = doneCount === u.lessons.length && projDone;
                  return (
                    <div
                      key={u.id}
                      className="rounded-2xl border border-(--border-card) bg-(--bg-card) p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="font-extrabold text-sm truncate">
                          Unit {u.number}: {u.title}
                        </div>
                        <div className="text-[11px] text-(--text-muted) truncate">
                          {u.docsChapters.join(' • ')}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 text-xs font-black px-2.5 py-1 rounded-full ${
                          allDone
                            ? 'bg-emerald-500/15 text-emerald-500'
                            : 'bg-(--bg-subtle) text-(--text-muted)'
                        }`}
                      >
                        {doneCount}/{u.lessons.length} + {projDone ? '1' : '0'}/1
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Mobile Navigation */}
      <nav className="fixed bottom-0 inset-x-0 z-30 bg-(--bg-app)/95 backdrop-blur-md border-t border-(--border-card) pb-[env(safe-area-inset-bottom,0px)]">
        <div className="max-w-2xl mx-auto grid grid-cols-4 py-1.5">
          {(
            [
              { id: 'learn', label: 'Belajar', icon: BookOpen },
              { id: 'projects', label: 'Proyek', icon: Code2 },
              { id: 'cards', label: 'Kartu', icon: Sparkles },
              { id: 'profile', label: 'Profil & TA', icon: User },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  sound.playTap();
                  setTab(item.id);
                }}
                className={`flex flex-col items-center justify-center py-1.5 gap-0.5 text-[11px] font-extrabold transition-colors ${
                  active ? 'text-(--laravel-red)' : 'text-(--text-muted)'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'scale-110' : ''} transition-transform`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Lock Toast Notification */}
      {lockNotice && (
        <motion.div
          initial={{ opacity: 0, transform: 'translateY(16px)' }}
          animate={{ opacity: 1, transform: 'translateY(0px)' }}
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 max-w-sm w-[90%] rounded-2xl bg-slate-900 text-white px-4 py-3 text-xs font-extrabold shadow-xl flex items-center gap-2.5 border border-slate-700"
        >
          <Lock className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{lockNotice}</span>
        </motion.div>
      )}

      {/* Modals */}
      <GuidebookModal unit={guidebookUnit} onClose={() => setGuidebookUnit(null)} />

      {activeLesson && (
        <LessonPlayer
          lesson={activeLesson.lesson}
          unitColor={activeLesson.color}
          hearts={progress.hearts}
          rewardCard={getCardForLevel(progress.completedLessons.length + 1)}
          rewardSticker={activeLesson.sticker}
          onLoseHeart={handleLoseHeart}
          onComplete={handleCompleteLesson}
          onClose={() => setActiveLesson(null)}
        />
      )}

      {/* Full Card Preview Modal */}
      {previewCard && (
        <div
          onClick={() => setPreviewCard(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-xs space-y-3">
            <CharacterCard card={previewCard} />
            <button
              onClick={() => {
                sound.playTap();
                setPreviewCard(null);
              }}
              className="btn-3d w-full py-3 rounded-2xl bg-white text-slate-900 font-extrabold text-sm shadow-lg"
            >
              Tutup Kartu
            </button>
          </div>
        </div>
      )}

      {activeProject && (
        <ProjectRunnerModal
          project={activeProject}
          savedCode={progress.savedProjectCode[activeProject.id]}
          isCompleted={progress.completedProjects.includes(activeProject.id)}
          onSaveCode={handleSaveProjectCode}
          onCompleteProject={handleCompleteProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </div>
  );
}
