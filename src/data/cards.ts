export interface CharacterCardData {
  id: string;
  name: string;
  catchphrase: string;
  funFact: string;
  strength: string;
  signatureMove: string;
  bgGradient: string;
  borderColor: string;
  badgeColor: string;
  strengthBg: string;
  species:
    | 'cat'
    | 'fox'
    | 'bunny'
    | 'turtle'
    | 'beaver'
    | 'panda'
    | 'shiba'
    | 'bee'
    | 'octopus'
    | 'owl'
    | 'robot'
    | 'dragon';
}

export const CHARACTER_CARDS: CharacterCardData[] = [
  {
    id: 'card-1',
    name: 'LARY',
    catchphrase: 'Semangat Tugas Akhirnya!',
    funFact: 'Pernah debug 3 jam ternyata cuma kurang titik koma (;)',
    strength: 'Service Container',
    signatureMove: 'dd($semuanya)',
    bgGradient: 'from-rose-100 via-orange-50 to-rose-200',
    borderColor: '#ff2d20',
    badgeColor: '#ff2d20',
    strengthBg: '#fbbf24',
    species: 'cat',
  },
  {
    id: 'card-2',
    name: 'ROUTA',
    catchphrase: '404? Gak kenal tuh!',
    funFact: 'Hafal semua HTTP status code tapi lupa tanggal jadian',
    strength: 'Model Binding',
    signatureMove: 'Route::apiResource()',
    bgGradient: 'from-sky-100 via-cyan-50 to-sky-200',
    borderColor: '#1cb0f6',
    badgeColor: '#0284c7',
    strengthBg: '#38bdf8',
    species: 'fox',
  },
  {
    id: 'card-3',
    name: 'BLADEY',
    catchphrase: 'Anti XSS Club!',
    funFact: 'Selalu ganti {{ }} kalau ada yang nekat pakai {!! !!}',
    strength: 'Blade Master',
    signatureMove: '@forelse($data)',
    bgGradient: 'from-amber-100 via-yellow-50 to-orange-200',
    borderColor: '#ff9600',
    badgeColor: '#ea580c',
    strengthBg: '#fb923c',
    species: 'bunny',
  },
  {
    id: 'card-4',
    name: 'VALI',
    catchphrase: 'Input kotor? Tolak 422!',
    funFact: 'Gak percaya sama input frontend sebelum lewat FormRequest',
    strength: 'Strict Validation',
    signatureMove: 'Rule::unique()->ignore()',
    bgGradient: 'from-purple-100 via-fuchsia-50 to-purple-200',
    borderColor: '#a855f7',
    badgeColor: '#9333ea',
    strengthBg: '#c084fc',
    species: 'turtle',
  },
  {
    id: 'card-5',
    name: 'MIGRA',
    catchphrase: 'Tabel rapi, dosen happy!',
    funFact: 'Hobi pencet migrate:fresh --seed pas database lagi berantakan',
    strength: 'Schema Architect',
    signatureMove: 'DB::transaction()',
    bgGradient: 'from-emerald-100 via-teal-50 to-emerald-200',
    borderColor: '#00cd9c',
    badgeColor: '#059669',
    strengthBg: '#34d399',
    species: 'beaver',
  },
  {
    id: 'card-6',
    name: 'ELO',
    catchphrase: 'Sayangi database-mu!',
    funFact: 'Langsung pingsan kalau lihat N+1 query di dalam foreach',
    strength: 'Eager Loading',
    signatureMove: "Post::with('user')",
    bgGradient: 'from-red-100 via-rose-50 to-amber-100',
    borderColor: '#ef4444',
    badgeColor: '#dc2626',
    strengthBg: '#f87171',
    species: 'panda',
  },
  {
    id: 'card-7',
    name: 'SANCTI',
    catchphrase: 'Password wajib di-hash!',
    funFact: 'Tidur nyenyak karena semua API sudah pakai auth:sanctum',
    strength: 'Zero Trust',
    signatureMove: 'Hash::check()',
    bgGradient: 'from-orange-100 via-amber-50 to-red-100',
    borderColor: '#e11d48',
    badgeColor: '#be123c',
    strengthBg: '#fb7185',
    species: 'shiba',
  },
  {
    id: 'card-8',
    name: 'QUEE',
    catchphrase: 'User gak boleh nunggu!',
    funFact: 'Kirim 1.000 email sambil ngopi tanpa bikin loading browser',
    strength: 'Async Worker',
    signatureMove: 'ShouldQueue::dispatch()',
    bgGradient: 'from-yellow-100 via-sky-50 to-cyan-100',
    borderColor: '#0ea5e9',
    badgeColor: '#0284c7',
    strengthBg: '#facc15',
    species: 'bee',
  },
  {
    id: 'card-9',
    name: 'COLLIE',
    catchphrase: 'Looping ribet? Collect aja!',
    funFact: 'Punya 8 tentakel buat chaining map, filter, pluck & sum',
    strength: 'Data Pipeline',
    signatureMove: 'collect()->pluck()',
    bgGradient: 'from-pink-100 via-rose-50 to-fuchsia-200',
    borderColor: '#ec4899',
    badgeColor: '#db2777',
    strengthBg: '#f472b6',
    species: 'octopus',
  },
  {
    id: 'card-10',
    name: 'PESTA',
    catchphrase: 'No test, no sleep!',
    funFact: 'Selalu bilang "aman kok" karena semua endpoint sudah hijau',
    strength: '100% Coverage',
    signatureMove: 'assertDatabaseHas()',
    bgGradient: 'from-violet-100 via-indigo-50 to-purple-200',
    borderColor: '#8b5cf6',
    badgeColor: '#7c3aed',
    strengthBg: '#a78bfa',
    species: 'owl',
  },
  {
    id: 'card-11',
    name: 'OOPI',
    catchphrase: 'Interface dulu, baru ngoding!',
    funFact: 'Bisa ganti Midtrans ke Xendit cuma dengan ubah 1 baris bind()',
    strength: 'Polymorphism',
    signatureMove: 'implements Gateway',
    bgGradient: 'from-amber-100 via-orange-50 to-yellow-200',
    borderColor: '#f59e0b',
    badgeColor: '#d97706',
    strengthBg: '#fbbf24',
    species: 'robot',
  },
  {
    id: 'card-12',
    name: 'FILA',
    catchphrase: 'CRUD Admin 5 menit kelar!',
    funFact: 'Bikin dosen pembimbing kagum sama dashboard Filament + PDF',
    strength: 'Full-Stack TA',
    signatureMove: 'make:filament-resource',
    bgGradient: 'from-indigo-100 via-blue-50 to-violet-200',
    borderColor: '#6366f1',
    badgeColor: '#4f46e5',
    strengthBg: '#818cf8',
    species: 'dragon',
  },
];

export function getCardForLevel(completedCount: number): CharacterCardData {
  if (completedCount <= 0) return CHARACTER_CARDS[0];
  return CHARACTER_CARDS[(completedCount - 1) % CHARACTER_CARDS.length];
}
