import type { CodingProject, Unit } from '../types/game';

export const EXTRA_UNITS_TA: Unit[] = [
  {
    id: 'unit-11',
    number: 11,
    title: 'OOP PHP, ERD, Keamanan & Sidang TA',
    description: 'OOP (Class, Inheritance, Interface, Trait), MVC, Normalisasi & ERD, Keamanan Web & Pengujian Sistem.',
    color: '#f59e0b',
    shadowColor: '#d97706',
    iconName: 'GraduationCap',
    docsChapters: [
      'OOP PHP (Class, Inheritance, Interface, Trait)',
      'Arsitektur MVC & Normalisasi ERD (1NF-3NF)',
      'Keamanan (CSRF, XSS, SQLi, Hash vs Crypt)',
      'Pengujian Sistem (Blackbox, PHPUnit & Pest)',
    ],
    projectId: 'proj-11',
    guidebook: [
      {
        heading: '1. OOP di Laravel (Yang Paling Sering Ditanya Saat Sidang)',
        body: 'Laravel dibangun 100% di atas OOP PHP modern. Controller mewarisi (extends) class Controller, Model memakai Trait (use HasFactory, SoftDeletes), dan Service/Repository sering memakai Interface (implements PaymentInterface) agar mudah di-swap lewat Service Container.',
        code: `interface PaymentInterface {\n    public function pay(int $amount): string;\n}\n\nclass MidtransService implements PaymentInterface {\n    public function __construct(private string $serverKey) {}\n    public function pay(int $amount): string {\n        return "Paid Rp{$amount}";\n    }\n}`,
        tip: 'Bedakan: extends = pewarisan 1 parent class (Inheritance), implements = kontrak method dari Interface, use di dalam class = menyisipkan Trait.',
      },
      {
        heading: '2. Normalisasi Database & Keamanan Web',
        body: '1NF (nilai atomik, tanpa kolom berulang), 2NF (tidak ada partial dependency), 3NF (tidak ada transitive dependency). Untuk keamanan: Eloquent/Query Builder mencegah SQL Injection lewat PDO Parameter Binding, {{ }} Blade mencegah XSS, @csrf mencegah CSRF, dan Hash::make() mengamankan password satu arah.',
      },
    ],
    lessons: [
      {
        id: 'u11-l1',
        title: 'OOP: Class, Visibility & Constructor',
        subtitle: 'public, protected, private & Constructor Promotion',
        xpReward: 40,
        questions: [
          {
            id: 'u11-l1-q1',
            type: 'multiple-choice',
            prompt: 'Apa perbedaan visibility protected dan private pada properti/method di dalam class PHP?',
            options: [
              'protected bisa diakses oleh class itu sendiri dan class turunannya (extends), sedangkan private hanya bisa diakses di dalam class itu sendiri',
              'private bisa diakses dari luar class',
              'protected sama dengan public',
              'private hanya untuk fungsi static',
            ],
            correctIndex: 0,
            explanation: 'Di Model Eloquent, properti seperti $fillable dan $casts memakai protected agar bisa dibaca oleh parent class Model.',
            docsRef: 'OOP PHP → Encapsulation',
          },
          {
            id: 'u11-l1-q2',
            type: 'code-order',
            prompt: 'Susun Constructor Property Promotion (PHP 8+) untuk menyuntikkan OrderService ke dalam Controller:',
            tokens: ['public function __construct(', 'private OrderService $orderService', ') {}'],
            distractorTokens: ['$this->orderService = null;', 'static'],
            explanation: 'Constructor Property Promotion otomatis membuat properti $this->orderService tanpa perlu deklarasi terpisah.',
            docsRef: 'OOP PHP → Constructor Promotion',
          },
          {
            id: 'u11-l1-q3',
            type: 'multiple-choice',
            prompt: 'Kapan kita menggunakan keyword self:: dibanding $this-> di dalam class PHP?',
            options: [
              'self:: untuk mengakses properti/method static atau konstanta class, sedangkan $this-> untuk object instance',
              'Keduanya bisa dipakai bergantian tanpa perbedaan',
              '$this-> hanya untuk array',
              'self:: hanya untuk Blade',
            ],
            correctIndex: 0,
            explanation: 'Contoh di Laravel: self::STATUS_PAID untuk konstanta class, dan $this->save() untuk instance Model.',
            docsRef: 'OOP PHP → Static vs Instance',
          },
        ],
      },
      {
        id: 'u11-l2',
        title: 'OOP: Inheritance, Interface & Trait',
        subtitle: 'extends, implements, abstract & use Trait',
        xpReward: 40,
        questions: [
          {
            id: 'u11-l2-q1',
            type: 'multiple-choice',
            prompt: 'Mengapa PHP menggunakan Trait (seperti use HasFactory, SoftDeletes;) di dalam Model Laravel?',
            options: [
              'Karena PHP hanya mendukung single inheritance (1 extends), sehingga Trait dipakai untuk berbagi method ke banyak class berbeda',
              'Karena Trait lebih cepat dari SQL',
              'Untuk menggantikan database migration',
              'Agar class tidak bisa di-instansiasi',
            ],
            correctIndex: 0,
            explanation: 'Model Laravel sudah extends Model, jadi fitur tambahan seperti SoftDeletes dan HasApiTokens dimasukkan lewat Trait.',
            docsRef: 'OOP PHP → Traits',
          },
          {
            id: 'u11-l2-q2',
            type: 'fill-blank',
            prompt: 'Keyword untuk mewajibkan sebuah class mengikuti kontrak method yang didefinisikan oleh Interface:',
            blankTemplate: 'class QrisPayment ___ PaymentGatewayInterface',
            blankAnswer: 'implements',
            blankChoices: ['implements', 'extends', 'uses', 'inherits'],
            explanation: 'Class memakai extends untuk parent class/abstract class, dan implements untuk Interface.',
            docsRef: 'OOP PHP → Interfaces & Polymorphism',
          },
          {
            id: 'u11-l2-q3',
            type: 'multiple-choice',
            prompt: 'Apa itu Polymorphism dalam OOP yang sering diterapkan di Laravel?',
            options: [
              'Berbagai class berbeda (Midtrans, Xendit, Stripe) mengimplementasikan Interface yang sama sehingga Controller cukup memanggil $gateway->pay() tanpa peduli implementasi aslinya',
              'Menghapus semua class dan memakai fungsi prosedural',
              'Mengubah nama tabel database secara otomatis',
              'Membuat tampilan Blade responsif',
            ],
            correctIndex: 0,
            explanation: 'Polymorphism membuat kode mudah di-extend untuk fitur baru tanpa mengubah kode Controller yang sudah ada (Open/Closed Principle).',
            docsRef: 'OOP PHP → Polymorphism',
          },
        ],
      },
      {
        id: 'u11-l3',
        title: 'MVC, Normalisasi & Relasi ERD',
        subtitle: '1NF, 2NF, 3NF, Foreign Key & Pivot Table',
        xpReward: 40,
        questions: [
          {
            id: 'u11-l3-q1',
            type: 'multiple-choice',
            prompt: 'Dalam arsitektur MVC Laravel, di mana seharusnya logika query database dan aturan relasi tabel diletakkan?',
            options: [
              'Di Model (dan/atau Service/Repository), bukan menumpuk di View Blade',
              'Di dalam file CSS',
              'Langsung di tag <script> HTML',
              'Di file .env',
            ],
            correctIndex: 0,
            explanation: 'Model menangani data & relasi, View (Blade) menampilkan UI, dan Controller menjembatani Request dengan Model & View.',
            docsRef: 'Arsitektur → MVC',
          },
          {
            id: 'u11-l3-q2',
            type: 'multiple-choice',
            prompt: 'Sebuah tabel mahasiswa menyimpan kolom (nim, nama, id_prodi, nama_prodi). Pelanggaran normalisasi apa yang terjadi?',
            options: [
              'Melanggar 3NF (Transitive Dependency), karena nama_prodi bergantung pada id_prodi, bukan langsung ke primary key nim',
              'Melanggar 1NF karena ada huruf kapital',
              'Sudah sempurna 3NF',
              'Melanggar CSRF protection',
            ],
            correctIndex: 0,
            explanation: 'Solusinya: pisahkan tabel prodi (id, nama_prodi) dan simpan hanya prodi_id (foreign key) di tabel mahasiswa.',
            docsRef: 'Database → Normalisasi ERD',
          },
          {
            id: 'u11-l3-q3',
            type: 'multiple-choice',
            prompt: 'Jika di ERD ada relasi Many-to-Many antara Mahasiswa dan MataKuliah, apa yang wajib dibuat di database relasional (MySQL/PostgreSQL)?',
            options: [
              'Tabel perantara / pivot table (misal krs atau mahasiswa_mata_kuliah) yang menyimpan mahasiswa_id dan mata_kuliah_id',
              'Menyimpan array ID dipisahkan koma di satu kolom VARCHAR',
              'Menggabungkan kedua tabel menjadi 1 tabel raksasa',
              'Menghapus primary key',
            ],
            correctIndex: 0,
            explanation: 'Pivot table menjaga data tetap memenuhi 1NF dan bisa diakses di Eloquent dengan belongsToMany().',
            docsRef: 'Database → ERD & Relationships',
          },
        ],
      },
      {
        id: 'u11-l4',
        title: 'Keamanan & Pengujian Sistem TA',
        subtitle: 'CSRF, XSS, SQLi, Blackbox vs PHPUnit/Pest',
        xpReward: 45,
        questions: [
          {
            id: 'u11-l4-q1',
            type: 'multiple-choice',
            prompt: 'Bagaimana cara Laravel melindungi aplikasi dari serangan SQL Injection secara default?',
            options: [
              'Menggunakan PDO Prepared Statements (parameter binding) pada Eloquent dan Query Builder',
              'Menghapus seluruh huruf vokal dari input',
              'Menggunakan @csrf di setiap query',
              'Menonaktifkan database saat malam hari',
            ],
            correctIndex: 0,
            explanation: 'Selama tidak menggabungkan string input user langsung ke DB::raw(), PDO binding memisahkan data dari perintah SQL.',
            docsRef: 'Security → SQL Injection',
          },
          {
            id: 'u11-l4-q2',
            type: 'multiple-choice',
            prompt: 'Apa perbedaan utama Blackbox Testing dan Automated Testing (PHPUnit / Pest) pada BAB Pengujian Skripsi?',
            options: [
              'Blackbox menguji fungsionalitas dari sisi input-output pengguna tanpa melihat kode, sedangkan PHPUnit/Pest menguji unit/endpoint kode secara otomatis lewat skrip',
              'Blackbox hanya untuk aplikasi mobile',
              'PHPUnit tidak bisa menguji database',
              'Keduanya istilah untuk hal yang sama',
            ],
            correctIndex: 0,
            explanation: 'Menggabungkan Blackbox Testing (skenario UI) dan Feature/Unit Testing (Pest/PHPUnit) membuat BAB Pengujian TA sangat kuat!',
            docsRef: 'Testing → Metodologi Pengujian TA',
          },
        ],
      },
    ],
  },
  {
    id: 'unit-12',
    number: 12,
    title: 'Ekosistem TA: Filament, Spatie, Livewire & PDF',
    description: 'Filament Admin, Spatie Role/Permission, Livewire & Inertia.js, Maatwebsite Excel & DomPDF.',
    color: '#6366f1',
    shadowColor: '#4f46e5',
    iconName: 'Layers',
    docsChapters: [
      'Filament (Admin Panel CRUD Cepat)',
      'Spatie Laravel-Permission (Role & Permission)',
      'Livewire & Inertia.js',
      'Maatwebsite Excel & DomPDF',
    ],
    projectId: 'proj-12',
    guidebook: [
      {
        heading: '1. Filament & Spatie Laravel-Permission',
        body: 'Filament memungkinkan kamu membangun Admin Panel CRUD lengkap dalam hitungan menit lewat Resource (form() dan table()). Untuk hak akses (Admin, Dosen, Mahasiswa), pasang spatie/laravel-permission lalu gunakan trait HasRoles pada Model User.',
        code: `$user->assignRole('admin');\nif ($user->hasRole('admin')) { ... }\nRoute::middleware(['role:admin|dosen'])->group(...);`,
      },
      {
        heading: '2. Livewire, Inertia, Excel & DomPDF',
        body: 'Livewire membuat UI interaktif langsung di PHP tanpa menulis API manual (wire:model, wire:click). Inertia.js menjembatani Laravel dengan React/Vue tanpa REST API terpisah. Untuk laporan TA, gunakan Maatwebsite Excel (Excel::download) dan DomPDF (Pdf::loadView).',
      },
    ],
    lessons: [
      {
        id: 'u12-l1',
        title: 'Filament Admin Panel',
        subtitle: 'make:filament-resource, form() & table()',
        xpReward: 40,
        questions: [
          {
            id: 'u12-l1-q1',
            type: 'fill-blank',
            prompt: 'Perintah Artisan untuk men-generate Filament Resource lengkap dengan halaman List, Create, dan Edit dari Model Product:',
            blankTemplate: 'php artisan make:___ Product --generate',
            blankAnswer: 'filament-resource',
            blankChoices: ['filament-resource', 'filament-crud', 'admin-panel', 'resource-ui'],
            explanation: '--generate otomatis membaca kolom tabel di database dan membuatkan Form & Table Filament.',
            docsRef: 'Ekosistem → Filament',
          },
          {
            id: 'u12-l1-q2',
            type: 'multiple-choice',
            prompt: 'Di dalam Filament Resource, dua method statis utama apa yang mengatur input form dan kolom tabel?',
            options: [
              'form(Form $form) dan table(Table $table)',
              'render() dan mount()',
              'up() dan down()',
              'index() dan store()',
            ],
            correctIndex: 0,
            explanation: 'form() mendefinisikan komponen seperti TextInput::make("name"), sedangkan table() mendefinisikan TextColumn::make("name").',
            docsRef: 'Ekosistem → Filament',
          },
        ],
      },
      {
        id: 'u12-l2',
        title: 'Spatie Laravel-Permission',
        subtitle: 'HasRoles, assignRole, can & middleware role',
        xpReward: 40,
        questions: [
          {
            id: 'u12-l2-q1',
            type: 'code-order',
            prompt: 'Susun cara memberikan role "dosen" kepada $user lalu mengecek apakah user tersebut memiliki permission "approve skripsi":',
            tokens: ["$user->assignRole('dosen');", 'if ($user->can(', "'approve skripsi'", ')) { /* izinkan */ }'],
            distractorTokens: ["$user->setRole('dosen')", "Role::check('dosen')"],
            explanation: 'Spatie terintegrasi penuh dengan Gate Laravel sehingga $user->can("nama_permission") dan @can di Blade langsung bekerja.',
            docsRef: 'Ekosistem → Spatie Permission',
          },
          {
            id: 'u12-l2-q2',
            type: 'fill-blank',
            prompt: 'Trait dari Spatie yang wajib ditambahkan ke dalam class User extends Authenticatable:',
            blankTemplate: 'use Spatie\\Permission\\Traits\\___;',
            blankAnswer: 'HasRoles',
            blankChoices: ['HasRoles', 'HasPermissionsOnly', 'WithRole', 'Roleable'],
            explanation: 'Trait HasRoles menyediakan method assignRole(), syncRoles(), hasRole(), dan givePermissionTo().',
            docsRef: 'Ekosistem → Spatie Permission',
          },
        ],
      },
      {
        id: 'u12-l3',
        title: 'Livewire & Inertia.js',
        subtitle: 'wire:model, wire:click & Inertia::render',
        xpReward: 40,
        questions: [
          {
            id: 'u12-l3-q1',
            type: 'multiple-choice',
            prompt: 'Di Laravel Livewire, apa fungsi atribut wire:model.live="search" pada tag <input>?',
            options: [
              'Melakukan two-way data binding real-time ke properti $search di class Component PHP tanpa menulis JavaScript fetch()',
              'Mengirim email setiap kali mengetik',
              'Menyimpan input ke localStorage',
              'Mengubah warna input',
            ],
            correctIndex: 0,
            explanation: 'Livewire mengirim request AJAX ringan ke server setiap input berubah dan me-render ulang bagian DOM yang berubah.',
            docsRef: 'Ekosistem → Livewire',
          },
          {
            id: 'u12-l3-q2',
            type: 'fill-blank',
            prompt: 'Di Controller yang memakai Inertia.js + React/Vue, render halaman "Posts/Index" sambil mengirim props $posts:',
            blankTemplate: "return Inertia::___('Posts/Index', ['posts' => \$posts]);",
            blankAnswer: 'render',
            blankChoices: ['render', 'view', 'react', 'json'],
            explanation: 'Inertia::render() mengembalikan HTML pada load pertama dan JSON props saat navigasi SPA berikutnya.',
            docsRef: 'Ekosistem → Inertia.js',
          },
        ],
      },
      {
        id: 'u12-l4',
        title: 'Maatwebsite Excel & DomPDF',
        subtitle: 'Export Excel & Cetak Laporan PDF',
        xpReward: 40,
        questions: [
          {
            id: 'u12-l4-q1',
            type: 'code-order',
            prompt: 'Susun cara mengunduh file Excel laporan menggunakan Maatwebsite Excel di Controller:',
            tokens: ['return Excel::download(', 'new TransaksiExport,', "'laporan-transaksi.xlsx'", ');'],
            distractorTokens: ['Pdf::loadView(', '->toExcel()'],
            explanation: 'Class Export biasanya mengimplementasikan FromCollection dan WithHeadings.',
            docsRef: 'Ekosistem → Maatwebsite Excel',
          },
          {
            id: 'u12-l4-q2',
            type: 'fill-blank',
            prompt: 'Render view Blade "pdf.surat_tugas" menjadi file PDF siap unduh dengan Barryvdh DomPDF:',
            blankTemplate: "return Pdf::___('pdf.surat_tugas', compact('data'))->download('surat.pdf');",
            blankAnswer: 'loadView',
            blankChoices: ['loadView', 'renderBlade', 'fromHtml', 'makePdf'],
            explanation: 'Pdf::loadView($view, $data)->download($filename) atau ->stream() untuk preview di tab browser.',
            docsRef: 'Ekosistem → DomPDF',
          },
        ],
      },
    ],
  },
];

