/**
 * Minify CSS tanpa dependency: buang komentar + spasi berlebih.
 * Cukup untuk stylesheet ini (tanpa calc() berspasi wajib, tanpa string berisi ; { }).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const src = readFileSync(join(ROOT, 'assets/css/style.css'), 'utf8');

export function minify(css: string): string {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};:,>+~])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}

if (import.meta.main) {
  const out = minify(src);
  writeFileSync(join(ROOT, 'assets/css/style.min.css'), out, 'utf8');
  console.log(`style.min.css: ${(out.length / 1024).toFixed(1)} KB`);
}
