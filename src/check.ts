/**
 * Self-check: generator wajib menghasilkan HTML valid tanpa tab ganda.
 * Jalankan `node src/build.ts --check` (atau `npm test`).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pairs } from './pages.ts';
import { render } from './build.ts';
import { replaceIcons, stripFontAwesome } from '../scripts/icons.ts';

const ROOT = join(import.meta.dirname, '..');
const heads = {
  id: readFileSync(join(ROOT, 'index.html'), 'utf8'),
  en: readFileSync(join(ROOT, 'en/index.html'), 'utf8'),
};

let failures = 0;
const check = (cond: boolean, msg: string) => {
  if (!cond) {
    failures++;
    if (failures <= 3) console.error(`FAIL ${msg}`);
  }
};
/** Bandingkan setelah un-escape &amp; supaya data sumber tetap terlihat di pesan. */
const same = (html: string, expected: string) => html.includes(expected) || html.replace(/&amp;/g, '&').includes(expected);

for (const { id, en } of pairs) {
  for (const [spec, alt] of [[id, en], [en, id]] as const) {
    const html = stripFontAwesome(replaceIcons(render(spec, alt, heads[spec.lang], spec.lang === 'en')));

    check(same(html, `<title>${spec.title}</title>`), `${spec.out}: title`);
    check(same(html, `<h1 class="hero-title">${spec.h1}</h1>`), `${spec.out}: h1`);
    check(same(html, `rel="canonical" href="https://www.satriaforklift.com/${spec.slug}"`), `${spec.out}: canonical`);
    const [idAlt, enAlt] = spec.lang === 'id' ? [spec.slug, alt.slug] : [alt.slug, spec.slug];
    check(same(html, `hreflang="id" href="https://www.satriaforklift.com/${idAlt}"`), `${spec.out}: hreflang id`);
    check(same(html, `hreflang="en" href="https://www.satriaforklift.com/${enAlt}"`), `${spec.out}: hreflang en`);
    check(same(html, spec.body.trim().slice(0, 30)), `${spec.out}: body unik tersuntik`);
    check(same(html, 'Rp 1,3 jt–Rp 1,8 jt'), `${spec.out}: tabel harga`);
    check(same(html, '"latitude": "-6.9479444"'), `${spec.out}: geo sesuai alamat Karasak Lama`);
    check(!html.includes('DESKRIPSI_KHUSUS_PROYEK'), `${spec.out}: placeholder terhapus`);
    check(!html.includes('cdnjs.cloudflare.com/ajax/libs/font-awesome'), `${spec.out}: tanpa CDN ikon`);
    check(!/<i class="fa[sbr] fa-/.test(html), `${spec.out}: tanpa <i class="fa...">`);
    check(!/<i class="icon-/.test(html), `${spec.out}: tanpa <i class="icon-...">`);

    if (spec.activeTab !== 'all') {
      const activeBtns = html.match(new RegExp(`class="tab-btn active"[^>]*data-target="${spec.activeTab}"`, 'g')) ?? [];
      check(activeBtns.length === 1, `${spec.out}: tepat 1 tab aktif (dapat ${activeBtns.length})`);
      check(html.includes(`id="${spec.activeTab}"`), `${spec.out}: tab ${spec.activeTab} ada`);
    }
    // ID unik: id ganda bikin anchor/tab kacau.
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    check(new Set(ids).size === ids.length, `${spec.out}: id duplikat`);
  }
}

console.log(failures ? `${failures} check gagal` : `OK ${pairs.length * 2} halaman`);
process.exit(failures ? 1 : 0);
