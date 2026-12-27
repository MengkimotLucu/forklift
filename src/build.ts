/**
 * Build halaman turunan dari index.html / en/index.html + src/pages.ts.
 * `npm run build` (Node 22+ jalan langsung ke .ts, tanpa bundler).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pairs, type Page } from './pages.ts';
import { priceRows } from './prices.ts';

const ROOT = join(import.meta.dirname, '..');
const ORIGIN = 'https://www.satriaforklift.com';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/** Escaping minimal untuk isi elemen (judul/H1) yang dibandingkan apa adanya. */
const plain = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Ganti tepat satu kemunculan; gagal keras kalau pola hilang (template berubah). */
export function swap(html: string, pattern: RegExp, value: string | ((m: string) => string)): string {
  if (!pattern.test(html)) throw new Error(`Pola tidak ditemukan di template: ${pattern}`);
  return html.replace(pattern, value as string & ((m: string) => string));
}

export const tabs = [
  'unit-3t',
  'unit-5t',
  'unit-7t',
  'unit-10t',
  'unit-15t',
  'crane-20t',
  'crane-25t',
  'crane-35t',
  'crane-45t',
] as const;

/** Tabel harga untuk disuntik ke <!-- TABEL_HARGA --> (homepage + tiap halaman kapasitas). */
export function priceTable(isEn: boolean): string {
  const t = isEn
    ? {
        head: 'Forklift Rental Rates &mdash; Bandung Raya',
        intro: 'Indicative price per shift (6 working hours on site), including diesel, SIO operator, and mobilisation inside Bandung Raya. Overtime, night shift, and long-term contracts are quoted separately.',
        cols: ['Capacity', 'Rate / shift', 'Best for'],
        note: 'Prices are indicative and confirmed after we check location, load weight, and site access. Mobile crane 20&ndash;45 ton is quoted per project.',
        cta: 'Request a quote',
      }
    : {
        head: 'Harga Sewa Forklift &mdash; Bandung Raya',
        intro: 'Harga indikatif per shift (6 jam kerja di lokasi), sudah termasuk solar, operator ber-SIO, dan mobilisasi dalam Bandung Raya. Lembur, shift malam, dan kontrak bulanan dihitung terpisah.',
        cols: ['Kapasitas', 'Harga / shift', 'Cocok untuk'],
        note: 'Harga bersifat indikatif dan dikonfirmasi setelah kami cek lokasi, berat beban, serta akses masuk. Mobile crane 20&ndash;45 ton dihitung per proyek.',
        cta: 'Minta penawaran',
      };
  return `<div class="price-block">
    <h3>${t.head}</h3>
    <p>${t.intro}</p>
    <div class="price-table-wrapper">
      <table class="price-table">
        <thead><tr><th>${t.cols[0]}</th><th>${t.cols[1]}</th><th>${t.cols[2]}</th></tr></thead>
        <tbody>
${priceRows()}
        </tbody>
      </table>
    </div>
    <p class="price-note">${t.note}</p>
    <a rel="nofollow" href="https://wa.me/6281282215544?text=Halo%20Satria%20Mandiri%20Forklift%2C%20saya%20minta%20penawaran%20harga%20sewa%20forklift.%20Lokasi%3A%20____.%20Kapasitas%3A%20____.%20Jadwal%3A%20____." class="btn-primary">${t.cta}</a>
  </div>`;
}

