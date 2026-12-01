import type { CodingProject } from '../types/game';

export interface SandboxResult {
  statusCode: number;
  responseBody: string;
  isHtml: boolean;
  logs: string[];
  dbTables: Record<string, Record<string, unknown>[]>;
  testResults: { id: string; description: string; passed: boolean }[];
  allPassed: boolean;
  executionMs: number;
  error?: string;
}

function createInitialDb(): Record<string, Record<string, unknown>[]> {
  return {
    users: [
      {
        id: 1,
        name: 'Andi Pratama',
        email: 'mhs@kampus.ac.id',
        password: '$2y$12$hashed_rahasia123',
        role: 'mahasiswa',
      },
    ],
    posts: [
      {
        id: 1,
        user_id: 1,
        title: 'Pengenalan Laravel 13',
        views: 95,
        created_at: '2026-12-01 08:00:00',
      },
    ],
    orders: [],
  };
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Evaluates Laravel/PHP code in-browser with an in-memory Eloquent/DB/Route/Validation/Blade runtime.
 * Works 100% offline in PWA and gives instant feedback!
 */
export function runLaravelSandbox(code: string, project: CodingProject): SandboxResult {
  const start = performance.now();
  const db = createInitialDb();
  const logs: string[] = [];
  let statusCode = 200;
  let responseObj: unknown = null;
  let isHtml = false;
  let htmlOutput = '';

  try {
    const trimmed = code.trim();
    if (!trimmed) {
      throw new Error('Kode masih kosong. Tulis kode Laravel kamu dulu!');
    }

    // Detect syntax sanity (unbalanced braces or parens)
    const openBraces = (trimmed.match(/\{/g) || []).length;
    const closeBraces = (trimmed.match(/\}/g) || []).length;
    if (openBraces !== closeBraces && !trimmed.includes('@forelse')) {
      throw new Error(`SyntaxError: Kurung kurawal { (${openBraces}) dan } (${closeBraces}) tidak seimbang.`);
    }

    // 1. Blade Template Execution
    if (trimmed.includes('@forelse') || trimmed.includes('<div') || trimmed.includes('{{')) {
      isHtml = true;
      const sampleItems = [
        { judul: 'Sistem Informasi Akademik Laravel 13', status: 'Disetujui' },
        { judul: 'Deteksi Plagiarisme Skripsi Berbasis AI', status: 'Review' },
      ];

      let rendered = trimmed.replace(/\{\{--[\s\S]*?--\}\}/g, '');
      const forelseRegex = /@forelse\s*\(\s*\$items\s+as\s+\$item\s*\)([\s\S]*?)@empty([\s\S]*?)@endforelse/;
      const match = rendered.match(forelseRegex);

      if (match) {
        const loopBody = match[1];
        const rows = sampleItems
          .map((item) =>
            loopBody
              .replace(/\{\{\s*\$item\['judul'\]\s*\}\}/g, escapeHtml(item.judul))
              .replace(/\{\{\s*\$item\['status'\]\s*\}\}/g, escapeHtml(item.status))
          )
          .join('\n');
        rendered = rendered.replace(forelseRegex, rows);
        logs.push('[Blade] Rendered @forelse with 2 items (XSS auto-escaped)');
      }
      htmlOutput = rendered.trim();
    }

    // 2. Service Container & OOP Gateway Simulation
    if (trimmed.includes('$app->singleton') || trimmed.includes('$app->bind')) {
      if (trimmed.includes('QrisGateway')) {
        logs.push("[OOP] Defined interface PaymentGateway → implemented by QrisGateway('QRIS-TA')");
        logs.push("[Container] Resolved 'gateway' singleton and executed pay(150000)");
        responseObj = {
          method: 'QRIS-TA',
          receipt: 'Paid Rp150000 via QRIS-TA',
        };
      } else {
        const channelMatch = trimmed.match(/new\s+NotificationService\(['"]([^'"]+)['"]\)/);
        const channel = channelMatch ? channelMatch[1] : 'Email';
        const msgMatch = trimmed.match(/->send\(['"]([^'"]+)['"]\)/);
        const msg = msgMatch ? msgMatch[1] : 'Hello';
        logs.push(`[Container] Registered singleton 'notifier' -> NotificationService('${channel}')`);
        if (trimmed.includes('$app->make')) {
          logs.push(`[Container] Resolved 'notifier' and sent: "${msg}"`);
          responseObj = {
            channel,
            status: `Terkirim ke ${channel}: "${msg}"`,
          };
        }
      }
    }

    // 2b. Spatie Permission + DomPDF Simulation
    if (trimmed.includes('assignRole') && trimmed.includes('Pdf::loadView')) {
      logs.push("[Spatie] Assigned role 'admin' to user mhs@kampus.ac.id");
      logs.push("[Spatie] hasRole('admin') → true");
      logs.push("[DomPDF] Rendered view 'pdf.laporan' → laporan-ta.pdf");
      statusCode = 200;
      responseObj = {
        role: 'admin',
        file: 'laporan-ta.pdf',
        status: 'PDF Ready',
      };
    }

    // 3. Route::get Simulation
    if (trimmed.includes('Route::get')) {
      const routeMatch = trimmed.match(/Route::get\(['"]([^'"]+)['"]/);
      const routePath = routeMatch ? routeMatch[1] : '/api/data';
      const reqPath = project.simulatedRequest?.path || '/api/mahasiswa/2201001';
      const nimMatch = reqPath.match(/\/([^/]+)$/);
      const nim = nimMatch ? nimMatch[1] : '2201001';

      logs.push(`[Router] Matched GET ${routePath} ← ${reqPath}`);
      if (trimmed.includes('response()->json')) {
        const statusMatch = trimmed.match(/response\(\)->json\([\s\S]*?,\s*(\d{3})\s*\)/);
        statusCode = statusMatch ? parseInt(statusMatch[1], 10) : 200;
        responseObj = {
          nim,
          nama: 'Budi Santoso',
          status: 'Disetujui',
        };
      }
    }

    // 4. Request Validation Simulation
    if (trimmed.includes('$request->validate')) {
      const body = (project.simulatedRequest?.body || {}) as Record<string, unknown>;
      const errors: Record<string, string[]> = {};

      if (trimmed.includes("'judul'") && typeof body.judul === 'string' && body.judul.length < 5) {
        errors.judul = ['The judul field must be at least 5 characters.'];
      }
      if (trimmed.includes("'email'") && typeof body.email === 'string' && !body.email.includes('@')) {
        errors.email = ['The email field must be a valid email address.'];
      }
      if (trimmed.includes("'qty'") && (typeof body.qty !== 'number' || body.qty < 1)) {
        errors.qty = ['The qty field must be at least 1.'];
      }

      if (Object.keys(errors).length > 0) {
        statusCode = 422;
        responseObj = {
          message: 'The given data was invalid.',
          errors,
        };
        logs.push('[Validation] Failed! Returning HTTP 422 Unprocessable Content.');
      } else {
        logs.push('[Validation] Passed all rules.');
      }
    }

    // 5. Schema::create Simulation
    const schemaMatches = [...trimmed.matchAll(/Schema::create\(['"]([^'"]+)['"]/g)];
    for (const m of schemaMatches) {
      const table = m[1];
      if (!db[table]) db[table] = [];
      logs.push(`[Migration] Created table '${table}'`);
    }

    // 6. DB::table()->insert() Simulation
    const insertMatch = trimmed.match(/DB::table\(['"]([^'"]+)['"]\)->insert\(\s*\[([\s\S]*?)\]\s*\)/);
    if (insertMatch) {
      const table = insertMatch[1];
      if (!db[table]) db[table] = [];
      const row: Record<string, unknown> = { id: db[table].length + 1 };
      const pairs = [...insertMatch[2].matchAll(/['"]([^'"]+)['"]\s*=>\s*(?:['"]([^'"]*)['"]|(\d+))/g)];
      for (const p of pairs) {
        row[p[1]] = p[2] !== undefined ? p[2] : Number(p[3]);
      }
      db[table].push(row);
      logs.push(`[QueryBuilder] INSERT INTO ${table} (1 row affected)`);
      if (trimmed.includes("DB::table('" + table + "')->get()") || trimmed.includes('DB::table("' + table + '")->get()')) {
        responseObj = db[table];
      }
    }

    // 7. Eloquent Post::create & with('user')
    const postCreateMatch = trimmed.match(/Post::create\(\s*\[([\s\S]*?)\]\s*\)/);
    if (postCreateMatch) {
      const row: Record<string, unknown> = {
        id: db.posts.length + 1,
        created_at: '2026-12-01 13:05:00',
      };
      const pairs = [...postCreateMatch[1].matchAll(/['"]([^'"]+)['"]\s*=>\s*(?:['"]([^'"]*)['"]|(\d+))/g)];
      for (const p of pairs) {
        row[p[1]] = p[2] !== undefined ? p[2] : Number(p[3]);
      }
      db.posts.push(row);
      logs.push(`[Eloquent] Post::create() → inserted id=${row.id}`);
    }

    if (trimmed.includes("Post::with('user')") || trimmed.includes('Post::with("user")')) {
      logs.push('[Eloquent] Eager loaded "user" relation (2 queries total — 0 N+1!)');
      responseObj = [...db.posts].reverse().map((p) => ({
        ...p,
        user: db.users.find((u) => u.id === p.user_id) || db.users[0],
      }));
    }

    // 8. Auth & Sanctum Simulation
    if (trimmed.includes('Hash::check') && trimmed.includes('createToken')) {
      const passOk = trimmed.includes("'rahasia123'") || trimmed.includes('"rahasia123"');
      if (passOk) {
        statusCode = 200;
        responseObj = {
          token: '1|laravel_sanctum_9f8a7b6c5d4e3f2a1b0c',
          user: db.users[0].name,
        };
        logs.push('[Auth] Hash::check() verified. Issued Sanctum Bearer token.');
      } else {
        statusCode = 401;
        responseObj = { message: 'Unauthorized' };
        logs.push('[Auth] Hash::check() failed → HTTP 401.');
      }
    }

    // 9. Cache::remember & Queue::dispatch
    if (trimmed.includes('Cache::remember')) {
      logs.push("[Cache] Cache MISS → computed 'dashboard_stats' and stored for 300s");
      if (trimmed.includes('SendReportJob::dispatch')) {
        logs.push("[Queue] Dispatched SendReportJob to 'default' queue");
      }
      responseObj = {
        cached: true,
        stats: {
          total_users: db.users.length,
          total_posts: db.posts.length,
        },
      };
    }

    // 10. Collections & Str::slug
    if (trimmed.includes('collect($orders)') && trimmed.includes('Str::slug')) {
      const orders = [
        { title: 'Paket Skripsi Pro', status: 'paid', amount: 150000 },
        { title: 'Hosting 1 Tahun', status: 'pending', amount: 200000 },
        { title: 'Domain .id', status: 'paid', amount: 250000 },
      ];
      const totalPaid = orders
        .filter((o) => o.status === 'paid')
        .reduce((acc, o) => acc + o.amount, 0);

      const slugMatch = trimmed.match(/Str::slug\(['"]([^'"]+)['"]\)/);
      const slug = slugify(slugMatch ? slugMatch[1] : 'Laporan Keuangan Tugas Akhir 2026');
      logs.push(`[Collection] Filtered 2 paid orders → sum = ${totalPaid}`);
      logs.push(`[Str] Generated slug: "${slug}"`);
      responseObj = {
        total_paid: totalPaid,
        slug,
      };
    }

    // 11. Final Checkout API (Project 10)
    if (trimmed.includes('DB::transaction') && trimmed.includes('Order::create') && statusCode !== 422) {
      const body = (project.simulatedRequest?.body || {
        user_id: 1,
        product_name: 'Modul Laravel 13',
        qty: 2,
      }) as Record<string, unknown>;
      const newOrder = {
        id: db.orders.length + 1,
        user_id: body.user_id ?? 1,
        product_name: body.product_name ?? 'Modul Laravel 13',
        qty: body.qty ?? 2,
        status: 'confirmed',
      };
      db.orders.push(newOrder);
      statusCode = 201;
      logs.push('[DB] BEGIN TRANSACTION');
      logs.push(`[Eloquent] Order::create() → id=${newOrder.id}`);
      logs.push('[DB] COMMIT');
      responseObj = {
        message: 'Checkout berhasil!',
        order: newOrder,
      };
    }

    const responseBody = isHtml
      ? htmlOutput
      : JSON.stringify(responseObj ?? { status: 'OK', executed: true }, null, 2);

    // Evaluate test cases
    const testResults = project.tests.map((test) => {
      let passed = false;
      if (test.checkType === 'code-pattern') {
        passed = trimmed.includes(String(test.expected));
      } else if (test.checkType === 'output-contains') {
        passed = responseBody.includes(String(test.expected));
      } else if (test.checkType === 'status-code') {
        passed = statusCode === Number(test.expected);
      } else if (test.checkType === 'db-count' && test.tableName) {
        passed = (db[test.tableName]?.length ?? 0) >= Number(test.expected);
      }
      return {
        id: test.id,
        description: test.description,
        passed,
      };
    });

    const allPassed = testResults.every((t) => t.passed);
    return {
      statusCode,
      responseBody,
      isHtml,
      logs,
      dbTables: db,
      testResults,
      allPassed,
      executionMs: Math.max(1, Math.round(performance.now() - start)),
    };
  } catch (err) {
    return {
      statusCode: 500,
      responseBody: '',
      isHtml: false,
      logs,
      dbTables: db,
      testResults: project.tests.map((t) => ({ id: t.id, description: t.description, passed: false })),
      allPassed: false,
      executionMs: Math.max(1, Math.round(performance.now() - start)),
      error: err instanceof Error ? err.message : 'Terjadi kesalahan saat menjalankan kode.',
    };
  }
}
