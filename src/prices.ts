/**
 * Satu sumber tabel harga. Dipakai index.html, halaman per-kapasitas, dan blog.
 * Rentang HARUS sama dengan yang dipublikasikan di halaman harga; ubah di sini saja.
 * ponytail: harga statis di markup (bukan fetch) supaya terindeks & nol JS.
 */
export type Price = { ton: string; slug: string; min: number; max: number; pekerjaan: string };

/** Crane tidak masuk tabel: tarif menyesuaikan tinggi angkat & medan, jadi "hubungi kami". */
export const forklift: Price[] = [
  { ton: '3 Ton', slug: 'sewa-forklift-3-ton-bandung', min: 1.3, max: 1.8, pekerjaan: 'Gudang, logistik ringan, bongkar palet' },
  { ton: '5 Ton', slug: 'sewa-forklift-5-ton-bandung', min: 1.9, max: 2.4, pekerjaan: 'Pabrik, pemindahan mesin menengah' },
  { ton: '7 Ton', slug: 'sewa-forklift-7-ton-bandung', min: 2.5, max: 3.1, pekerjaan: 'Material proyek, mesin pabrik besar' },
  { ton: '10 Ton', slug: 'sewa-forklift-10-ton-bandung', min: 3.0, max: 3.7, pekerjaan: 'Kontainer, beban industri berat' },
  { ton: '15 Ton', slug: 'sewa-forklift-15-ton-bandung', min: 4.3, max: 5.2, pekerjaan: 'Beton pracetak, mesin raksasa' },
];

export const jamPerShift = 6;

export const rupiah = (v: number) => 'Rp ' + v.toFixed(1).replace('.', ',').replace(/,0$/, '') + ' jt';

export const rangeText = (p: Price) => `${rupiah(p.min)}–${rupiah(p.max)}`;

/** Baris <tr> untuk tabel harga; `link` = bungkus kapasitas dengan <a>. */
export function priceRows(link = true): string {
  return forklift
    .map(
      (p) =>
        `<tr><td>${link ? `<a href="/${p.slug}">${p.ton}</a>` : p.ton}</td>` +
        `<td><strong>${rangeText(p)}</strong></td>` +
        `<td>${p.pekerjaan}</td></tr>`,
    )
    .join('\n');
}