export function render(spec: Page, alt: Page, head: string, isEn: boolean): string {
  const url = `${ORIGIN}/${spec.slug}`;
  const altUrl = `${ORIGIN}/${alt.slug}`;
  const [idUrl, enUrl] = spec.lang === 'id' ? [url, altUrl] : [altUrl, url];
  const target = spec.activeTab === 'all' ? '#wilayah' : spec.activeTab.startsWith('crane') ? '#crane' : '#unit';
  const label = spec.slug.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
  const boxTitle = isEn ? 'Special Service Focus' : 'Fokus Layanan Khusus';

  let html = head;
  html = swap(html, /<!-- TABEL_HARGA -->/, priceTable(isEn));
  html = swap(html, /<title>[\s\S]*?<\/title>/, `<title>${plain(spec.title)}</title>`);
  html = swap(html, /(<meta name="description"[^>]*content=")[^"]*"/, `$1${esc(spec.description)}"`);
  html = swap(html, /(<link rel="canonical"[^>]*href=")[^"]*"/, `$1${url}"`);
  html = swap(html, /(<meta property="og:url"[^>]*content=")[^"]*"/, `$1${url}"`);
  html = swap(html, /(<meta property="og:title"[^>]*content=")[^"]*"/, `$1${plain(spec.title)}"`);
  html = swap(html, /(<meta property="og:description"[^>]*content=")[^"]*"/, `$1${esc(spec.description)}"`);
  html = swap(html, /(<link rel="alternate"[^>]*hreflang="id"[^>]*href=")[^"]*"/, `$1${idUrl}"`);
  html = swap(html, /(<link rel="alternate"[^>]*hreflang="en"[^>]*href=")[^"]*"/, `$1${enUrl}"`);
  html = swap(html, /<span class="hero-subtitle">[\s\S]*?<\/span>/, `<span class="hero-subtitle">${plain(spec.subtitle)}</span>`);
  html = swap(html, /<h1 class="hero-title">[\s\S]*?<\/h1>/, `<h1 class="hero-title">${plain(spec.h1)}</h1>`);
  html = swap(html, /<p class="hero-desc">[\s\S]*?<\/p>/, `<p class="hero-desc">${spec.desc}</p>`);
  html = swap(
    html,
    /<!-- DESKRIPSI_KHUSUS_PROYEK -->/,
    `<div class="seo-feature-box">
                            <div class="seo-feature-icon" aria-hidden="true"></div>
                            <div class="seo-feature-text">
                                <h4>${boxTitle}</h4>${spec.body}${priceTable(isEn)}
                            </div>
                        </div>`,
  );
  html = swap(html, /<body id="home"/, `<body id="home" data-scroll-target="${target}"`);

  const active = (tabs as readonly string[]).includes(spec.activeTab) ? spec.activeTab : null;
  if (active) {
    html = html
      .replace(/class="tab-btn active"(\s+data-target=")/g, 'class="tab-btn"$1')
      .replace(/class="unit-tab-content active"(\s+id=")/g, 'class="unit-tab-content"$1');
    const mark = (m: string) =>
      m
        .replace('class="tab-btn"', 'class="tab-btn active"')
        .replace('class="unit-tab-content"', 'class="unit-tab-content active"');
    html = swap(html, new RegExp(`class="(tab-btn|unit-tab-content)"(\\s+(?:data-target|id)="${active}")`), mark);
  }

  return swap(
    html,
    /<main id="main-content">/,
    `<main id="main-content">
        <nav class="breadcrumb" aria-label="Breadcrumb"><div class="container"><a href="/">${
          isEn ? 'Home' : 'Beranda'
        }</a> <span aria-hidden="true">/</span> ${label}</div></nav>`,
  );
}

export function build(): string[] {
  const heads = {
    id: readFileSync(join(ROOT, 'index.html'), 'utf8'),
    en: readFileSync(join(ROOT, 'en/index.html'), 'utf8'),
  };
  const written: string[] = [];
  for (const { id, en } of pairs) {
    for (const [spec, alt] of [
      [id, en],
      [en, id],
    ] as const) {
      const out = join(ROOT, spec.out);
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(out, render(spec, alt, heads[spec.lang], spec.lang === 'en'), 'utf8');
      written.push(spec.out);
    }
  }
  return written;
}

if (import.meta.main) {
  const files = build();
  console.log(`Generated ${files.length} pages:\n  ${files.join('\n  ')}`);
}
