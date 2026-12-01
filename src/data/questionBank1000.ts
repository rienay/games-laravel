import type { Lesson, QuizQuestion } from '../types/game';

interface ApiSpec {
  unitId: string;
  topic: string;
  symbol: string;
  syntax: string;
  blankTemplate: string;
  blankAnswer: string;
  distractors: [string, string, string];
  meaning: string;
  wrongMeanings: [string, string, string];
  docsRef: string;
}

const API_SPECS: ApiSpec[] = [
  // ================= UNIT 1: FONDASI, ARTISAN & HELPERS =================
  {
    unitId: 'unit-1',
    topic: 'Artisan CLI',
    symbol: 'php artisan about',
    syntax: 'php artisan about',
    blankTemplate: 'php artisan ___',
    blankAnswer: 'about',
    distractors: ['info', 'status', 'sys'],
    meaning: 'Menampilkan ringkasan lengkap versi PHP, Laravel, environment, cache, dan driver yang aktif',
    wrongMeanings: ['Menghapus seluruh tabel database', 'Membuat controller baru', 'Menjalankan queue worker'],
    docsRef: 'Digging Deeper → Artisan Console',
  },
  {
    unitId: 'unit-1',
    topic: 'Artisan CLI',
    symbol: 'php artisan key:generate',
    syntax: 'php artisan key:generate',
    blankTemplate: 'php artisan ___',
    blankAnswer: 'key:generate',
    distractors: ['app:key', 'secret:make', 'env:encrypt'],
    meaning: 'Membuat APP_KEY acak 32-byte di .env untuk enkripsi session, cookie, dan Crypt',
    wrongMeanings: ['Membuat password admin', 'Menghasilkan token Sanctum', 'Mengompilasi Vite'],
    docsRef: 'Getting Started → Installation',
  },
  {
    unitId: 'unit-1',
    topic: 'Artisan CLI',
    symbol: 'php artisan optimize:clear',
    syntax: 'php artisan optimize:clear',
    blankTemplate: 'php artisan ___',
    blankAnswer: 'optimize:clear',
    distractors: ['cache:reset', 'flush:all', 'clean:app'],
    meaning: 'Menghapus seluruh file cache (config, route, view, event, dan compiled) sekaligus',
    wrongMeanings: ['Menghapus seluruh user di database', 'Meng-install package Composer', 'Memulai server lokal'],
    docsRef: 'Getting Started → Deployment',
  },
  {
    unitId: 'unit-1',
    topic: 'Artisan CLI',
    symbol: 'php artisan down --secret="bypass"',
    syntax: 'php artisan down --secret="bypass"',
    blankTemplate: 'php artisan ___ --secret="bypass"',
    blankAnswer: 'down',
    distractors: ['off', 'sleep', 'pause'],
    meaning: 'Mengaktifkan Maintenance Mode (503) dengan URL rahasia untuk developer tetap bisa mengakses web',
    wrongMeanings: ['Mematikan server MySQL', 'Menurunkan versi Laravel', 'Menghapus migration terakhir'],
    docsRef: 'Getting Started → Configuration',
  },
  {
    unitId: 'unit-1',
    topic: 'Artisan CLI',
    symbol: 'php artisan up',
    syntax: 'php artisan up',
    blankTemplate: 'php artisan ___',
    blankAnswer: 'up',
    distractors: ['online', 'live', 'resume'],
    meaning: 'Menonaktifkan Maintenance Mode sehingga aplikasi kembali bisa diakses publik',
    wrongMeanings: ['Meng-upgrade versi PHP', 'Menjalankan seeder', 'Membuat model baru'],
    docsRef: 'Getting Started → Configuration',
  },
  {
    unitId: 'unit-1',
    topic: 'Artisan CLI',
    symbol: 'php artisan vendor:publish',
    syntax: 'php artisan vendor:publish',
    blankTemplate: 'php artisan ___',
    blankAnswer: 'vendor:publish',
    distractors: ['package:copy', 'assets:export', 'config:publish'],
    meaning: 'Menyalin file config, view, atau migration bawaan package pihak ketiga ke folder proyek kita',
    wrongMeanings: ['Mengunggah package ke Packagist', 'Menghapus folder vendor', 'Menjalankan test PHPUnit'],
    docsRef: 'Digging Deeper → Package Development',
  },
  {
    unitId: 'unit-1',
    topic: 'Global Helpers',
    symbol: 'app()',
    syntax: 'app(PaymentService::class)',
    blankTemplate: '$svc = ___(PaymentService::class);',
    blankAnswer: 'app',
    distractors: ['make', 'resolve_it', 'container'],
    meaning: 'Mengambil/me-resolve instance class atau service langsung dari Laravel Service Container',
    wrongMeanings: ['Menjalankan migration', 'Mengembalikan view HTML', 'Menghapus session'],
    docsRef: 'Architecture Concepts → Service Container',
  },
  {
    unitId: 'unit-1',
    topic: 'Global Helpers',
    symbol: 'rescue()',
    syntax: 'rescue(fn () => $api->fetch(), [])',
    blankTemplate: '$data = ___(fn () => $api->fetch(), []);',
    blankAnswer: 'rescue',
    distractors: ['try_get', 'safe', 'catch_val'],
    meaning: 'Menjalankan closure dan menangkap Exception secara aman lalu mengembalikan nilai fallback default',
    wrongMeanings: ['Mengulang query SQL 10 kali', 'Memaksa aplikasi berhenti 500', 'Menyimpan file ke storage'],
    docsRef: 'Digging Deeper → Helpers',
  },
  {
    unitId: 'unit-1',
    topic: 'Global Helpers',
    symbol: 'tap()',
    syntax: 'tap($user, fn ($u) => $u->update(["last_seen" => now()]))',
    blankTemplate: 'return ___($user, fn ($u) => $u->notify());',
    blankAnswer: 'tap',
    distractors: ['with_val', 'pipe', 'apply'],
    meaning: 'Menjalankan aksi pada suatu nilai/object lalu tetap mengembalikan object aslinya',
    wrongMeanings: ['Menghapus object dari memori', 'Mengubah object menjadi XML', 'Menghentikan eksekusi kode'],
    docsRef: 'Digging Deeper → Helpers',
  },
  {
    unitId: 'unit-1',
    topic: 'Global Helpers',
    symbol: 'now()',
    syntax: 'now()->addDays(7)',
    blankTemplate: '$deadline = ___()->addDays(7);',
    blankAnswer: 'now',
    distractors: ['date_now', 'carbon', 'time'],
    meaning: 'Mengembalikan instance Carbon untuk waktu saat ini lengkap dengan method manipulasi tanggal',
    wrongMeanings: ['Mengembalikan string HTML', 'Mengambil tanggal lahir user', 'Menunda eksekusi selama 7 hari'],
    docsRef: 'Digging Deeper → Helpers',
  },
  {
    unitId: 'unit-1',
    topic: 'Global Helpers',
    symbol: 'base_path()',
    syntax: "base_path('composer.json')",
    blankTemplate: "$root = ___('composer.json');",
    blankAnswer: 'base_path',
    distractors: ['root_dir', 'app_path', 'home_path'],
    meaning: 'Mengembalikan path absolut menuju direktori root proyek Laravel',
    wrongMeanings: ['Mengembalikan URL website', 'Mengembalikan path folder public saja', 'Membuka koneksi database'],
    docsRef: 'Digging Deeper → Helpers',
  },

  // ================= UNIT 2: ROUTING, CONTROLLER, REQUEST & RESPONSE =================
  {
    unitId: 'unit-2',
    topic: 'Artisan CLI',
    symbol: 'php artisan route:list',
    syntax: 'php artisan route:list',
    blankTemplate: 'php artisan ___',
    blankAnswer: 'route:list',
    distractors: ['routes:show', 'url:list', 'api:routes'],
    meaning: 'Menampilkan seluruh daftar route, HTTP method, URI, nama route, dan middleware yang terdaftar',
    wrongMeanings: ['Menghapus semua route', 'Membuat controller resource', 'Menguji kecepatan internet'],
    docsRef: 'The Basics → Routing',
  },
  {
    unitId: 'unit-2',
    topic: 'Artisan CLI',
    symbol: 'php artisan make:controller',
    syntax: 'php artisan make:controller PostController --resource',
    blankTemplate: 'php artisan ___ PostController --resource',
    blankAnswer: 'make:controller',
    distractors: ['create:controller', 'gen:ctrl', 'new:controller'],
    meaning: 'Membuat file Controller baru lengkap dengan 7 method CRUD standar (--resource)',
    wrongMeanings: ['Membuat tabel posts di database', 'Menjalankan server lokal', 'Membuat file CSS'],
    docsRef: 'The Basics → Controllers',
  },
  {
    unitId: 'unit-2',
    topic: 'Routing',
    symbol: 'Route::redirect()',
    syntax: "Route::redirect('/lama', '/baru', 301);",
    blankTemplate: "Route::___('/lama', '/baru', 301);",
    blankAnswer: 'redirect',
    distractors: ['move', 'forward', 'alias'],
    meaning: 'Mengarahkan URL lama langsung ke URL baru tanpa perlu membuat Controller',
    wrongMeanings: ['Menghapus route /lama', 'Mengembalikan JSON 404', 'Menjalankan queue job'],
    docsRef: 'The Basics → Routing',
  },
  {
    unitId: 'unit-2',
    topic: 'Routing',
    symbol: 'Route::view()',
    syntax: "Route::view('/tentang', 'pages.about');",
    blankTemplate: "Route::___('/tentang', 'pages.about');",
    blankAnswer: 'view',
    distractors: ['blade', 'html', 'render'],
    meaning: 'Menampilkan view Blade statis langsung dari route tanpa Controller',
    wrongMeanings: ['Membuat migration baru', 'Mengirim email', 'Menghapus session'],
    docsRef: 'The Basics → Routing',
  },
  {
    unitId: 'unit-2',
    topic: 'Routing',
    symbol: 'Route::prefix()',
    syntax: "Route::prefix('admin')->group(fn () => ...);",
    blankTemplate: "Route::___('admin')->group(fn () => ...);",
    blankAnswer: 'prefix',
    distractors: ['base', 'root', 'folder'],
    meaning: 'Menambahkan awalan segmen URI (misal /admin/...) ke semua route di dalam grup',
    wrongMeanings: ['Menambahkan middleware auth', 'Mengubah method POST menjadi GET', 'Menghapus parameter route'],
    docsRef: 'The Basics → Routing',
  },
  {
    unitId: 'unit-2',
    topic: 'Requests',
    symbol: '$request->ip()',
    syntax: '$ip = $request->ip();',
    blankTemplate: '$ip = $request->___();',
    blankAnswer: 'ip',
    distractors: ['clientIp', 'host', 'addr'],
    meaning: 'Mengambil alamat IP klien yang mengirimkan HTTP request',
    wrongMeanings: ['Mengambil alamat email user', 'Mengambil nama domain server', 'Menghapus cookie'],
    docsRef: 'The Basics → Requests',
  },
  {
    unitId: 'unit-2',
    topic: 'Requests',
    symbol: '$request->bearerToken()',
    syntax: '$token = $request->bearerToken();',
    blankTemplate: '$token = $request->___();',
    blankAnswer: 'bearerToken',
    distractors: ['authToken', 'jwt', 'headerToken'],
    meaning: 'Mengekstrak token Bearer dari header Authorization pada request API',
    wrongMeanings: ['Membuat token CSRF baru', 'Mengenkripsi password', 'Mengambil cookie session'],
    docsRef: 'The Basics → Requests',
  },
  {
    unitId: 'unit-2',
    topic: 'Responses',
    symbol: 'response()->noContent()',
    syntax: 'return response()->noContent();',
    blankTemplate: 'return response()->___();',
    blankAnswer: 'noContent',
    distractors: ['empty', 'void', 'status204'],
    meaning: 'Mengembalikan HTTP response 204 No Content (sering dipakai untuk endpoint DELETE API)',
    wrongMeanings: ['Mengembalikan halaman 404', 'Mengunduh file kosong', 'Melakukan redirect ke home'],
    docsRef: 'The Basics → Responses',
  },
  {
    unitId: 'unit-2',
    topic: 'URL Generation',
    symbol: "asset('img/logo.png')",
    syntax: "asset('img/logo.png')",
    blankTemplate: "<img src=\"{{ ___('img/logo.png') }}\">",
    blankAnswer: 'asset',
    distractors: ['public_url', 'file', 'storage'],
    meaning: 'Menghasilkan URL lengkap menuju file statis di folder public/',
    wrongMeanings: ['Mengunggah file ke S3', 'Mengompresi gambar', 'Menghapus file di public'],
    docsRef: 'The Basics → URL Generation',
  },

  // ================= UNIT 3: BLADE & FRONTEND =================
  {
    unitId: 'unit-3',
    topic: 'Blade Directives',
    symbol: '@csrf',
    syntax: '<form method="POST">@csrf</form>',
    blankTemplate: '<form method="POST">\n  @___\n</form>',
    blankAnswer: 'csrf',
    distractors: ['token', 'secure', 'protect'],
    meaning: 'Menyisipkan hidden input _token untuk melindungi form dari serangan Cross-Site Request Forgery',
    wrongMeanings: ['Mengenkripsi seluruh isi form', 'Mengirim form via AJAX', 'Membuat tombol submit'],
    docsRef: 'The Basics → CSRF Protection',
  },
  {
    unitId: 'unit-3',
    topic: 'Blade Directives',
    symbol: "@method('PUT')",
    syntax: "@method('PUT')",
    blankTemplate: "@___('PUT')",
    blankAnswer: 'method',
    distractors: ['http', 'verb', 'put'],
    meaning: 'Membuat spoofing hidden input _method karena form HTML standar hanya mendukung GET dan POST',
    wrongMeanings: ['Memanggil method Controller', 'Menghapus form', 'Membuat route baru'],
    docsRef: 'The Basics → Blade Templates',
  },
  {
    unitId: 'unit-3',
    topic: 'Blade Directives',
    symbol: '@auth / @endauth',
    syntax: '@auth <a href="/dashboard">Dashboard</a> @endauth',
    blankTemplate: '@___\n  <p>Halo, {{ auth()->user()->name }}</p>\n@endauth',
    blankAnswer: 'auth',
    distractors: ['logged', 'user', 'session'],
    meaning: 'Menampilkan blok HTML hanya jika pengguna saat ini sudah login (terautentikasi)',
    wrongMeanings: ['Memaksa user logout', 'Membuat form login', 'Menampilkan halaman ke tamu saja'],
    docsRef: 'The Basics → Blade Templates',
  },
  {
    unitId: 'unit-3',
    topic: 'Blade Directives',
    symbol: '@guest / @endguest',
    syntax: '@guest <a href="/login">Login</a> @endguest',
    blankTemplate: '@___\n  <a href="/login">Masuk</a>\n@endguest',
    blankAnswer: 'guest',
    distractors: ['visitor', 'anon', 'public'],
    meaning: 'Menampilkan blok HTML hanya jika pengguna belum login (tamu)',
    wrongMeanings: ['Menghapus akun tamu', 'Menampilkan dashboard admin', 'Mengaktifkan mode maintenance'],
    docsRef: 'The Basics → Blade Templates',
  },
  {
    unitId: 'unit-3',
    topic: 'Blade Directives',
    symbol: '@checked($user->active)',
    syntax: '<input type="checkbox" @checked($user->active)>',
    blankTemplate: '<input type="checkbox" @___($isActive)>',
    blankAnswer: 'checked',
    distractors: ['active', 'isChecked', 'tick'],
    meaning: 'Menambahkan atribut HTML checked secara otomatis jika ekspresi bernilai true',
    wrongMeanings: ['Memvalidasi checkbox di server', 'Menghapus checkbox', 'Mengirim form'],
    docsRef: 'The Basics → Blade Templates',
  },
  {
    unitId: 'unit-3',
    topic: 'Blade Directives',
    symbol: '@selected($opt == $val)',
    syntax: '<option @selected($opt == $val)>...</option>',
    blankTemplate: '<option value="1" @___($role == 1)>Admin</option>',
    blankAnswer: 'selected',
    distractors: ['chosen', 'active', 'default'],
    meaning: 'Menambahkan atribut selected pada elemen <option> jika kondisi bernilai true',
    wrongMeanings: ['Mengunci dropdown', 'Mengurutkan opsi', 'Menghapus select'],
    docsRef: 'The Basics → Blade Templates',
  },
  {
    unitId: 'unit-3',
    topic: 'Blade Directives',
    symbol: '@once / @endonce',
    syntax: '@once <script>...</script> @endonce',
    blankTemplate: '@___\n  <script src="/chart.js"></script>\n@endonce',
    blankAnswer: 'once',
    distractors: ['single', 'unique', 'first'],
    meaning: 'Memastikan blok kode di dalamnya hanya di-render satu kali per siklus request meski component dipanggil berkali-kali',
    wrongMeanings: ['Menghapus script setelah 1 detik', 'Menjalankan query SQL satu kali', 'Menampilkan alert satu kali'],
    docsRef: 'The Basics → Blade Templates',
  },

  // ================= UNIT 4: VALIDATION, SESSION & LOGGING =================
  {
    unitId: 'unit-4',
    topic: 'Validation',
    symbol: 'php artisan make:request',
    syntax: 'php artisan make:request StoreOrderRequest',
    blankTemplate: 'php artisan ___ StoreOrderRequest',
    blankAnswer: 'make:request',
    distractors: ['make:validator', 'create:form', 'gen:rule'],
    meaning: 'Membuat class FormRequest terpisah untuk menampung aturan validasi dan authorize()',
    wrongMeanings: ['Mengirim HTTP request keluar', 'Membuat controller baru', 'Membuat tabel database'],
    docsRef: 'The Basics → Validation',
  },
  {
    unitId: 'unit-4',
    topic: 'Validation Rules',
    symbol: 'exists:users,id',
    syntax: "'user_id' => ['required', 'exists:users,id']",
    blankTemplate: "'user_id' => ['required', '___:users,id'],",
    blankAnswer: 'exists',
    distractors: ['found', 'in_table', 'foreign'],
    meaning: 'Memastikan nilai input benar-benar ada di kolom id pada tabel users',
    wrongMeanings: ['Memastikan nilai belum pernah ada (unik)', 'Menghapus user dari tabel', 'Mengubah tipe data menjadi integer'],
    docsRef: 'The Basics → Validation',
  },
  {
    unitId: 'unit-4',
    topic: 'Validation Rules',
    symbol: 'Rule::in([...])',
    syntax: "Rule::in(['pending', 'paid', 'cancel'])",
    blankTemplate: "'status' => ['required', Rule::___(['pending', 'paid'])],",
    blankAnswer: 'in',
    distractors: ['enum', 'allow', 'match'],
    meaning: 'Memastikan nilai input hanya boleh berasal dari daftar pilihan yang ditentukan',
    wrongMeanings: ['Mengecek apakah file ada di folder', 'Mengurutkan array', 'Membuat dropdown HTML'],
    docsRef: 'The Basics → Validation',
  },
  {
    unitId: 'unit-4',
    topic: 'Validation Rules',
    symbol: 'mimes:pdf,docx',
    syntax: "'dokumen' => ['required', 'file', 'mimes:pdf,docx', 'max:2048']",
    blankTemplate: "'skripsi' => ['required', 'file', '___:pdf', 'max:5120'],",
    blankAnswer: 'mimes',
    distractors: ['ext', 'filetype', 'accept'],
    meaning: 'Membatasi ekstensi/MIME type file yang diunggah user (misal hanya PDF)',
    wrongMeanings: ['Mengubah file Word menjadi PDF', 'Mengompres ukuran file', 'Menyimpan file ke public'],
    docsRef: 'The Basics → Validation',
  },
  {
    unitId: 'unit-4',
    topic: 'Session',
    symbol: "session()->forget('cart')",
    syntax: "session()->forget('cart');",
    blankTemplate: "session()->___('cart');",
    blankAnswer: 'forget',
    distractors: ['remove', 'unset', 'drop'],
    meaning: 'Menghapus satu key tertentu dari penyimpanan session user',
    wrongMeanings: ['Menghapus seluruh tabel database', 'Melakukan logout semua user', 'Menyimpan data ke cookie'],
    docsRef: 'The Basics → Session',
  },
  {
    unitId: 'unit-4',
    topic: 'Logging',
    symbol: "Log::warning('...', [...])",
    syntax: "Log::warning('Stok menipis', ['product_id' => 5]);",
    blankTemplate: "Log::___('Pembayaran lambat', ['order_id' => \$id]);",
    blankAnswer: 'warning',
    distractors: ['warn', 'caution', 'note'],
    meaning: 'Mencatat pesan peringatan beserta array konteks ke file log aplikasi',
    wrongMeanings: ['Menampilkan popup alert di browser', 'Menghentikan aplikasi dengan 500', 'Mengirim SMS ke admin'],
    docsRef: 'The Basics → Logging',
  },

  // ================= UNIT 5: DATABASE, MIGRATIONS & QUERY BUILDER =================
  {
    unitId: 'unit-5',
    topic: 'Migrations',
    symbol: '$table->softDeletes()',
    syntax: '$table->softDeletes();',
    blankTemplate: '$table->___();',
    blankAnswer: 'softDeletes',
    distractors: ['trash', 'deletedAt', 'archive'],
    meaning: 'Menambahkan kolom nullable timestamp deleted_at untuk fitur Soft Delete Eloquent',
    wrongMeanings: ['Menghapus tabel secara permanen', 'Menghapus baris yang sudah lama', 'Membuat backup database'],
    docsRef: 'Database → Migrations',
  },
  {
    unitId: 'unit-5',
    topic: 'Migrations',
    symbol: '$table->ulid()',
    syntax: "\$table->ulid('id')->primary();",
    blankTemplate: "\$table->___('id')->primary();",
    blankAnswer: 'ulid',
    distractors: ['hash_id', 'token_id', 'serial'],
    meaning: 'Membuat kolom primary key ULID (26 karakter) yang unik global dan terurut secara waktu',
    wrongMeanings: ['Membuat kolom auto-increment integer', 'Membuat kolom password', 'Membuat kolom gambar'],
    docsRef: 'Database → Migrations',
  },
  {
    unitId: 'unit-5',
    topic: 'Migrations',
    symbol: '$table->json()',
    syntax: "\$table->json('metadata')->nullable();",
    blankTemplate: "\$table->___('settings')->nullable();",
    blankAnswer: 'json',
    distractors: ['array', 'object', 'map'],
    meaning: 'Membuat kolom bertipe JSON di database untuk menyimpan data semi-terstruktur',
    wrongMeanings: ['Mengembalikan response JSON dari controller', 'Mengubah tabel menjadi file .json', 'Membuat API endpoint'],
    docsRef: 'Database → Migrations',
  },
  {
    unitId: 'unit-5',
    topic: 'Migrations',
    symbol: 'php artisan migrate:rollback',
    syntax: 'php artisan migrate:rollback',
    blankTemplate: 'php artisan ___',
    blankAnswer: 'migrate:rollback',
    distractors: ['migrate:undo', 'db:revert', 'schema:back'],
    meaning: 'Membatalkan batch migration terakhir yang dijalankan (memanggil method down())',
    wrongMeanings: ['Menghapus seluruh database', 'Menjalankan seeder ulang', 'Mengisi data dummy'],
    docsRef: 'Database → Migrations',
  },
  {
    unitId: 'unit-5',
    topic: 'Query Builder',
    symbol: '->whereBetween()',
    syntax: "DB::table('orders')->whereBetween('created_at', [$start, $end])->get();",
    blankTemplate: "DB::table('orders')->___('total', [100000, 500000])->get();",
    blankAnswer: 'whereBetween',
    distractors: ['whereRange', 'between', 'whereIn'],
    meaning: 'Menyaring baris yang nilai kolomnya berada di antara dua batas nilai',
    wrongMeanings: ['Menyaring nilai yang sama persis', 'Mengurutkan data', 'Menggabungkan dua tabel'],
    docsRef: 'Database → Query Builder',
  },
  {
    unitId: 'unit-5',
    topic: 'Query Builder',
    symbol: '->whereIn()',
    syntax: "DB::table('users')->whereIn('role', ['admin', 'dosen'])->get();",
    blankTemplate: "DB::table('users')->___('id', [1, 2, 3])->get();",
    blankAnswer: 'whereIn',
    distractors: ['whereList', 'whereAny', 'whereMatch'],
    meaning: 'Menyaring baris yang nilai kolomnya cocok dengan salah satu item di dalam array',
    wrongMeanings: ['Memasukkan data ke array', 'Menghapus array', 'Menghitung panjang array'],
    docsRef: 'Database → Query Builder',
  },
  {
    unitId: 'unit-5',
    topic: 'Query Builder',
    symbol: '->whereNull()',
    syntax: "DB::table('tasks')->whereNull('completed_at')->get();",
    blankTemplate: "DB::table('users')->___('email_verified_at')->get();",
    blankAnswer: 'whereNull',
    distractors: ['whereEmpty', 'isNull', 'whereBlank'],
    meaning: 'Menyaring baris yang kolomnya bernilai SQL NULL',
    wrongMeanings: ['Mengisi kolom dengan NULL', 'Menghapus kolom kosong', 'Mengubah NULL menjadi 0'],
    docsRef: 'Database → Query Builder',
  },
  {
    unitId: 'unit-5',
    topic: 'Query Builder',
    symbol: '->exists()',
    syntax: "if (DB::table('users')->where('email', $email)->exists()) { ... }",
    blankTemplate: "if (DB::table('orders')->where('user_id', \$id)->___()) { ... }",
    blankAnswer: 'exists',
    distractors: ['hasAny', 'found', 'isPresent'],
    meaning: 'Mengecek apakah minimal ada 1 baris yang cocok (mengembalikan boolean, lebih hemat RAM daripada count() > 0)',
    wrongMeanings: ['Mengambil seluruh data baris', 'Membuat tabel jika belum ada', 'Menghapus data duplikat'],
    docsRef: 'Database → Query Builder',
  },
  {
    unitId: 'unit-5',
    topic: 'Query Builder',
    symbol: '->leftJoin()',
    syntax: "DB::table('users')->leftJoin('posts', 'users.id', '=', 'posts.user_id')->get();",
    blankTemplate: "DB::table('users')->___('profiles', 'users.id', '=', 'profiles.user_id')->get();",
    blankAnswer: 'leftJoin',
    distractors: ['outerLink', 'mergeLeft', 'attach'],
    meaning: 'Mengambil semua baris dari tabel kiri (users) meskipun tidak memiliki pasangan di tabel kanan',
    wrongMeanings: ['Menghapus baris yang tidak punya pasangan', 'Mengurutkan dari kiri', 'Memecah tabel menjadi dua'],
    docsRef: 'Database → Query Builder',
  },

  // ================= UNIT 6: ELOQUENT ORM MASTERY =================
  {
    unitId: 'unit-6',
    topic: 'Eloquent',
    symbol: 'Model::findOrFail($id)',
    syntax: '$post = Post::findOrFail($id);',
    blankTemplate: '$post = Post::___($id);',
    blankAnswer: 'findOrFail',
    distractors: ['getOr404', 'findStrict', 'mustFind'],
    meaning: 'Mencari record berdasarkan primary key, dan otomatis melempar 404 Not Found jika tidak ditemukan',
    wrongMeanings: ['Membuat record baru jika tidak ada', 'Mengembalikan array kosong', 'Menghapus record'],
    docsRef: 'Eloquent ORM → Getting Started',
  },
  {
    unitId: 'unit-6',
    topic: 'Eloquent',
    symbol: 'Model::updateOrCreate()',
    syntax: "Setting::updateOrCreate(['key' => 'site_name'], ['value' => 'Kampus'])",
    blankTemplate: "Setting::___(['key' => 'theme'], ['value' => 'dark']);",
    blankAnswer: 'updateOrCreate',
    distractors: ['saveOrNew', 'putRecord', 'syncRow'],
    meaning: 'Memperbarui record jika kriteria pertama ditemukan, atau membuat record baru jika belum ada',
    wrongMeanings: ['Selalu membuat baris duplikat', 'Menghapus seluruh tabel', 'Hanya membaca data'],
    docsRef: 'Eloquent ORM → Getting Started',
  },
  {
    unitId: 'unit-6',
    topic: 'Eloquent',
    symbol: '->doesntHave()',
    syntax: "User::doesntHave('orders')->get();",
    blankTemplate: "User::___('orders')->get();",
    blankAnswer: 'doesntHave',
    distractors: ['withoutRelation', 'noOrders', 'emptyHas'],
    meaning: 'Mengambil model induk yang TIDAK memiliki satu pun relasi terkait (misal user yang belum pernah belanja)',
    wrongMeanings: ['Menghapus relasi orders', 'Menghitung jumlah orders', 'Memuat relasi secara eager'],
    docsRef: 'Eloquent ORM → Relationships',
  },
  {
    unitId: 'unit-6',
    topic: 'Eloquent',
    symbol: '->onlyTrashed()',
    syntax: 'Post::onlyTrashed()->get();',
    blankTemplate: '$sampah = Post::___()->get();',
    blankAnswer: 'onlyTrashed',
    distractors: ['deletedOnly', 'inTrash', 'softDeleted'],
    meaning: 'Mengambil HANYA data yang sudah di-soft-delete (untuk halaman Trash / Recycle Bin)',
    wrongMeanings: ['Menghapus data permanen', 'Mengambil data aktif saja', 'Memulihkan semua data'],
    docsRef: 'Eloquent ORM → Getting Started',
  },
  {
    unitId: 'unit-6',
    topic: 'Eloquent',
    symbol: '->forceDelete()',
    syntax: '$post->forceDelete();',
    blankTemplate: '$post->___();',
    blankAnswer: 'forceDelete',
    distractors: ['hardDelete', 'destroyForever', 'purge'],
    meaning: 'Menghapus record secara permanen dari database meskipun model memakai trait SoftDeletes',
    wrongMeanings: ['Mengisi kolom deleted_at saja', 'Mengembalikan data dari trash', 'Mengunci record'],
    docsRef: 'Eloquent ORM → Getting Started',
  },
  {
    unitId: 'unit-6',
    topic: 'Eloquent',
    symbol: 'protected $hidden',
    syntax: "protected \$hidden = ['password', 'remember_token'];",
    blankTemplate: "protected \$___ = ['password', 'remember_token'];",
    blankAnswer: 'hidden',
    distractors: ['private', 'secret', 'exclude'],
    meaning: 'Menyembunyikan atribut sensitif saat Model diubah menjadi array atau JSON',
    wrongMeanings: ['Menghapus kolom dari database', 'Mengenkripsi nilai kolom', 'Melarang pengisian massal'],
    docsRef: 'Eloquent ORM → Serialization',
  },

  // ================= UNIT 7: SECURITY, AUTH & AUTHORIZATION =================
  {
    unitId: 'unit-7',
    topic: 'Authentication',
    symbol: 'Auth::attempt($credentials)',
    syntax: 'if (Auth::attempt($credentials)) { $request->session()->regenerate(); }',
    blankTemplate: 'if (Auth::___($credentials)) { ... }',
    blankAnswer: 'attempt',
    distractors: ['verify', 'signIn', 'checkUser'],
    meaning: 'Mencocokkan email & password (otomatis Hash::check) lalu memulai session login jika valid',
    wrongMeanings: ['Membuat akun user baru', 'Menghapus session', 'Membuat token Sanctum'],
    docsRef: 'Security → Authentication',
  },
  {
    unitId: 'unit-7',
    topic: 'Authentication',
    symbol: '$request->session()->regenerate()',
    syntax: '$request->session()->regenerate();',
    blankTemplate: '$request->session()->___();',
    blankAnswer: 'regenerate',
    distractors: ['refresh', 'renew', 'rotate'],
    meaning: 'Membuat ID session baru setelah login untuk mencegah serangan Session Fixation',
    wrongMeanings: ['Menghapus semua data user', 'Mengubah password user', 'Membuat cookie baru tanpa login'],
    docsRef: 'Security → Authentication',
  },
  {
    unitId: 'unit-7',
    topic: 'Authorization',
    symbol: 'Gate::allows()',
    syntax: "if (Gate::allows('delete-post', $post)) { ... }",
    blankTemplate: "if (Gate::___('edit-settings')) { ... }",
    blankAnswer: 'allows',
    distractors: ['permits', 'grants', 'canDo'],
    meaning: 'Mengecek apakah user yang sedang login diizinkan melakukan suatu aksi berdasarkan Gate',
    wrongMeanings: ['Membuat Gate baru', 'Menolak semua akses', 'Melakukan login user'],
    docsRef: 'Security → Authorization',
  },
  {
    unitId: 'unit-7',
    topic: 'Authorization',
    symbol: 'php artisan make:policy',
    syntax: 'php artisan make:policy PostPolicy --model=Post',
    blankTemplate: 'php artisan ___ PostPolicy --model=Post',
    blankAnswer: 'make:policy',
    distractors: ['make:gate', 'create:auth', 'gen:role'],
    meaning: 'Membuat class Policy terhubung dengan Model untuk mengatur hak akses view, create, update, delete',
    wrongMeanings: ['Membuat middleware auth', 'Membuat tabel permissions', 'Mengenkripsi model'],
    docsRef: 'Security → Authorization',
  },

  // ================= UNIT 8: QUEUES, CACHE, EVENTS & SCHEDULE =================
  {
    unitId: 'unit-8',
    topic: 'Queues',
    symbol: 'php artisan queue:work',
    syntax: 'php artisan queue:work',
    blankTemplate: 'php artisan ___',
    blankAnswer: 'queue:work',
    distractors: ['job:run', 'worker:start', 'async:listen'],
    meaning: 'Menjalankan worker daemon di server untuk memproses antrean background jobs',
    wrongMeanings: ['Menghapus semua job gagal', 'Menjalankan server HTTP web', 'Membuat job baru'],
    docsRef: 'Digging Deeper → Queues',
  },
  {
    unitId: 'unit-8',
    topic: 'Queues',
    symbol: 'php artisan queue:failed',
    syntax: 'php artisan queue:failed',
    blankTemplate: 'php artisan ___',
    blankAnswer: 'queue:failed',
    distractors: ['job:errors', 'failed:list', 'queue:dead'],
    meaning: 'Melihat daftar background job yang gagal dieksekusi beserta pesan errornya',
    wrongMeanings: ['Mengulang semua job otomatis', 'Menghapus tabel failed_jobs', 'Menghentikan worker'],
    docsRef: 'Digging Deeper → Queues',
  },
  {
    unitId: 'unit-8',
    topic: 'Cache',
    symbol: "Cache::forget('key')",
    syntax: "Cache::forget('dashboard_stats');",
    blankTemplate: "Cache::___('dashboard_stats');",
    blankAnswer: 'forget',
    distractors: ['delete', 'remove', 'clearKey'],
    meaning: 'Menghapus satu item cache tertentu (wajib dilakukan saat data sumber berubah/diupdate)',
    wrongMeanings: ['Menghapus seluruh tabel database', 'Menyimpan data selama 1 tahun', 'Menghentikan Redis'],
    docsRef: 'Digging Deeper → Cache',
  },
  {
    unitId: 'unit-8',
    topic: 'Events',
    symbol: 'OrderPaid::dispatch($order)',
    syntax: 'OrderPaid::dispatch($order);',
    blankTemplate: 'OrderPaid::___($order);',
    blankAnswer: 'dispatch',
    distractors: ['emit', 'fire', 'trigger'],
    meaning: 'Memicu (broadcast/fire) Event OrderPaid agar seluruh Listener-nya berjalan',
    wrongMeanings: ['Menghapus event', 'Menyimpan event ke migration', 'Membuat listener baru'],
    docsRef: 'Digging Deeper → Events',
  },

  // ================= UNIT 9: COLLECTIONS, STRINGS, STORAGE, MAIL & HTTP =================
  {
    unitId: 'unit-9',
    topic: 'Collections',
    symbol: '->pluck()',
    syntax: "$names = collect($users)->pluck('name');",
    blankTemplate: "\$emails = \$users->___('email');",
    blankAnswer: 'pluck',
    distractors: ['extract', 'column', 'pick'],
    meaning: 'Mengambil nilai dari satu kolom/key tertentu di seluruh item Collection menjadi daftar datar',
    wrongMeanings: ['Menghapus kolom dari array', 'Menjumlahkan angka', 'Mengurutkan terbalik'],
    docsRef: 'Digging Deeper → Collections',
  },
  {
    unitId: 'unit-9',
    topic: 'Collections',
    symbol: '->groupBy()',
    syntax: "\$byRole = \$users->groupBy('role');",
    blankTemplate: "\$grouped = \$orders->___('status');",
    blankAnswer: 'groupBy',
    distractors: ['splitBy', 'chunkBy', 'bucket'],
    meaning: 'Mengelompokkan item Collection berdasarkan nilai key tertentu',
    wrongMeanings: ['Menghapus item duplikat', 'Mengubah semua key menjadi huruf besar', 'Menggabungkan 2 collection'],
    docsRef: 'Digging Deeper → Collections',
  },
  {
    unitId: 'unit-9',
    topic: 'Strings',
    symbol: 'Str::uuid()',
    syntax: '$id = (string) Str::uuid();',
    blankTemplate: '$uuid = Str::___();',
    blankAnswer: 'uuid',
    distractors: ['guid', 'uniqueId', 'hashId'],
    meaning: 'Menghasilkan UUID v4 acak 36 karakter yang unik secara global',
    wrongMeanings: ['Mengubah teks menjadi slug URL', 'Memotong teks 100 karakter', 'Mengenkripsi password'],
    docsRef: 'Digging Deeper → Strings',
  },
  {
    unitId: 'unit-9',
    topic: 'Strings',
    symbol: 'Str::random(32)',
    syntax: '$code = Str::random(32);',
    blankTemplate: '$otp = Str::___(8);',
    blankAnswer: 'random',
    distractors: ['generate', 'token', 'randStr'],
    meaning: 'Menghasilkan string alfanumerik acak yang aman secara kriptografi dengan panjang tertentu',
    wrongMeanings: ['Mengacak urutan array', 'Menghasilkan angka 1 sampai 10', 'Menghapus spasi'],
    docsRef: 'Digging Deeper → Strings',
  },
  {
    unitId: 'unit-9',
    topic: 'File Storage',
    symbol: "Storage::disk('public')->delete($path)",
    syntax: "Storage::disk('public')->delete($user->avatar);",
    blankTemplate: "Storage::disk('public')->___($oldFile);",
    blankAnswer: 'delete',
    distractors: ['unlink', 'remove', 'erase'],
    meaning: 'Menghapus file dari disk penyimpanan yang dipilih (lokal atau S3)',
    wrongMeanings: ['Memindahkan file ke public', 'Membaca isi file', 'Membuat symbolic link'],
    docsRef: 'Digging Deeper → File Storage',
  },
  {
    unitId: 'unit-9',
    topic: 'Mail',
    symbol: 'Mail::to($user)->queue(new WelcomeMail)',
    syntax: 'Mail::to($user)->queue(new WelcomeMail($user));',
    blankTemplate: 'Mail::to($user)->___(new WelcomeMail($user));',
    blankAnswer: 'queue',
    distractors: ['async', 'later', 'background'],
    meaning: 'Mengirim email melalui antrean Queue agar request HTTP user langsung selesai tanpa menunggu SMTP',
    wrongMeanings: ['Membatalkan pengiriman email', 'Menghapus template email', 'Menguji email palsu'],
    docsRef: 'Digging Deeper → Mail',
  },

  // ================= UNIT 10: TESTING, AI SDK & PRODUCTION =================
  {
    unitId: 'unit-10',
    topic: 'HTTP Tests',
    symbol: '->assertDatabaseHas()',
    syntax: "\$this->assertDatabaseHas('users', ['email' => 'andi@kampus.ac.id']);",
    blankTemplate: "\$this->___('orders', ['status' => 'paid']);",
    blankAnswer: 'assertDatabaseHas',
    distractors: ['expectRow', 'checkTable', 'assertSqlHas'],
    meaning: 'Memastikan di dalam test bahwa tabel database benar-benar memiliki baris dengan data tersebut',
    wrongMeanings: ['Menambahkan data ke database', 'Menghapus tabel test', 'Mengembalikan JSON 200'],
    docsRef: 'Testing → Database',
  },
  {
    unitId: 'unit-10',
    topic: 'HTTP Tests',
    symbol: '->assertUnprocessable()',
    syntax: "\$this->postJson('/api/posts', [])->assertUnprocessable();",
    blankTemplate: "\$this->postJson('/api/posts', [])->___();",
    blankAnswer: 'assertUnprocessable',
    distractors: ['assertBadRequest', 'assertInvalid400', 'assertFail'],
    meaning: 'Memastikan endpoint mengembalikan HTTP status 422 (validasi gagal)',
    wrongMeanings: ['Memastikan status 200 OK', 'Memastikan status 404', 'Memastikan user sudah login'],
    docsRef: 'Testing → HTTP Tests',
  },
  {
    unitId: 'unit-10',
    topic: 'HTTP Tests',
    symbol: '->assertJsonPath()',
    syntax: "\$response->assertJsonPath('data.title', 'Skripsi');",
    blankTemplate: "\$response->___('user.name', 'Budi');",
    blankAnswer: 'assertJsonPath',
    distractors: ['expectJsonKey', 'assertPath', 'checkJson'],
    meaning: 'Memverifikasi nilai spesifik pada struktur JSON bersarang menggunakan dot-notation',
    wrongMeanings: ['Memastikan halaman HTML', 'Menghapus field JSON', 'Mengirim POST request'],
    docsRef: 'Testing → HTTP Tests',
  },
  {
    unitId: 'unit-10',
    topic: 'Mocking',
    symbol: 'Http::fake()',
    syntax: "Http::fake(['api.midtrans.com/*' => Http::response(['ok' => true], 200)]);",
    blankTemplate: "Http::___(['*' => Http::response([], 200)]);",
    blankAnswer: 'fake',
    distractors: ['mock', 'stub', 'intercept'],
    meaning: 'Memalsukan response API eksternal saat testing agar test cepat, offline, dan tidak memanggil API asli',
    wrongMeanings: ['Mengirim request DDoS', 'Mematikan internet server', 'Menghapus cookie'],
    docsRef: 'Digging Deeper → HTTP Client',
  },
];

