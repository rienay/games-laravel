import { motion } from 'motion/react';
import { AlertCircle, Zap, Sparkles } from 'lucide-react';
import type { CharacterCardData } from '../data/cards';

interface CharacterCardProps {
  card: CharacterCardData;
  compact?: boolean;
  onClick?: () => void;
}

function CuteCharacterIllustration({ species, accent }: { species: CharacterCardData['species']; accent: string }) {
  const palette: Record<CharacterCardData['species'], { body: string; belly: string; ear: string }> = {
    cat: { body: '#ff4b4b', belly: '#fff1f2', ear: '#e11d48' },
    fox: { body: '#f97316', belly: '#fff7ed', ear: '#1e293b' },
    bunny: { body: '#fb923c', belly: '#fffbeb', ear: '#fed7aa' },
    turtle: { body: '#a855f7', belly: '#f3e8ff', ear: '#7e22ce' },
    beaver: { body: '#10b981', belly: '#ecfdf5', ear: '#047857' },
    panda: { body: '#ef4444', belly: '#ffffff', ear: '#1f2937' },
    shiba: { body: '#f59e0b', belly: '#fef3c7', ear: '#b45309' },
    bee: { body: '#eab308', belly: '#1e293b', ear: '#38bdf8' },
    octopus: { body: '#ec4899', belly: '#fdf2f8', ear: '#be185d' },
    owl: { body: '#8b5cf6', belly: '#ede9fe', ear: '#6d28d9' },
    robot: { body: '#3b82f6', belly: '#dbeafe', ear: '#f59e0b' },
    dragon: { body: '#6366f1', belly: '#e0e7ff', ear: '#fbbf24' },
  };
  const p = palette[species];

  return (
    <svg viewBox="0 0 140 130" className="w-full h-full drop-shadow-md">
      {/* Ears / Horns / Antenna */}
      {species === 'bunny' ? (
        <>
          <ellipse cx="48" cy="26" rx="10" ry="24" transform="rotate(-10 48 26)" fill={p.body} />
          <ellipse cx="92" cy="26" rx="10" ry="24" transform="rotate(10 92 26)" fill={p.body} />
          <ellipse cx="48" cy="26" rx="5" ry="16" transform="rotate(-10 48 26)" fill={p.ear} />
          <ellipse cx="92" cy="26" rx="5" ry="16" transform="rotate(10 92 26)" fill={p.ear} />
        </>
      ) : species === 'robot' ? (
        <>
          <line x1="70" y1="12" x2="70" y2="28" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <circle cx="70" cy="10" r="7" fill={p.ear} />
        </>
      ) : (
        <>
          <polygon points="34,42 46,16 60,36" fill={p.body} />
          <polygon points="106,42 94,16 80,36" fill={p.body} />
          <polygon points="39,38 47,22 55,35" fill={p.ear} />
          <polygon points="101,38 93,22 85,35" fill={p.ear} />
        </>
      )}

      {/* Cute Chubby Body */}
      <ellipse cx="70" cy="74" rx="42" ry="40" fill={p.body} />
      <ellipse cx="70" cy="84" rx="28" ry="26" fill={p.belly} />

      {/* Little Paws / Wings */}
      <ellipse cx="30" cy="78" rx="10" ry="15" transform="rotate(20 30 78)" fill={p.body} />
      <ellipse cx="110" cy="78" rx="10" ry="15" transform="rotate(-20 110 78)" fill={p.body} />
      <ellipse cx="52" cy="112" rx="10" ry="7" fill={accent} />
      <ellipse cx="88" cy="112" rx="10" ry="7" fill={accent} />

      {/* Big Kawaii Eyes */}
      <circle cx="53" cy="62" r="11" fill="#1e293b" />
      <circle cx="87" cy="62" r="11" fill="#1e293b" />
      <circle cx="56" cy="58" r="4.5" fill="#ffffff" />
      <circle cx="90" cy="58" r="4.5" fill="#ffffff" />
      <circle cx="50" cy="66" r="2" fill="#ffffff" />
      <circle cx="84" cy="66" r="2" fill="#ffffff" />

      {/* Blush */}
      <ellipse cx="38" cy="72" rx="6" ry="3.5" fill="#fda4af" opacity="0.85" />
      <ellipse cx="102" cy="72" rx="6" ry="3.5" fill="#fda4af" opacity="0.85" />

      {/* Happy Mouth */}
      <path d="M62 72 Q70 81 78 72" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function CharacterCard({ card, compact = false, onClick }: CharacterCardProps) {
  if (compact) {
    return (
      <button
        type="button"
        onClick={onClick}
        style={{ borderColor: card.borderColor }}
        className={`btn-3d rounded-2xl border-4 bg-gradient-to-b ${card.bgGradient} p-2.5 text-slate-900 text-left flex flex-col items-center gap-1.5 shadow-md`}
      >
        <div className="w-16 h-16">
          <CuteCharacterIllustration species={card.species} accent={card.badgeColor} />
        </div>
        <span
          style={{ backgroundColor: card.badgeColor }}
          className="px-2.5 py-0.5 rounded-lg text-[11px] font-black text-white tracking-wide"
        >
          {card.name}
        </span>
        <span className="text-[10px] font-bold text-slate-700 text-center line-clamp-1">
          {card.strength}
        </span>
      </button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, transform: 'scale(0.88) rotateY(25deg)' }}
      animate={{ opacity: 1, transform: 'scale(1) rotateY(0deg)' }}
      transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
      style={{ borderColor: card.borderColor }}
      className="w-full max-w-xs mx-auto rounded-3xl border-[7px] bg-white shadow-2xl overflow-hidden text-slate-900 select-none"
    >
      {/* Top Illustration Area */}
      <div className={`relative bg-gradient-to-br ${card.bgGradient} p-4 pb-6 overflow-hidden`}>
        {/* Sunburst rays */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background:
              'repeating-conic-gradient(from 0deg at 50% 55%, rgba(255,255,255,0.8) 0deg 12deg, transparent 12deg 24deg)',
          }}
        />

        {/* Top-left Catchphrase Pill */}
        <div className="relative z-10 inline-block bg-white/95 border border-slate-200 rounded-xl px-3 py-1 text-[11px] font-extrabold text-slate-800 shadow-xs mb-2">
          {card.catchphrase}
        </div>

        {/* Character */}
        <motion.div
          animate={{ transform: ['translateY(0px)', 'translateY(-6px)', 'translateY(0px)'] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 w-36 h-32 mx-auto"
        >
          <CuteCharacterIllustration species={card.species} accent={card.badgeColor} />
        </motion.div>

        {/* Name Badge */}
        <div
          style={{ backgroundColor: card.badgeColor }}
          className="absolute right-3 bottom-2.5 z-10 px-3.5 py-1 rounded-xl border-2 border-white text-white font-black text-base tracking-wider shadow-md"
        >
          {card.name}
        </div>
      </div>

      {/* Bottom Stats Table */}
      <div className="bg-slate-50 divide-y divide-slate-200 text-xs">
        <div className="p-3 space-y-0.5">
          <div className="flex items-center gap-1.5 font-black text-[10px] tracking-wider uppercase text-slate-500">
            <AlertCircle className="w-3.5 h-3.5 text-emerald-500" />
            <span>Fun Fact</span>
          </div>
          <p className="font-bold text-slate-800 leading-snug">{card.funFact}</p>
        </div>

        <div className="px-3 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-black text-[10px] tracking-wider uppercase text-slate-500">
            <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>Strength</span>
          </div>
          <span
            style={{ backgroundColor: card.strengthBg }}
            className="px-2.5 py-0.5 rounded-full font-black text-[11px] text-slate-900 shadow-xs"
          >
            {card.strength}
          </span>
        </div>

        <div className="px-3 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-black text-[10px] tracking-wider uppercase text-slate-500">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            <span>Signature Move</span>
          </div>
          <span className="font-mono font-bold text-[11px] text-slate-800">{card.signatureMove}</span>
        </div>
      </div>
    </motion.div>
  );
}
