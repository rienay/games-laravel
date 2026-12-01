export type StickerRarity = 'Common' | 'Rare' | 'Epic' | 'Legendary';

export interface StickerData {
  id: string;
  name: string;
  emoji: string;
  caption: string;
  rarity: StickerRarity;
}

export const RARITY_STYLES: Record<
  StickerRarity,
  { label: string; bg: string; border: string; text: string; badge: string }
> = {
  Common: {
    label: 'Common',
    bg: 'from-slate-50 to-slate-100',
    border: '#94a3b8',
    text: 'text-slate-700',
    badge: 'bg-slate-500 text-white',
  },
  Rare: {
    label: 'Rare',
    bg: 'from-sky-50 to-cyan-100',
    border: '#0ea5e9',
    text: 'text-sky-800',
    badge: 'bg-sky-500 text-white',
  },
  Epic: {
    label: 'Epic',
    bg: 'from-purple-50 to-fuchsia-100',
    border: '#a855f7',
    text: 'text-purple-900',
    badge: 'bg-purple-600 text-white',
  },
  Legendary: {
    label: 'Legendary',
    bg: 'from-amber-100 via-yellow-50 to-orange-100',
    border: '#f59e0b',
    text: 'text-amber-900',
    badge: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white',
  },
};

export const STICKERS: StickerData[] = [
  // Common (8)
  { id: 'stk-1', name: 'Kopi & Artisan', emoji: '☕', caption: 'php artisan serve', rarity: 'Common' },
  { id: 'stk-2', name: 'Pejuang Semicolon', emoji: '🐛', caption: 'Kurang ; doang', rarity: 'Common' },
  { id: 'stk-3', name: 'Penjelajah Route', emoji: '🧭', caption: "Route::get('/')", rarity: 'Common' },
  { id: 'stk-4', name: 'Composer Ready', emoji: '📦', caption: 'composer install', rarity: 'Common' },
  { id: 'stk-5', name: 'Penjaga .env', emoji: '🗝️', caption: 'Jangan di-commit!', rarity: 'Common' },
  { id: 'stk-6', name: 'Debugger Sejati', emoji: '🔍', caption: 'dd($semuanya)', rarity: 'Common' },
  { id: 'stk-7', name: 'Blade Escape', emoji: '🛡️', caption: '{{ $aman }}', rarity: 'Common' },
  { id: 'stk-8', name: 'Migration Up', emoji: '🧱', caption: 'artisan migrate', rarity: 'Common' },

  // Rare (6)
  { id: 'stk-9', name: 'Anti 419 Club', emoji: '🎫', caption: '@csrf aktif!', rarity: 'Rare' },
  { id: 'stk-10', name: 'Query Ninja', emoji: '⚡', caption: 'DB::table()->get()', rarity: 'Rare' },
  { id: 'stk-11', name: 'Sanctum Shield', emoji: '🔐', caption: 'Bearer Token OK', rarity: 'Rare' },
  { id: 'stk-12', name: 'Collection Pro', emoji: '🧬', caption: 'collect()->pluck()', rarity: 'Rare' },
  { id: 'stk-13', name: 'Recycle Bin', emoji: '♻️', caption: 'SoftDeletes', rarity: 'Rare' },
  { id: 'stk-14', name: 'Validasi Ketat', emoji: '✅', caption: 'FormRequest', rarity: 'Rare' },

  // Epic (4)
  { id: 'stk-15', name: 'Pembasmi N+1', emoji: '🚀', caption: "with('relasi')", rarity: 'Epic' },
  { id: 'stk-16', name: 'ACID Guardian', emoji: '💎', caption: 'DB::transaction()', rarity: 'Epic' },
  { id: 'stk-17', name: 'Queue Turbo', emoji: '🐝', caption: 'ShouldQueue', rarity: 'Epic' },
  { id: 'stk-18', name: 'Arsitek OOP', emoji: '🤖', caption: 'implements Gateway', rarity: 'Epic' },

  // Legendary (2)
  { id: 'stk-19', name: 'Artisan Supreme', emoji: '👑', caption: 'Laravel 13 Master', rarity: 'Legendary' },
  { id: 'stk-20', name: 'Lulus Sidang TA!', emoji: '🎓', caption: 'Acc Dosen 100%', rarity: 'Legendary' },
];

export function rollRandomSticker(): StickerData {
  const r = Math.random() * 100;
  let targetRarity: StickerRarity = 'Common';
  if (r >= 94) targetRarity = 'Legendary';      // 6%
  else if (r >= 80) targetRarity = 'Epic';      // 14%
  else if (r >= 52) targetRarity = 'Rare';      // 28%
  else targetRarity = 'Common';                 // 52%

  const pool = STICKERS.filter((s) => s.rarity === targetRarity);
  return pool[Math.floor(Math.random() * pool.length)];
}
