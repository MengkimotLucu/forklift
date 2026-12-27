/**
 * Suntik tabel harga ke index.html & en/index.html (master, bukan hasil generate).
 * Sumber sama dengan src/build.ts → isi selalu identik.
 * `npm run build` menjalankan ini; aman diulang (idempotent).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { priceTable } from '../src/build.ts';

const ROOT = join(import.meta.dirname, '..');
for (const [file, isEn] of [['index.html', false], ['en/index.html', true]] as const) {
  const path = join(ROOT, file);
  const html = readFileSync(path, 'utf8');
  const out = html.replace(/<!-- TABEL_HARGA[^>]*-->[\s\S]*?(?=\n\s*<!-- Unit 3 Ton -->)/, `<!-- TABEL_HARGA -->\n${priceTable(isEn).replace(/^/gm, '                    ')}`);
  if (!/<!-- TABEL_HARGA -->/.test(out)) throw new Error(`${file}: marker <!-- TABEL_HARGA --> hilang`);
  writeFileSync(path, out, 'utf8');
  console.log(`${file}: tabel harga disuntik`);
}
