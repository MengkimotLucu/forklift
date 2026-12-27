/**
 * Sitemap dari src/pages.ts — daftar URL tersedia di satu tempat.
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pairs } from '../src/pages.ts';

type Entry = { loc: string; prio: string; freq?: string; alt?: string[] };

const ROOT = join(import.meta.dirname, '..');
const O = 'https://www.satriaforklift.com';
const today = new Date().toISOString().slice(0, 10);

const staticUrls: Entry[] = [
  { loc: '/', prio: '1.0', freq: 'weekly', alt: [O + '/', O + '/en/'] },
  { loc: '/en/', prio: '0.5', freq: 'monthly', alt: [O + '/', O + '/en/'] },
  { loc: '/rental-crane-bandung', prio: '0.8' },
  { loc: '/sewa-forklift-kopo-bandung', prio: '0.7' },
  { loc: '/sewa-forklift-soreang-bandung', prio: '0.7' },
  { loc: '/sewa-forklift-padalarang', prio: '0.7' },
  { loc: '/sewa-forklift-cimahi', prio: '0.7' },
  { loc: '/blog/', prio: '0.7', freq: 'weekly' },
  { loc: '/blog/harga-sewa-forklift-bandung', prio: '0.6' },
  { loc: '/blog/cara-memilih-kapasitas-forklift', prio: '0.6' },
  { loc: '/blog/sewa-crane-bandung-survey-lokasi', prio: '0.6' },
];

const generated: Entry[] = pairs.flatMap(({ id, en }) =>
  [
    { loc: '/' + id.slug, prio: id.prio ?? '0.8', alt: [O + '/' + id.slug, O + '/' + en.slug] },
    { loc: '/' + en.slug, prio: '0.4', alt: [O + '/' + id.slug, O + '/' + en.slug] },
  ],
);

const seen = new Set<string>();
const all = [...staticUrls, ...generated].filter((e) => {
  if (seen.has(e.loc)) return false;
  seen.add(e.loc);
  return true;
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${all
  .map(
    (e) =>
      `  <url><loc>${O}${e.loc}</loc><lastmod>${today}</lastmod>` +
      (e.freq ? `<changefreq>${e.freq}</changefreq>` : '') +
      `<priority>${e.prio}</priority>` +
      (e.alt
        ? `<xhtml:link rel="alternate" hreflang="id" href="${e.alt[0]}"/><xhtml:link rel="alternate" hreflang="en" href="${e.alt[1]}"/><xhtml:link rel="alternate" hreflang="x-default" href="${e.alt[0]}"/>`
        : '') +
      `</url>`,
  )
  .join('\n')}
</urlset>
`;

writeFileSync(join(ROOT, 'sitemap.xml'), xml, 'utf8');
console.log(`sitemap.xml: ${all.length} URL`);
