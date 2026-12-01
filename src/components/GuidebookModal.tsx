import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Copy, Check, Lightbulb, X } from 'lucide-react';
import { useState } from 'react';
import type { Unit } from '../types/game';
import { sound } from '../lib/sound';

interface GuidebookModalProps {
  unit: Unit | null;
  onClose: () => void;
}

export function GuidebookModal({ unit, onClose }: GuidebookModalProps) {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = (code: string, idx: number) => {
    sound.playTap();
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  return (
    <AnimatePresence>
      {unit && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, transform: 'translateY(40px) scale(0.97)' }}
            animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
            exit={{ opacity: 0, transform: 'translateY(40px) scale(0.97)' }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[88dvh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-(--bg-card) border border-(--border-card) shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div
              className="p-5 text-white flex items-center justify-between shrink-0"
              style={{ backgroundColor: unit.color }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider opacity-85">
                    Guidebook Unit {unit.number}
                  </div>
                  <h2 className="text-lg font-extrabold leading-tight">{unit.title}</h2>
                </div>
              </div>
              <button
                onClick={() => {
                  sound.playTap();
                  onClose();
                }}
                className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 overflow-y-auto space-y-5">
              <div className="flex flex-wrap gap-1.5">
                {unit.docsChapters.map((ch) => (
                  <span
                    key={ch}
                    className="text-xs font-bold px-2.5 py-1 rounded-full bg-(--bg-subtle) border border-(--border-card) text-(--text-muted)"
                  >
                    {ch}
                  </span>
                ))}
              </div>

              {unit.guidebook.map((sec, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-(--border-card) bg-(--bg-subtle) p-4 space-y-3"
                >
                  <h3 className="font-extrabold text-base">{sec.heading}</h3>
                  <p className="text-sm leading-relaxed text-(--text-muted)">{sec.body}</p>

                  {sec.code && (
                    <div className="relative rounded-xl bg-slate-900 text-slate-100 p-3.5 text-xs font-mono overflow-x-auto code-scroll">
                      <button
                        onClick={() => handleCopy(sec.code!, idx)}
                        className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                        title="Salin kode"
                      >
                        {copiedIdx === idx ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <pre className="pr-8 whitespace-pre">{sec.code}</pre>
                    </div>
                  )}

                  {sec.tip && (
                    <div className="flex items-start gap-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 p-3 text-xs text-amber-700 dark:text-amber-300">
                      <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                      <span>{sec.tip}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