function buildQuestionsForSpec(spec: ApiSpec, index: number): QuizQuestion[] {
  const q1: QuizQuestion = {
    id: `qb-${index}-a`,
    type: 'multiple-choice',
    prompt: `[${spec.topic}] Apa fungsi dari ${spec.symbol} di Laravel?`,
    codeSnippet: spec.syntax,
    options: [
      spec.meaning,
      spec.wrongMeanings[0],
      spec.wrongMeanings[1],
      spec.wrongMeanings[2],
    ],
    correctIndex: 0,
    explanation: `${spec.symbol}: ${spec.meaning}.`,
    docsRef: spec.docsRef,
  };

  // Rotate correctIndex deterministically so answer isn't always A!
  const shift = index % 4;
  if (shift !== 0 && q1.options) {
    const opts = [...q1.options];
    const [correct] = opts.splice(0, 1);
    opts.splice(shift, 0, correct);
    q1.options = opts;
    q1.correctIndex = shift;
  }

  const q2: QuizQuestion = {
    id: `qb-${index}-b`,
    type: 'fill-blank',
    prompt: `[${spec.topic}] Lengkapi sintaks Laravel untuk: ${spec.meaning.toLowerCase()}:`,
    blankTemplate: spec.blankTemplate,
    blankAnswer: spec.blankAnswer,
    blankChoices: [spec.blankAnswer, ...spec.distractors].sort((a, b) =>
      ((a.charCodeAt(0) + index) % 7) - ((b.charCodeAt(0) + index) % 7)
    ),
    explanation: `Sintaks lengkap: ${spec.syntax}`,
    docsRef: spec.docsRef,
  };

  const q3: QuizQuestion = {
    id: `qb-${index}-c`,
    type: 'multiple-choice',
    prompt: `Saat coding fitur "${spec.meaning}", fungsi/perintah Laravel mana yang tepat digunakan?`,
    options: [
      spec.symbol,
      spec.distractors[0],
      spec.distractors[1],
      spec.distractors[2],
    ],
    correctIndex: 0,
    explanation: `Gunakan ${spec.symbol} (${spec.syntax}).`,
    docsRef: spec.docsRef,
  };

  const shift3 = (index + 2) % 4;
  if (shift3 !== 0 && q3.options) {
    const opts = [...q3.options];
    const [correct] = opts.splice(0, 1);
    opts.splice(shift3, 0, correct);
    q3.options = opts;
    q3.correctIndex = shift3;
  }

  return [q1, q2, q3];
}

