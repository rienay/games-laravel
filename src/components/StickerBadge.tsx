import { motion } from 'motion/react';
import { RARITY_STYLES, type StickerData } from '../data/stickers';

interface StickerBadgeProps {
  sticker: StickerData;
  count?: number;
  reveal?: boolean;
}

export function StickerBadge({ sticker, count, reveal = false }: StickerBadgeProps) {
  const style = RARITY_STYLES[sticker.rarity];

  return (
    <motion.div
      initial={reveal ? { opacity: 0, transform: 'scale(0.6) rotate(-10deg)' } : false}
      animate={reveal ? { opacity: 1, transform: 'scale(1) rotate(-2deg)' } : undefined}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      style={{ borderColor: style.border }}
      className={`relative rounded-3xl border-4 bg-gradient-to-br ${style.bg} p-3.5 shadow-lg flex flex-col items-center text-center gap-1.5 select-none`}
    >
      {/* Rarity Pill */}
      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${style.badge}`}>
        {style.label}
      </span>

      {/* Sticker Emoji Art with white die-cut ring */}
      <div className="w-16 h-16 rounded-2xl bg-white border-2 border-slate-200 shadow-sm flex items-center justify-center text-4xl my-0.5">
        {sticker.emoji}
      </div>

      <div className={`font-black text-xs sm:text-sm leading-tight ${style.text}`}>
        {sticker.name}
      </div>
      <div className="font-mono text-[10px] font-bold text-slate-600 bg-white/80 px-2 py-0.5 rounded-lg">
        {sticker.caption}
      </div>

      {count && count > 1 && (
        <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-black shadow-md">
          x{count}
        </span>
      )}
    </motion.div>
  );
}
