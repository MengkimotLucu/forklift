# Audit SEO & UX — Satria Mandiri Forklift

Tanggal audit: 18 September 2026

## Ringkasan

Situs memiliki fondasi SEO dasar yang baik (HTTPS, canonical, sitemap, LocalBusiness dan FAQ schema), tetapi sebelumnya tertahan oleh halaman duplikat, performa mobile, dan intent halaman yang saling bertabrakan. Perbaikan teknis pada commit kerja ini memusatkan sinyal ke URL utama, membuat halaman lebih cepat, dan memperbaiki pengalaman mobile.

## Nilai Lighthouse mobile lokal

| Metrik | Sebelum | Sesudah |
| --- | ---: | ---: |
| Performance | 64 | 94 |
| Accessibility | 93 | 100 |
| SEO | 100 | 100 |
| FCP | 1,6 dtk | 1,4 dtk |
| LCP | 9,1 dtk | 3,1 dtk |
| Total Blocking Time | 400 ms | 60 ms |
| CLS | 0 | 0 |

Lighthouse tidak menilai kekuatan konten, backlink, Google Business Profile, atau posisi aktual SERP. Nilai 100 SEO bukan jaminan peringkat satu.

## Temuan dan perbaikan yang diterapkan

1. **Halaman section duplikat — kritis**
   - `/beranda`, `/armada`, `/galeri`, `/wilayah`, `/layanan`, dan `/faq` adalah salinan homepage yang hanya berubah judul/H1.
   - Diterapkan redirect permanen ke homepage/anchor dan URL tersebut dikeluarkan dari sitemap, di Vercel serta Netlify.

2. **LCP mobile lambat — kritis**
   - Hero ditunda oleh animasi JavaScript dan background PNG 938 KB baru ditemukan dari CSS.
   - Hero tidak lagi disembunyikan, background di-preload, dan seluruh PNG operasional dibuat versi WebP. Background hero turun menjadi 141 KB.

3. **Resource blocking — tinggi**
   - Tiga keluarga Google Font dan GTM berada di jalur render awal.
   - Font kini di-host lokal sebagai satu file WOFF2, GTM dimuat saat halaman sudah selesai/idle, dan CSS/JS diminify ulang.

4. **Aksesibilitas dan UX mobile — tinggi**
   - Teks dan header pada viewport kecil berisiko terpotong; beberapa warna tidak memenuhi kontras; FAQ bukan kontrol keyboard.
   - Diterapkan layout mobile yang lebih aman, skip link, focus ring, reduced motion, kontras baru, dan FAQ/tab yang dapat diakses keyboard.

5. **Structured data dan kepercayaan — tinggi**
   - `AggregateRating` 4.9/148 tidak memiliki bukti yang tersedia di repo.
   - Markup rating dihapus agar tidak berisiko menjadi structured data menyesatkan. Tambahkan kembali hanya jika angka dan sumber ulasan Google Business Profile dapat diverifikasi.

6. **Crawl/indexation — tinggi**
   - Sitemap semula memasukkan URL duplikat dan tidak memasukkan seluruh halaman crane/forklift 15 ton.
   - Sitemap sekarang hanya berisi homepage serta halaman kapasitas/lokasi yang ditargetkan, lengkap dengan URL English penting.

## Peta keyword yang direkomendasikan

| URL | Keyword utama | Intent |
| --- | --- | --- |
| `/` | rental forklift bandung | Jasa lokal / konversi |
| `/sewa-forklift-3-ton-bandung` | sewa forklift 3 ton bandung | Kapasitas |
| `/sewa-forklift-5-ton-bandung` | sewa forklift 5 ton bandung | Kapasitas |
| `/sewa-forklift-7-ton-bandung` | sewa forklift 7 ton bandung | Kapasitas |
| `/sewa-forklift-15-ton-bandung` | sewa forklift 15 ton bandung | Kapasitas heavy-duty |
| `/rental-forklift-cimareme-batujajar` | rental forklift batujajar / cimareme | Lokasi |
| `/sewa-forklift-rancaekek` | sewa forklift rancaekek | Lokasi |
| `/sewa-forklift-gedebage` | sewa forklift gedebage | Lokasi |
| `/sewa-forklift-terdekat` | sewa forklift terdekat bandung | Local intent |

Jangan membuat halaman lokasi baru hanya dengan menukar nama kota. Setiap halaman harus berisi foto proyek asli, rute/pool relevan, jenis pekerjaan lokal, cakupan layanan, FAQ yang berbeda, dan bukti pengalaman yang dapat diverifikasi.

## Pekerjaan di luar kode yang wajib dilakukan

1. Deploy perubahan, lalu submit sitemap baru di Google Search Console dan gunakan **Validate Fix** untuk URL duplikat/redirect.
2. Optimalkan Google Business Profile: kategori utama yang tepat, NAP sama persis, jam operasional, foto proyek baru setiap bulan, dan minta review asli setelah pekerjaan selesai.
3. Buat 2–4 studi kasus asli per bulan: kapasitas unit, jenis beban, kecamatan, solusi K3, dokumentasi foto, dan hasil pekerjaan. Jangan mempublikasikan testimoni atau klaim jumlah proyek yang tidak bisa dibuktikan.
4. Bangun citation lokal yang konsisten (direktori bisnis yang relevan, asosiasi industri, mitra proyek) dan minta tautan dari pelanggan/mitra nyata.
5. Setiap 28 hari, evaluasi GSC berdasarkan query: prioritaskan halaman dengan impresi tinggi, posisi 8–20, dan CTR rendah sebelum membuka keyword baru.

## Target realistis

Target “peringkat pertama” perlu dibagi per keyword dan wilayah. Fokus pertama yang realistis adalah menaikkan halaman berimpresi tinggi dari posisi 20–50 ke 8–20 dalam 8–12 minggu, lalu memenangkan long-tail berintent lokal seperti kapasitas + wilayah. Peringkat satu untuk `rental forklift bandung` memerlukan bukti bisnis lokal dan otoritas eksternal, bukan perubahan tech stack.