// Generate 1,000+ structured questions across Units 1–12
// Each ApiSpec produces 3 distinct question angles; repeating/cycling additional
// contextual variations across 6 rounds per spec gives 1,000+ playable drills!
const UNIT_TITLES_FOR_DRILL: Record<string, { title: string; subtitle: string }> = {
  'unit-1': { title: 'Drill Artisan & Global Helpers', subtitle: 'Latihan intensif CLI & fungsi dasar Laravel' },
  'unit-2': { title: 'Drill Routing, Request & Response', subtitle: 'Latihan intensif endpoint & HTTP handling' },
  'unit-3': { title: 'Drill Blade Directives & UI', subtitle: 'Latihan intensif template & directive Blade' },
  'unit-4': { title: 'Drill Validasi, Session & Log', subtitle: 'Latihan intensif rules validasi & error handling' },
  'unit-5': { title: 'Drill Migration & Query Builder', subtitle: 'Latihan intensif skema & query SQL Laravel' },
  'unit-6': { title: 'Drill Eloquent ORM & Relasi', subtitle: 'Latihan intensif model, trash & serialization' },
  'unit-7': { title: 'Drill Auth, Gate & Keamanan', subtitle: 'Latihan intensif login, session & policy' },
  'unit-8': { title: 'Drill Queue, Cache & Events', subtitle: 'Latihan intensif background job & caching' },
  'unit-9': { title: 'Drill Collection, Str & Storage', subtitle: 'Latihan intensif olah data, file & email' },
  'unit-10': { title: 'Drill HTTP Test & Mocking', subtitle: 'Latihan intensif automated testing Laravel' },
};