export const EXTRA_PROJECTS_TA: CodingProject[] = [
  {
    id: 'proj-11',
    unitId: 'unit-11',
    title: 'Proyek 11: OOP Interface & Service Binding',
    difficulty: 'Mahir',
    description: 'Terapkan OOP Polymorphism (Interface + Class) dan daftarkan ke Service Container Laravel.',
    scenario: 'Sistem pembayaran TA mendukung QRIS & Transfer Bank menggunakan Interface yang sama.',
    xpReward: 110,
    docsTopics: ['OOP Interface', 'Polymorphism', 'Service Container'],
    starterCode: `<?php
interface PaymentGateway {
    public function pay(int $amount);
}

$app->singleton('gateway', function () {
    return new QrisGateway('QRIS-TA');
});

$gateway = $app->make('gateway');
$status = $gateway->pay(150000);

return response()->json([
    'method' => $gateway->channel,
    'receipt' => $status
]);`,
    solutionCode: `<?php
interface PaymentGateway {
    public function pay(int $amount);
}

$app->singleton('gateway', function () {
    return new QrisGateway('QRIS-TA');
});

$gateway = $app->make('gateway');
$status = $gateway->pay(150000);

return response()->json([
    'method' => $gateway->channel,
    'receipt' => $status
]);`,
    hints: [
      'Gunakan interface PaymentGateway dan daftarkan singleton "gateway" di $app.',
      'Resolve dengan $app->make("gateway") dan panggil ->pay(150000).',
    ],
    tests: [
      { id: 't1', description: 'Mendefinisikan interface PaymentGateway', checkType: 'code-pattern', expected: 'interface PaymentGateway' },
      { id: 't2', description: 'Mendaftarkan ke Service Container', checkType: 'code-pattern', expected: 'singleton(' },
      { id: 't3', description: 'Output mengandung QRIS-TA', checkType: 'output-contains', expected: 'QRIS-TA' },
    ],
  },
  {
    id: 'proj-12',
    unitId: 'unit-12',
    title: 'Proyek 12: Spatie Role + Export Laporan PDF',
    difficulty: 'Tugas Akhir',
    description: 'Cek role "admin" dengan Spatie Permission sebelum men-generate laporan PDF dengan DomPDF.',
    scenario: 'Hanya user dengan role admin yang boleh mengunduh rekapitulasi laporan PDF.',
    xpReward: 130,
    docsTopics: ['Spatie Permission', 'DomPDF', 'Authorization'],
    starterCode: `<?php
$user = User::where('email', 'mhs@kampus.ac.id')->first();
$user->assignRole('admin');

if (!$user->hasRole('admin')) {
    return response()->json(['message' => 'Forbidden'], 403);
}

$pdf = Pdf::loadView('pdf.laporan', ['total' => 25]);

return response()->json([
    'role' => 'admin',
    'file' => 'laporan-ta.pdf',
    'status' => 'PDF Ready'
], 200);`,
    solutionCode: `<?php
$user = User::where('email', 'mhs@kampus.ac.id')->first();
$user->assignRole('admin');

if (!$user->hasRole('admin')) {
    return response()->json(['message' => 'Forbidden'], 403);
}

$pdf = Pdf::loadView('pdf.laporan', ['total' => 25]);

return response()->json([
    'role' => 'admin',
    'file' => 'laporan-ta.pdf',
    'status' => 'PDF Ready'
], 200);`,
    hints: [
      'Gunakan $user->assignRole("admin") dan cek dengan $user->hasRole("admin").',
      'Panggil Pdf::loadView("pdf.laporan", ...).',
    ],
    tests: [
      { id: 't1', description: 'Menggunakan Spatie assignRole() & hasRole()', checkType: 'code-pattern', expected: 'hasRole' },
      { id: 't2', description: 'Memanggil Pdf::loadView()', checkType: 'code-pattern', expected: 'Pdf::loadView' },
      { id: 't3', description: 'Output mengandung PDF Ready', checkType: 'output-contains', expected: 'PDF Ready' },
    ],
  },
];
