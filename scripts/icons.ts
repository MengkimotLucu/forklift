/**
 * Ganti 64 <i class="fa..."> dengan inline SVG.
 * Font Awesome = ~90 KB CSS render-blocking dari CDN untuk 17 ikon.
 * Jalankan setelah generate: `node scripts/icons.ts`.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');

const P = '0 0 24 24';
/** stroke-based, 24 viewBox, currentColor */
const icons: Record<string, { body: string; fill?: boolean }> = {
  whatsapp: {
    fill: true,
    body: 'M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.92.55 3.7 1.5 5.22L2 22l5.06-1.63a9.8 9.8 0 0 0 4.98 1.35h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2Zm5.75 13.9c-.24.68-1.4 1.3-1.93 1.35-.53.06-1.03.08-1.6-.1-.35-.11-.8-.26-1.37-.5-2.4-1.04-3.97-3.46-4.09-3.62-.12-.16-.98-1.3-.98-2.49 0-1.18.63-1.77.85-2.01.22-.24.48-.3.64-.3l.46.01c.15 0 .35-.06.54.41.2.48.68 1.66.74 1.78.06.12.1.26.02.42-.08.16-.12.26-.24.4l-.36.42c-.12.12-.24.25-.1.48.13.23.6 1 1.29 1.62.88.79 1.62 1.03 1.85 1.15.23.12.37.1.5-.06.14-.16.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.4.66 1.64.78.24.12.4.18.46.28.06.1.06.58-.18 1.26Z',
  },
  'arrow-up': {
    body: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  },
  globe: {
    body: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18"/>',
  },
  check: {
    body: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.2l2.4 2.4 4.6-4.9"/>',
  },
  'map-marker': {
    body: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  },
  'id-card': {
    body: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><circle cx="8.5" cy="11" r="2.1"/><path d="M5.4 16.4c.6-1.5 1.7-2.3 3.1-2.3s2.5.8 3.1 2.3M14.5 10h4M14.5 13.5h3"/>',
  },
  clock: {
    body: '<circle cx="12" cy="12" r="9"/><path d="M12 7.4v5l3.2 1.9"/>',
  },
  tools: {
    body: '<path d="M14.5 6.6a4 4 0 1 0 4.6 5.3L14 17l-2.8-2.8 5.1-5.1"/><path d="M9.4 14.6 4 20l-1.4-1.4 5.4-5.4"/>',
  },
  tags: {
    body: '<path d="M3.5 12.2 11 4.7h8.3v8.3l-7.5 7.5a1.6 1.6 0 0 1-2.3 0l-6-6a1.6 1.6 0 0 1 0-2.3Z"/><circle cx="16" cy="8" r="1.4"/>',
  },
  route: {
    body: '<circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="6" r="2.4"/><path d="M8.4 18h6.1a3.5 3.5 0 0 0 0-7H9.5a3.5 3.5 0 0 1 0-7h6.1"/>',
  },
  'clipboard-check': {
    body: '<rect x="5" y="4.5" width="14" height="16" rx="2.2"/><path d="M9 4.5V3.2A1.2 1.2 0 0 1 10.2 2h3.6A1.2 1.2 0 0 1 15 3.2v1.3M8.8 12.6l2.2 2.2 4.2-4.4"/>',
  },
  circle: {
    body: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/>',
  },
  city: {
    body: '<path d="M3 21V9l5-3v15M8 21V6l7-3v18M15 21V11l6 3v7"/><path d="M3 21h18"/>',
  },
  industry: {
    body: '<path d="M3 21V10l5 3V10l5 3V8l8 5v8Z"/><path d="M3 21h18M7 17.5h2M12 17.5h2M17 17.5h1.5"/>',
  },
  chevron: {
    body: '<path d="M6 9.5l6 6 6-6"/>',
  },
  quote: {
    fill: true,
    body: 'M9.6 5.4C6.5 6.9 4.6 9.6 4.6 13v5.6h6.6V12H7.9c0-2 1-3.4 3-4.4Zm9.8 0c-3.1 1.5-5 4.2-5 7.6v5.6h6.6V12h-3.3c0-2 1-3.4 3-4.4Z',
  },
  headset: {
    body: '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2.6" y="12.5" width="4" height="6" rx="1.6"/><rect x="17.4" y="12.5" width="4" height="6" rx="1.6"/><path d="M19.4 18.5v.7a2.4 2.4 0 0 1-2.4 2.4H13"/>',
  },
};