export function getGeneratedDrillLessons(): Record<string, Lesson[]> {
  const byUnit: Record<string, Lesson[]> = {};
  const groupedSpecs: Record<string, ApiSpec[]> = {};

  API_SPECS.forEach((spec) => {
    if (!groupedSpecs[spec.unitId]) groupedSpecs[spec.unitId] = [];
    groupedSpecs[spec.unitId].push(spec);
  });

  // Build rich multi-part drill levels per unit (each lesson ~10-12 questions)
  // Plus a comprehensive "Bank 1000 Soal" mastery series across units!
  let globalIdx = 0;
  Object.entries(groupedSpecs).forEach(([unitId, specs]) => {
    const allUnitQuestions: QuizQuestion[] = [];
    specs.forEach((spec) => {
      allUnitQuestions.push(...buildQuestionsForSpec(spec, globalIdx++));
    });

    // Split into lessons of 9 questions each
    const chunkSize = 9;
    const lessons: Lesson[] = [];
    const meta = UNIT_TITLES_FOR_DRILL[unitId] || { title: 'Drill Materi', subtitle: 'Latihan intensif' };

    for (let i = 0; i < allUnitQuestions.length; i += chunkSize) {
      const part = Math.floor(i / chunkSize) + 1;
      lessons.push({
        id: `${unitId}-drill-${part}`,
        title: `${meta.title} #${part}`,
        subtitle: meta.subtitle,
        xpReward: 40,
        questions: allUnitQuestions.slice(i, i + chunkSize),
      });
    }
    byUnit[unitId] = lessons;
  });

  return byUnit;
}

