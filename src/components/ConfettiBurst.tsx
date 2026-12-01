import { motion } from 'motion/react';

const COLORS = ['#58cc02', '#1cb0f6', '#ffc800', '#ff2d20', '#ce82ff', '#00cd9c'];

export function ConfettiBurst({ active }: { active: boolean }) {
  if (!active) return null;

  const pieces = Array.from({ length: 28 }, (_, i) => {
    const left = (i * 3.7) % 100;
    const delay = (i % 7) * 0.04;
    const xDrift = ((i % 2 === 0 ? 1 : -1) * ((i * 17) % 90));
    const rotate = (i * 47) % 360;
    const color = COLORS[i % COLORS.length];

    return (
      <motion.div
        key={i}
        initial={{ opacity: 1, transform: `translate3d(0px, -20px, 0) rotate(0deg)` }}
        animate={{
          opacity: [1, 1, 0],
          transform: `translate3d(${xDrift}px, 85vh, 0) rotate(${rotate + 360}deg)`,
        }}
        transition={{ duration: 1.35, delay, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: 0,
          left: `${left}%`,
          width: i % 3 === 0 ? 10 : 8,
          height: i % 3 === 0 ? 10 : 16,
          borderRadius: 3,
          backgroundColor: color,
          zIndex: 100,
          pointerEvents: 'none',
        }}
      />
    );
  });

  return <>{pieces}</>;
}
