# Build & deploy

Situs ini HTML/CSS/JS polos — tidak ada framework. Halaman kapasitas/lokasi
(28 file, id + en) **digenerate**, jangan diedit langsung: edit `src/pages.ts`,
lalu:

```bash
npm run build      # generate halaman + ikon inline
npm test           # self-check: title/H1/canonical/hreflang/id unik/tab aktif
npm run typecheck  # tsc --noEmit
```

Butuh Node 22+ (script `.ts` dijalankan langsung oleh Node, tanpa bundler).

## Struktur

| File | Isi |
| --- | --- |
| `index.html`, `en/index.html` | template master (head, header, section, footer) |
| `src/pages.ts` | **satu-satunya sumber data halaman turunan** — pasangan id/en |
| `src/build.ts` | renderer + `npm run build` |
| `src/check.ts` | assert untuk semua halaman hasil generate |
| `scripts/icons.ts` | `<i class="fa…">` → inline SVG, hapus CDN Font Awesome |
| `scripts/minify-css.ts` | `style.css` → `style.min.css` |
| `scripts/sitemap.ts` | `sitemap.xml` dari `src/pages.ts` |

Menambah halaman = tambah satu entri di `pairs` (id + en berpasangan, slug
berbeda, `activeTab` merujuk id tab yang ada), lalu `npm run build`.

## Wilayah

Jangan membuat halaman per kecamatan. Daftar wilayah ada di satu section
`#wilayah`; CSS sudah membuatnya scroll-horizontal di mobile. Halaman lokasi
hanya untuk kawasan industri yang benar-benar dilayani (Cimareme/Batujajar,
Gedebage, Rancaekek) dan wajib punya paragraf unik.

## Deploy

- Vercel: `cleanUrls: true` — `/sewa-forklift-3-ton-bandung` → `.html`.
- Netlify: pretty URLs otomatis, `netlify.toml` hanya berisi header.
- Apache: `.htaccess` menulis ulang ke `.html` yang ada saja.
- Halaman section lama (`/beranda`, `/armada`, `/faq`, …) sudah dihapus; 404
  lebih benar daripada duplikat. Kirim ulang `sitemap.xml` di Search Console.