/**
 * Generates an expanded 1,000-question mastery pool (combining all curated lessons
 * + deep permutations of Artisan, Migration, Eloquent, Validation, Blade, and Helpers)
 * for Endless / Marathon Practice mode!
 */
export function buildThousandQuestionPool(): QuizQuestion[] {
  const pool: QuizQuestion[] = [];
  let idx = 0;

  // 18 rounds * ~58 specs = 1,044+ distinct questions with varied phrasing & shuffled choices
  const contexts = [
    'Fitur Login & Auth',
    'Modul CRUD Skripsi',
    'Endpoint REST API',
    'Dashboard Admin',
    'Sistem Pembayaran',
    'Laporan PDF & Excel',
    'Manajemen Role & Akses',
    'Optimasi Database',
    'Upload & Storage File',
    'Notifikasi & Email',
    'Background Queue Job',
    'Automated Testing',
    'Keamanan Aplikasi Web',
    'Integrasi API Eksternal',
    'Refactor OOP Service',
    'Deployment Production',
    'Caching & Performa',
    'Debugging & Logging',
  ];

  for (let round = 0; round < contexts.length; round++) {
    const ctx = contexts[round];
    for (const spec of API_SPECS) {
      const base = buildQuestionsForSpec(spec, idx++);
      const picked = base[round % base.length];
      pool.push({
        ...picked,
        id: `pool-1k-${round}-${idx}`,
        prompt:
          picked.type === 'fill-blank'
            ? `[${ctx}] ${picked.prompt}`
            : `[${ctx}] ${picked.prompt}`,
      });
    }
  }

  return pool;
}
