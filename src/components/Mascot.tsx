import { motion } from 'motion/react';

interface MascotProps {
  mood?: 'idle' | 'happy' | 'sad' | 'coding';
  size?: number;
}

export function Mascot({ mood = 'idle', size = 64 }: MascotProps) {
  const eyeColor = mood === 'sad' ? '#475569' : '#1e293b';

  return (
    <motion.div
      animate={
        mood === 'happy'
          ? { transform: ['translateY(0px) scale(1)', 'translateY(-8px) scale(1.06)', 'translateY(0px) scale(1)'] }
          : mood === 'sad'
          ? { transform: ['translateX(0px)', 'translateX(-4px)', 'translateX(4px)', 'translateX(0px)'] }
          : { transform: ['translateY(0px)', 'translateY(-4px)', 'translateY(0px)'] }
      }
      transition={{
        duration: mood === 'idle' ? 2.6 : 0.45,
        repeat: mood === 'idle' ? Infinity : 0,
        ease: 'easeInOut',
      }}
      style={{ width: size, height: size }}
      className="shrink-0 select-none"
    >
      <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
        {/* Body */}
        <circle cx="60" cy="64" r="46" fill="#FF2D20" />
        <ellipse cx="60" cy="76" rx="31" ry="27" fill="#FFF2ED" />

        {/* Graduation / Artisan Cap */}
        <polygon points="28,28 60,12 92,28 60,40" fill="#FBBF24" />
        <rect x="42" y="34" width="36" height="8" rx="4" fill="#F59E0B" />

        {/* Eyes */}
        {mood === 'happy' ? (
          <>
            <path d="M36 56 Q44 47 52 56" stroke={eyeColor} strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M68 56 Q76 47 84 56" stroke={eyeColor} strokeWidth="4.5" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            <circle cx="44" cy="54" r="10.5" fill="#ffffff" />
            <circle cx="76" cy="54" r="10.5" fill="#ffffff" />
            <circle cx="45" cy="54" r="6" fill={eyeColor} />
            <circle cx="77" cy="54" r="6" fill={eyeColor} />
            <circle cx="47" cy="51" r="2.2" fill="#ffffff" />
            <circle cx="79" cy="51" r="2.2" fill="#ffffff" />
          </>
        )}

        {/* Beak */}
        <polygon points="60,58 53,68 67,68" fill="#F59E0B" />

        {/* Code brackets on belly */}
        <path
          d="M47 76 L40 82 L47 88 M73 76 L80 82 L73 88 M63 74 L57 90"
          stroke="#FF2D20"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </motion.div>
  );
}
