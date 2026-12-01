import type { CodingProject } from '../types/game';

export const CODING_PROJECTS: CodingProject[] = [
  {
    id: 'proj-1',
    unitId: 'unit-1',
    title: 'Proyek 1: Service Container & Binding',
    difficulty: 'Pemula',
    description: 'Daftarkan singleton NotificationService ke dalam Service Container dan resolve di route.',
    scenario: 'Aplikasi Tugas Akhir kamu butuh Notifikasi WhatsApp/Email yang hanya dibuat 1 instance (singleton) per request.',
    xpReward: 60,
    docsTopics: ['Service Container', 'Service Providers', 'Facades'],
    starterCode: `<?php
// Daftarkan singleton ke container & resolve
$app->singleton('notifier', function () {
    return new NotificationService('WhatsApp');
});

// TODO: Resolve 'notifier' dari $app dan panggil send('Halo Dosen!')
$service = $app->make('notifier');
$result = $service->send('Halo Dosen!');

return response()->json([
    'channel' => $service->channel,
    'status' => $result
]);`,
    solutionCode: `<?php
$app->singleton('notifier', function () {
    return new NotificationService('WhatsApp');
});

$service = $app->make('notifier');
$result = $service->send('Halo Dosen!');

return response()->json([
    'channel' => $service->channel,
    'status' => $result
]);`,
    hints: [
      'Gunakan $app->singleton("notifier", fn() => ...) untuk mendaftarkan satu instance.',
      'Panggil $app->make("notifier") untuk mengambil instance dari container.',
    ],
    tests: [
      { id: 't1', description: 'Menggunakan $app->singleton()', checkType: 'code-pattern', expected: 'singleton(' },
      { id: 't2', description: 'Response JSON mengandung channel WhatsApp', checkType: 'output-contains', expected: 'WhatsApp' },
      { id: 't3', description: 'Status HTTP 200 OK', checkType: 'status-code', expected: 200 },
    ],
  },
  {
    id: 'proj-2',
    unitId: 'unit-2',
    title: 'Proyek 2: REST API Endpoint & Route Parameter',
    difficulty: 'Pemula',
    description: 'Buat route GET /api/mahasiswa/{nim} yang mengembalikan data JSON mahasiswa dengan status 200.',
    scenario: 'Endpoint ini akan dipakai frontend mobile untuk mengecek status pengajuan judul skripsi mahasiswa.',
    xpReward: 70,
    docsTopics: ['Routing', 'Controllers', 'Responses'],
    simulatedRequest: { method: 'GET', path: '/api/mahasiswa/2201001' },
    starterCode: `<?php
use Illuminate\\Support\\Facades\\Route;

Route::get('/api/mahasiswa/{nim}', function ($nim) {
    // TODO: Kembalikan JSON berisi 'nim', 'nama' => 'Budi Santoso', 'status' => 'Disetujui'
    return response()->json([
        'nim' => $nim,
        'nama' => 'Budi Santoso',
        'status' => 'Disetujui'
    ], 200);
});`,
    solutionCode: `<?php
use Illuminate\\Support\\Facades\\Route;

Route::get('/api/mahasiswa/{nim}', function ($nim) {
    return response()->json([
        'nim' => $nim,
        'nama' => 'Budi Santoso',
        'status' => 'Disetujui'
    ], 200);
});`,
    hints: [
      'Gunakan Route::get("/api/mahasiswa/{nim}", function ($nim) { ... })',
      'Gunakan return response()->json([...], 200);',
    ],
    tests: [
      { id: 't1', description: 'Mendefinisikan Route::get("/api/mahasiswa/{nim}")', checkType: 'code-pattern', expected: 'Route::get' },
      { id: 't2', description: 'Output JSON mengandung NIM 2201001', checkType: 'output-contains', expected: '2201001' },
      { id: 't3', description: 'Status HTTP 200', checkType: 'status-code', expected: 200 },
    ],
  },
  {
    id: 'proj-3',
    unitId: 'unit-3',
    title: 'Proyek 3: Blade Template & Loop @forelse',
    difficulty: 'Pemula',
    description: 'Render daftar judul skripsi menggunakan Blade @forelse dengan escaping {{ }} yang aman dari XSS.',
    scenario: 'Tampilkan daftar pengajuan judul ke halaman dashboard dosen pembimbing.',
    xpReward: 70,
    docsTopics: ['Blade Templates', 'XSS Escaping', 'Views'],
    starterCode: `{{-- resources/views/skripsi/index.blade.php --}}
<div class="card">
  <h2>Daftar Judul Skripsi</h2>
  <ul>
  @forelse ($items as $item)
    <li>{{ $item['judul'] }} - {{ $item['status'] }}</li>
  @empty
    <li>Belum ada pengajuan.</li>
  @endforelse
  </ul>
</div>`,
    solutionCode: `{{-- resources/views/skripsi/index.blade.php --}}
<div class="card">
  <h2>Daftar Judul Skripsi</h2>
  <ul>
  @forelse ($items as $item)
    <li>{{ $item['judul'] }} - {{ $item['status'] }}</li>
  @empty
    <li>Belum ada pengajuan.</li>
  @endforelse
  </ul>
</div>`,
    hints: [
      'Gunakan @forelse ($items as $item) dan @empty ... @endforelse.',
      'Pastikan memakai {{ ... }} bukan {!! ... !!} agar aman dari XSS.',
    ],
    tests: [
      { id: 't1', description: 'Menggunakan directive @forelse', checkType: 'code-pattern', expected: '@forelse' },
      { id: 't2', description: 'Menggunakan escaping {{ }}', checkType: 'code-pattern', expected: '{{' },
      { id: 't3', description: 'HTML berhasil di-render dengan data', checkType: 'output-contains', expected: 'Sistem Informasi' },
    ],
  },
  {
    id: 'proj-4',
    unitId: 'unit-4',
    title: 'Proyek 4: Request Validation & Error 422',
    difficulty: 'Menengah',
    description: 'Validasi input pengajuan bimbingan skripsi dengan rules required, min, dan email.',
    scenario: 'Jika input kosong atau email tidak valid, kembalikan status 422 beserta pesan error.',
    xpReward: 80,
    docsTopics: ['Validation', 'Form Requests', 'Responses'],
    simulatedRequest: {
      method: 'POST',
      path: '/api/bimbingan',
      body: { judul: 'AI', email: 'bukan-email' },
    },
    starterCode: `<?php
$validated = $request->validate([
    'judul' => ['required', 'string', 'min:5'],
    'email' => ['required', 'email'],
]);

return response()->json([
    'message' => 'Bimbingan diajukan',
    'data' => $validated
], 201);`,
    solutionCode: `<?php
$validated = $request->validate([
    'judul' => ['required', 'string', 'min:5'],
    'email' => ['required', 'email'],
]);

return response()->json([
    'message' => 'Bimbingan diajukan',
    'data' => $validated
], 201);`,
    hints: [
      'Gunakan $request->validate([...]) dengan rule min:5 untuk judul dan email untuk email.',
      'Sandbox otomatis menguji request dengan input tidak valid untuk memastikan validasi aktif!',
    ],
    tests: [
      { id: 't1', description: 'Memanggil $request->validate()', checkType: 'code-pattern', expected: 'validate(' },
      { id: 't2', description: 'Menolak input invalid dengan HTTP 422', checkType: 'status-code', expected: 422 },
      { id: 't3', description: 'Output mengandung errors validasi', checkType: 'output-contains', expected: 'errors' },
    ],
  },
  {
    id: 'proj-5',
    unitId: 'unit-5',
    title: 'Proyek 5: Migration & Query Builder Insert',
    difficulty: 'Menengah',
    description: 'Buat tabel books lewat Schema::create lalu masukkan 1 buku menggunakan DB::table("books")->insert().',
    scenario: 'Simulasi membuat skema tabel perpustakaan kampus dan mengisi data awal.',
    xpReward: 85,
    docsTopics: ['Migrations', 'Schema Builder', 'Query Builder'],
    starterCode: `<?php
Schema::create('books', function (Blueprint $table) {
    $table->id();
    $table->string('title');
    $table->string('author');
    $table->integer('stock');
});

DB::table('books')->insert([
    'title' => 'Laravel 13 Deep Dive',
    'author' => 'Taylor Otwell',
    'stock' => 12
]);

$books = DB::table('books')->get();
return response()->json($books);`,
    solutionCode: `<?php
Schema::create('books', function (Blueprint $table) {
    $table->id();
    $table->string('title');
    $table->string('author');
    $table->integer('stock');
});

DB::table('books')->insert([
    'title' => 'Laravel 13 Deep Dive',
    'author' => 'Taylor Otwell',
    'stock' => 12
]);

$books = DB::table('books')->get();
return response()->json($books);`,
    hints: [
      'Gunakan Schema::create("books", ...) lalu DB::table("books")->insert([...]).',
      'Cek tab Database di panel output untuk melihat isi tabel secara langsung!',
    ],
    tests: [
      { id: 't1', description: 'Memanggil Schema::create("books")', checkType: 'code-pattern', expected: 'Schema::create' },
      { id: 't2', description: 'Tabel books memiliki minimal 1 baris data', checkType: 'db-count', tableName: 'books', expected: 1 },
      { id: 't3', description: 'Output mengandung Laravel 13 Deep Dive', checkType: 'output-contains', expected: 'Laravel 13 Deep Dive' },
    ],
  },
  {
    id: 'proj-6',
    unitId: 'unit-6',
    title: 'Proyek 6: Eloquent Eager Loading & Create',
    difficulty: 'Menengah',
    description: 'Simpan data Post baru dengan Eloquent lalu ambil semua Post dengan relasi user (anti N+1).',
    scenario: 'Menampilkan feed artikel lengkap dengan nama penulisnya tanpa terkena N+1 query.',
    xpReward: 90,
    docsTopics: ['Eloquent ORM', 'Relationships', 'Eager Loading'],
    starterCode: `<?php
Post::create([
    'user_id' => 1,
    'title' => 'Optimasi Query Eloquent',
    'views' => 150
]);

$posts = Post::with('user')->latest()->get();
return response()->json($posts);`,
    solutionCode: `<?php
Post::create([
    'user_id' => 1,
    'title' => 'Optimasi Query Eloquent',
    'views' => 150
]);

$posts = Post::with('user')->latest()->get();
return response()->json($posts);`,
    hints: [
      'Gunakan Post::create([...]) untuk menambah baris baru ke tabel posts.',
      'Gunakan Post::with("user")->latest()->get() untuk eager loading.',
    ],
    tests: [
      { id: 't1', description: 'Menggunakan Eager Loading with("user")', checkType: 'code-pattern', expected: "with('user')" },
      { id: 't2', description: 'Data post tersimpan di tabel posts', checkType: 'db-count', tableName: 'posts', expected: 2 },
      { id: 't3', description: 'Output JSON mengandung Optimasi Query Eloquent', checkType: 'output-contains', expected: 'Optimasi Query Eloquent' },
    ],
  },
  {
    id: 'proj-7',
    unitId: 'unit-7',
    title: 'Proyek 7: Sanctum Token & Hashing',
    difficulty: 'Mahir',
    description: 'Verifikasi password dengan Hash::check() dan terbitkan Sanctum Bearer token.',
    scenario: 'Endpoint login API untuk aplikasi mobile Tugas Akhir.',
    xpReward: 95,
    docsTopics: ['Authentication', 'Hashing', 'Sanctum'],
    starterCode: `<?php
$user = User::where('email', 'mhs@kampus.ac.id')->first();

if (!$user || !Hash::check('rahasia123', $user['password'])) {
    return response()->json(['message' => 'Unauthorized'], 401);
}

$token = $user->createToken('mobile-app')->plainTextToken;

return response()->json([
    'token' => $token,
    'user' => $user['name']
], 200);`,
    solutionCode: `<?php
$user = User::where('email', 'mhs@kampus.ac.id')->first();

if (!$user || !Hash::check('rahasia123', $user['password'])) {
    return response()->json(['message' => 'Unauthorized'], 401);
}

$token = $user->createToken('mobile-app')->plainTextToken;

return response()->json([
    'token' => $token,
    'user' => $user['name']
], 200);`,
    hints: [
      'Gunakan Hash::check("rahasia123", $user["password"]) untuk verifikasi.',
      'Panggil $user->createToken("mobile-app")->plainTextToken.',
    ],
    tests: [
      { id: 't1', description: 'Menggunakan Hash::check()', checkType: 'code-pattern', expected: 'Hash::check' },
      { id: 't2', description: 'Menerbitkan token dengan createToken()', checkType: 'code-pattern', expected: 'createToken' },
      { id: 't3', description: 'Response JSON berisi token Sanctum', checkType: 'output-contains', expected: 'token' },
    ],
  },
  {
    id: 'proj-8',
    unitId: 'unit-8',
    title: 'Proyek 8: Cache::remember & Queue Dispatch',
    difficulty: 'Mahir',
    description: 'Cache statistik dashboard selama 300 detik dan kirim SendReportJob ke Queue.',
    scenario: 'Optimasi dashboard admin agar tidak membebani database setiap kali dibuka.',
    xpReward: 100,
    docsTopics: ['Cache', 'Queues', 'Jobs'],
    starterCode: `<?php
$stats = Cache::remember('dashboard_stats', 300, function () {
    return [
        'total_users' => DB::table('users')->count(),
        'total_posts' => DB::table('posts')->count(),
    ];
});

SendReportJob::dispatch('admin@kampus.ac.id');

return response()->json([
    'cached' => true,
    'stats' => $stats
]);`,
    solutionCode: `<?php
$stats = Cache::remember('dashboard_stats', 300, function () {
    return [
        'total_users' => DB::table('users')->count(),
        'total_posts' => DB::table('posts')->count(),
    ];
});

SendReportJob::dispatch('admin@kampus.ac.id');

return response()->json([
    'cached' => true,
    'stats' => $stats
]);`,
    hints: [
      'Gunakan Cache::remember("dashboard_stats", 300, fn() => ...).',
      'Panggil SendReportJob::dispatch(...) untuk memasukkan job ke antrean.',
    ],
    tests: [
      { id: 't1', description: 'Menggunakan Cache::remember()', checkType: 'code-pattern', expected: 'Cache::remember' },
      { id: 't2', description: 'Men-dispatch Job ke Queue', checkType: 'code-pattern', expected: '::dispatch' },
      { id: 't3', description: 'Output mengandung total_users', checkType: 'output-contains', expected: 'total_users' },
    ],
  },
  {
    id: 'proj-9',
    unitId: 'unit-9',
    title: 'Proyek 9: Collection Pipeline & Str Helper',
    difficulty: 'Mahir',
    description: 'Olah data transaksi dengan collect()->where()->sum() dan buat slug judul dengan Str::slug().',
    scenario: 'Menghitung total pendapatan transaksi berstatus "paid" untuk laporan keuangan.',
    xpReward: 100,
    docsTopics: ['Collections', 'Strings', 'Helpers'],
    starterCode: `<?php
$orders = [
    ['title' => 'Paket Skripsi Pro', 'status' => 'paid', 'amount' => 150000],
    ['title' => 'Hosting 1 Tahun', 'status' => 'pending', 'amount' => 200000],
    ['title' => 'Domain .id', 'status' => 'paid', 'amount' => 250000],
];

$totalPaid = collect($orders)->where('status', 'paid')->sum('amount');
$slug = Str::slug('Laporan Keuangan Tugas Akhir 2026');

return response()->json([
    'total_paid' => $totalPaid,
    'slug' => $slug
]);`,
    solutionCode: `<?php
$orders = [
    ['title' => 'Paket Skripsi Pro', 'status' => 'paid', 'amount' => 150000],
    ['title' => 'Hosting 1 Tahun', 'status' => 'pending', 'amount' => 200000],
    ['title' => 'Domain .id', 'status' => 'paid', 'amount' => 250000],
];

$totalPaid = collect($orders)->where('status', 'paid')->sum('amount');
$slug = Str::slug('Laporan Keuangan Tugas Akhir 2026');

return response()->json([
    'total_paid' => $totalPaid,
    'slug' => $slug
]);`,
    hints: [
      'collect($orders)->where("status", "paid")->sum("amount") harus menghasilkan 400000.',
      'Str::slug(...) mengubah spasi menjadi tanda hubung huruf kecil.',
    ],
    tests: [
      { id: 't1', description: 'Total pembayaran berstatus paid = 400000', checkType: 'output-contains', expected: '400000' },
      { id: 't2', description: 'Slug terbentuk dengan benar', checkType: 'output-contains', expected: 'laporan-keuangan-tugas-akhir-2026' },
      { id: 't3', description: 'Menggunakan collect() pipeline', checkType: 'code-pattern', expected: 'collect(' },
    ],
  },
  {
    id: 'proj-10',
    unitId: 'unit-10',
    title: 'Proyek Tugas Akhir: Full Checkout API + Test',
    difficulty: 'Tugas Akhir',
    description: 'Gabungkan Validasi, DB::transaction, Eloquent, dan Cache dalam satu endpoint Checkout siap sidang!',
    scenario: 'Endpoint final Tugas Akhir: validasi item_id, kurangi stok secara aman dalam transaksi, dan kembalikan JSON 201.',
    xpReward: 150,
    docsTopics: ['Validation', 'DB::transaction', 'Eloquent', 'Testing'],
    simulatedRequest: {
      method: 'POST',
      path: '/api/checkout',
      body: { user_id: 1, product_name: 'Modul Laravel 13', qty: 2 },
    },
    starterCode: `<?php
$data = $request->validate([
    'user_id' => ['required', 'integer'],
    'product_name' => ['required', 'string'],
    'qty' => ['required', 'integer', 'min:1'],
]);

$order = DB::transaction(function () use ($data) {
    return Order::create([
        'user_id' => $data['user_id'],
        'product_name' => $data['product_name'],
        'qty' => $data['qty'],
        'status' => 'confirmed'
    ]);
});

return response()->json([
    'message' => 'Checkout berhasil!',
    'order' => $order
], 201);`,
    solutionCode: `<?php
$data = $request->validate([
    'user_id' => ['required', 'integer'],
    'product_name' => ['required', 'string'],
    'qty' => ['required', 'integer', 'min:1'],
]);

$order = DB::transaction(function () use ($data) {
    return Order::create([
        'user_id' => $data['user_id'],
        'product_name' => $data['product_name'],
        'qty' => $data['qty'],
        'status' => 'confirmed'
    ]);
});

return response()->json([
    'message' => 'Checkout berhasil!',
    'order' => $order
], 201);`,
    hints: [
      'Gunakan $request->validate([...]) untuk validasi input.',
      'Bungkus Order::create([...]) di dalam DB::transaction(function () { ... }).',
    ],
    tests: [
      { id: 't1', description: 'Menggunakan DB::transaction()', checkType: 'code-pattern', expected: 'DB::transaction' },
      { id: 't2', description: 'Data order tersimpan ke tabel orders', checkType: 'db-count', tableName: 'orders', expected: 1 },
      { id: 't3', description: 'Mengembalikan HTTP status 201 Created', checkType: 'status-code', expected: 201 },
    ],
  },
];