/** class fa-xxx -> nama ikon di atas */
const map: Record<string, string> = {
  'fa-whatsapp': 'whatsapp',
  'fa-arrow-up': 'arrow-up',
  'fa-globe': 'globe',
  'fa-check-circle': 'check',
  'fa-map-marker-alt': 'map-marker',
  'fa-map-marked-alt': 'map-marker',
  'fa-id-card': 'id-card',
  'fa-clock': 'clock',
  'fa-tools': 'tools',
  'fa-tags': 'tags',
  'fa-route': 'route',
  'fa-clipboard-check': 'clipboard-check',
  'fa-circle': 'circle',
  'fa-city': 'city',
  'fa-industry': 'industry',
  'fa-chevron-down': 'chevron',
  'fa-quote-left': 'quote',
  'fa-headset': 'headset',
};


function svg(name: string, extraClass = '', decorative = true): string {
  const icon = icons[name];
  if (!icon) throw new Error(`Ikon tidak dikenal: ${name}`);
  const a11y = decorative ? 'aria-hidden="true"' : 'role="img"';
  const paint = icon.fill
    ? 'fill="currentColor"'
    : 'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
  const cls = ['icon', `icon-${name}`, extraClass].filter(Boolean).join(' ');
  return `<svg class="${cls}" viewBox="${P}" width="1em" height="1em">${icon.body}</svg>`;
}

/** <i> Font Awesome yang tersisa dari partial/template (idempoten). */
export function replaceIcons(html: string): string {
  const out: string[] = [];
  let i = 0;
  while (true) {
    const start = html.indexOf('class="fas fa-', i) !== -1 ? html.lastIndexOf('<i', html.indexOf('class="fas fa-', i)) : -1;
    const start2 = html.indexOf('class="fab fa-', i) !== -1 ? html.lastIndexOf('<i', html.indexOf('class="fab fa-', i)) : -1;
    const at = start === -1 ? start2 : start2 === -1 ? start : Math.min(start, start2);
    if (at === -1) {
      out.push(html.slice(i));
      break;
    }
    const close = html.indexOf('</i>', html.indexOf('>', at));
    if (close === -1) {
      out.push(html.slice(i));
      break;
    }
    const tag = html.slice(at, close + 4);
    const classes = (tag.match(/class="([^"]*)"/)?.[1] ?? '').split(/\s+/);
    const faClass = classes.find((c) => c.startsWith('fa-')) ?? '';
    const extraClass = classes.filter((c) => c !== 'fas' && c !== 'fab' && c !== faClass).join(' ');
    out.push(html.slice(i, at), svg(map[faClass] ?? 'circle', extraClass));
    i = close + 4;
  }
  return out.join('');
}

/** Juga buang <link> Font Awesome + preconnect cdnjs. */
export function stripFontAwesome(html: string): string {
  return html
    .replace(/\s*<link rel="preconnect" href="https:\/\/cdnjs\.cloudflare\.com">\n?/, '\n')
    .replace(/\s*<!-- Fonts & Icons -->\s*/, '\n')
    .replace(/\s*<link rel="stylesheet" href="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/font-awesome[^>]*>\s*/g, '\n')
    .replace(/\s*<link rel="stylesheet" href="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/font-awesome[^\n]*\n?/g, '\n')
    .replace(/\s*\/\* Fonts & Icons \*\/\s*/g, '\n');
}

if (import.meta.main) {
  const files = [...process.argv.slice(2)];
  const defaults = [
    'index.html',
    'en/index.html',
    'rental-crane-bandung.html',
    'blog/index.html',
    'blog/harga-sewa-forklift-bandung.html',
    'blog/cara-memilih-kapasitas-forklift.html',
    'blog/sewa-crane-bandung-survey-lokasi.html',
  ];
  let changed = 0;
  for (const file of files.length ? files : defaults) {
    const path = join(ROOT, file);
    const before = readFileSync(path, 'utf8');
    const after = stripFontAwesome(replaceIcons(before));
    if (before !== after || /font-awesome|fa[sbr] fa-/.test(after)) {
      writeFileSync(path, after, 'utf8');
      changed++;
      const left = after.match(/fa[sbr] fa-/g)?.length ?? 0;
      if (left) console.warn(`${file}: ${left} ikon belum ter-map`);
    }
  }
  console.log(`${changed} file dirapikan (ikon inline, font-awesome dihapus)`);
}
