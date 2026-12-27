/**
 * Satu sumber kebenaran untuk semua halaman turunan.
 * Halaman di-generate dari index.html / en/index.html + data di sini.
 * Jangan edit *.html hasil generate — edit file ini lalu `npm run build`.
 */

export type Lang = 'id' | 'en';

export type Page = {
  lang: Lang;
  /** nama file tujuan, relatif ke root repo */
  out: string;
  /** path URL tanpa leading slash; id & en dicocokkan lewat slug */
  slug: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  desc: string;
  /** tab armada yang aktif; 'all' = semua, tanpa tab aktif */
  /** id elemen tab yang aktif; 'all' = semua unit. */
  activeTab: 'unit-3t' | 'unit-5t' | 'unit-7t' | 'unit-10t' | 'unit-15t' | 'crane-20t' | 'crane-25t' | 'crane-35t' | 'crane-45t' | 'all';
  /** paragraf unik per halaman (HTML) */
  body: string;
  /** prioritas sitemap; default 0.8 (id) / 0.4 (en) */
  prio?: string;
};

/** Pasangan id/en wajib sama panjang dan sama urutan. */
export const pairs: Array<{ id: Page; en: Page }> = [
  {
    id: {
      lang: 'id',
      out: 'sewa-forklift-3-ton-bandung.html',
      slug: 'sewa-forklift-3-ton-bandung',
      title: 'Sewa Forklift 3 Ton Bandung & Cimahi | Satria Mandiri Forklift',
      description:
        'Sewa forklift diesel 3 ton di Bandung & Cimahi. Unit compact untuk gudang sempit, operator SIO aktif, respon cepat Bandung Raya.',
      h1: 'Sewa Forklift Diesel 3 Ton di Bandung & Cimahi',
      subtitle: 'UNIT COMPACT, COCOK UNTUK GUDANG SEMPIT',
      desc: 'Butuh forklift 3 ton yang lincah dan hemat tempat untuk gudang atau pabrik Anda? Unit 3 ton prima, operator SIO, dan respon cepat dari pool Bandung.',
      activeTab: 'unit-3t',
      body: `
            <p>Forklift diesel 3 ton memiliki bodi compact dengan radius putar kecil. Pilihan utama untuk gudang logistik, depo ekspedisi, dan pabrik manufaktur di Bandung dengan koridor penyimpanan sempit (narrow aisle).</p>
            <p>Mesin diesel-nya sanggup mengangkat beban hingga tinggi mast 4 meter: penataan rak tinggi, bongkar palet dari dalam kontainer, dan pemindahan inventaris harian dengan konsumsi solar efisien.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-forklift-3-ton-bandung.html',
      slug: 'rent-forklift-3-ton-bandung',
      title: 'Rent 3 Ton Forklift Bandung & Cimahi | Satria Mandiri Forklift',
      description:
        'Rent a compact 3-ton diesel forklift in Bandung & Cimahi. Narrow-aisle friendly, SIO operators, fast dispatch across Bandung Raya.',
      h1: 'Diesel Forklift Rental 3 Ton in Bandung & Cimahi',
      subtitle: 'COMPACT UNIT, BEST SUITED FOR NARROW WAREHOUSES',
      desc: 'Need an agile, space-saving 3-ton forklift for your warehouse? Well-maintained units, SIO-certified operators, and fast dispatch from our Bandung pool.',
      activeTab: 'unit-3t',
      body: `
            <p>Our 3-ton diesel forklift has a compact body and a tight turning radius — the default choice for logistics warehouses, depots, and manufacturing plants in Bandung working with narrow aisles.</p>
            <p>Despite its small footprint it lifts up to a 4-metre mast height: high racking, container pallet unloading, and daily inventory moves with low fuel consumption.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sewa-forklift-5-ton-bandung.html',
      slug: 'sewa-forklift-5-ton-bandung',
      title: 'Sewa Forklift 5 Ton Bandung & Cimahi | Satria Mandiri Forklift',
      description:
        'Sewa forklift diesel 5 ton di Bandung & Cimahi untuk pabrik, pemindahan mesin, dan logistik berat. Operator SIO, unit terawat.',
      h1: 'Jasa Sewa Forklift Diesel 5 Ton di Bandung & Cimahi',
      subtitle: 'UNIT MEDIUM DUTY, HANDAL DI SEGALA MEDAN',
      desc: 'Forklift 5 ton medium duty untuk pabrik, pemindahan mesin, dan logistik berat di Bandung Raya. Hubungi kami untuk penawaran hari ini.',
      activeTab: 'unit-5t',
      body: `
            <p>Unit 5 ton medium duty dirancang untuk penggunaan outdoor maupun indoor pabrik: pemindahan mesin industri kapasitas menengah, pembongkaran muatan berat, dan operasional manufaktur di Bandung dan Cimahi.</p>
            <p>Ground clearance ideal dan mesin diesel bertenaga optimal membuat unit ini stabil di lantai semen maupun jalan berkerikil. Kapasitas 5 ton adalah titik seimbang antara kelincahan manuver dan kekuatan angkut.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-forklift-5-ton-bandung.html',
      slug: 'rent-forklift-5-ton-bandung',
      title: 'Rental Forklift 5 Ton Bandung | Satria Mandiri Forklift',
      description:
        'Rent a 5-ton medium-duty diesel forklift in Bandung & Cimahi for factories, machinery moving, and heavy logistics. SIO operators included.',
      h1: 'Rental Forklift 5 Ton Bandung | Medium-Duty Diesel Forklift',
      subtitle: 'MEDIUM-DUTY DIESEL, VERSATILE & RELIABLE',
      desc: 'A 5-ton medium-duty diesel forklift for factories, machinery moving, and heavy logistics across Bandung Raya. Ask for today’s rates.',
      activeTab: 'unit-5t',
      body: `
            <p>Our 5-ton medium-duty unit works outdoors and indoors: relocating mid-sized industrial machinery, unloading heavy raw material, and supporting daily manufacturing operations in Bandung and Cimahi.</p>
            <p>Ideal ground clearance and solid diesel power keep it stable on concrete floors and gravel yards alike — the balance point between manoeuvrability and lifting capacity.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sewa-forklift-7-ton-bandung.html',
      slug: 'sewa-forklift-7-ton-bandung',
      title: 'Sewa Forklift 7 Ton Bandung & Cimahi | Satria Mandiri Forklift',
      description:
        'Sewa forklift heavy duty 7 ton di Bandung & Cimahi untuk pemindahan mesin pabrik, baja, dan material proyek. Operator SIO.',
      h1: 'Jasa Sewa Forklift Diesel 7 Ton di Bandung & Cimahi',
      subtitle: 'UNIT HEAVY DUTY UNTUK PROYEK BESAR & ALAT BERAT',
      desc: 'Sewa forklift heavy duty 7 ton untuk proyek konstruksi, pemindahan alat berat, dan mesin besar di seluruh Bandung Raya.',
      activeTab: 'unit-7t',
      body: `
            <p>Untuk kebutuhan heavy duty, forklift 7 ton memberi tenaga ekstra untuk material konstruksi berat dan relokasi mesin pabrik besar. Chassis diperkuat agar aman di beban maksimal.</p>
            <p>Seluruh unit dijalankan operator berpengalaman dengan SIO Kemnaker aktif. Tersedia skema harian, per shift, maupun kontrak bulanan sesuai jadwal proyek Anda.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-forklift-7-ton-bandung.html',
      slug: 'rent-forklift-7-ton-bandung',
      title: 'Rent 7 Ton Forklift Bandung & Cimahi | Satria Mandiri Forklift',
      description:
        'Rent a heavy-duty 7-ton diesel forklift in Bandung & Cimahi for factory relocation, steel, and project material handling. SIO operators.',
      h1: 'Diesel Forklift Rental 7 Ton in Bandung & Cimahi',
      subtitle: 'HEAVY-DUTY DIESEL FOR BIG PROJECTS & EQUIPMENT',
      desc: 'Heavy-duty 7-ton forklifts for construction projects, heavy equipment handling, and large machinery across Bandung Raya.',
      activeTab: 'unit-7t',
      body: `
            <p>For heavy-duty work, our 7-ton unit delivers extra lifting power for structural steel, concrete elements, and large factory machinery. The reinforced chassis keeps it safe at maximum load.</p>
            <p>Every unit runs with an experienced crew holding an active Kemnaker SIO licence. Daily, shift-based, or monthly contracts are available to match your project schedule.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sewa-forklift-10-ton-bandung.html',
      slug: 'sewa-forklift-10-ton-bandung',
      title: 'Sewa Forklift 10 Ton Bandung | Heavy Duty & Operator SIO',
      description:
        'Sewa forklift 10 ton Bandung untuk pemindahan mesin dan beban industri. Unit diesel heavy duty, operator SIO, survey akses lokasi.',
      h1: 'Sewa Forklift Diesel 10 Ton di Bandung',
      subtitle: 'HEAVY DUTY UNTUK MESIN INDUSTRI DAN BEBAN BESAR',
      desc: 'Butuh forklift 10 ton di Bandung? Kami bantu pemindahan mesin, material konstruksi, dan bongkar muat industri dengan operator SIO serta survey akses.',
      activeTab: 'unit-10t',
      body: `
            <p>Forklift 10 ton cocok untuk pemindahan mesin pabrik, material konstruksi, peti kemas, dan beban yang melebihi kapasitas unit 7 ton. Sebelum pengiriman, tim kami memeriksa berat beban, titik angkat, lebar akses, dan kondisi lantai.</p>
            <p>Layanan mencakup Bandung Kota, Cimahi, Batujajar, Cimareme, Gedebage, Kopo, dan Rancaekek. Kirim lokasi, perkiraan berat, dan jadwal kerja via WhatsApp untuk rekomendasi unit dan penawaran mobilisasi.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-forklift-10-ton-bandung.html',
      slug: 'rent-forklift-10-ton-bandung',
      title: 'Rent 10 Ton Forklift Bandung | Heavy Duty & SIO Operator',
      description:
        'Rent a 10-ton diesel forklift in Bandung for machinery moving and industrial loads. SIO operators, site access check, Bandung Raya delivery.',
      h1: '10 Ton Diesel Forklift Rental in Bandung',
      subtitle: 'HEAVY-DUTY FOR INDUSTRIAL MACHINERY AND LARGE LOADS',
      desc: 'Need a 10-ton forklift in Bandung? We handle machinery relocation, construction material, and industrial loading with SIO operators and an access check.',
      activeTab: 'unit-10t',
      body: `
            <p>Our 10-ton unit covers factory machinery, construction material, containers, and loads beyond the 7-ton class. Before dispatch we review load weight, lifting points, access width, and floor condition.</p>
            <p>Coverage includes Bandung City, Cimahi, Batujajar, Cimareme, Gedebage, Kopo, and Rancaekek. Send location, approximate weight, and schedule via WhatsApp for a unit recommendation and mobilisation quote.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sewa-forklift-15-ton-bandung.html',
      slug: 'sewa-forklift-15-ton-bandung',
      title: 'Sewa Forklift 15 Ton Bandung & Cimahi | Satria Mandiri Forklift',
      description:
        'Sewa forklift diesel 15 ton heavy duty di Bandung & Cimahi untuk beban ekstra besar dan mesin industri. Unit prima, operator ber-SIO.',
      h1: 'Jasa Sewa Forklift Diesel 15 Ton di Bandung & Cimahi',
      subtitle: 'UNIT HEAVY DUTY EKSTRA, TANGGUH UNTUK BEBAN SUPER BESAR',
      desc: 'Butuh forklift 15 ton untuk relokasi mesin pabrik raksasa atau bongkar muat beban super berat? Unit 15 ton prima dengan operator bersertifikat SIO.',
      activeTab: 'unit-15t',
      body: `
            <p>Forklift 15 ton menjadi solusi untuk beton pracetak, komponen alat berat, dan mesin industri raksasa. Sistem hidrolik ganda menjaga stabilitas beban saat pengangkatan kritis.</p>
            <p>Karena dimensinya besar, unit dikirim langsung ke lokasi dengan lowbed/self-loader. Tersedia paket harian maupun kontrak jangka panjang untuk Bandung Raya.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-forklift-15-ton-bandung.html',
      slug: 'rent-forklift-15-ton-bandung',
      title: 'Rent 15 Ton Forklift Bandung & Cimahi | Satria Mandiri Forklift',
      description:
        'Rent a heavy-duty 15-ton diesel forklift in Bandung & Cimahi for massive industrial machinery and extra-heavy loads. Prime fleet, SIO operators.',
      h1: 'Diesel Forklift Rental 15 Ton in Bandung & Cimahi',
      subtitle: 'SUPER HEAVY-DUTY UNIT, CAPABLE OF MASSIVE LOADS',
      desc: 'A powerful 15-ton forklift for factory relocations and extra-heavy lifting, delivered with SIO-certified operators.',
      activeTab: 'unit-15t',
      body: `
            <p>The 15-ton unit handles precast concrete, heavy equipment components, and large industrial machinery. Dual hydraulic systems keep the load stable during critical lifts.</p>
            <p>Due to its size the unit is delivered directly to site by lowbed or self-loader. Daily and long-term contracts are both available across Bandung Raya.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'rental-forklift-cimareme-batujajar.html',
      slug: 'rental-forklift-cimareme-batujajar',
      title: 'Sewa Forklift Batujajar & Cimareme | Satria Mandiri Forklift',
      description:
        'Rental forklift diesel 3-15 ton dan mobile crane di Kawasan Industri Cimareme, Batujajar, Padalarang, Bandung Barat. Operator SIO.',
      h1: 'Sewa & Rental Forklift Batujajar Cimareme',
      subtitle: 'RESPON CEPAT UNTUK KAWASAN INDUSTRI BANDUNG BARAT',
      desc: 'Forklift diesel 3-15 ton dan mobile crane untuk Kawasan Industri Cimareme, Batujajar, Padalarang, dan Bandung Barat. Operator bersertifikat SIO.',
      activeTab: 'all',
      body: `
            <p>Kami melayani kawasan industri strategis Bandung Barat: Cimareme, Batujajar, hingga Padalarang. Pool terdekat membuat mobilisasi dan pengiriman unit ke pabrik atau gudang Anda lebih singkat, sehingga downtime operasional berkurang.</p>
            <p>Seluruh forklift diesel dan mobile crane kami memiliki sertifikat Riksa Uji dan dijalankan operator dengan SIO aktif — sesuai standar K3 kawasan industri Bandung Barat.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rental-forklift-cimareme-batujajar.html',
      slug: 'rental-forklift-cimareme-batujajar',
      title: 'Forklift & Crane Rental Cimareme & Batujajar | Satria Mandiri',
      description:
        'Diesel forklift rental 3-15 ton and mobile cranes for Cimareme Industrial Zone, Batujajar, Padalarang, and West Bandung. SIO operators.',
      h1: 'Diesel Forklift & Crane Rental in Cimareme & Batujajar',
      subtitle: 'QUICK RESPONSE FOR WEST BANDUNG INDUSTRIAL AREAS',
      desc: '3-15 ton diesel forklifts and mobile cranes for Cimareme Industrial Zone, Batujajar, Padalarang, and other West Bandung locations.',
      activeTab: 'all',
      body: `
            <p>We serve the strategic industrial hubs of West Bandung: Cimareme, Batujajar, and Padalarang. Our nearby pool shortens mobilisation and delivery to your plant or warehouse, cutting operational downtime.</p>
            <p>Every diesel forklift and mobile crane carries an active Riksa Uji safety certificate and is manned by SIO-certified crew, matching the safety standards of West Bandung industrial zones.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sewa-forklift-rancaekek.html',
      slug: 'sewa-forklift-rancaekek',
      title: 'Sewa Forklift & Crane Rancaekek Cileunyi | Satria Mandiri Forklift',
      description:
        'Rental forklift diesel 3-15 ton dan mobile crane untuk Kawasan Industri Rancaekek, Jatinangor, Cileunyi, Bandung Timur.',
      h1: 'Jasa Sewa Forklift & Crane di Rancaekek & Cileunyi',
      subtitle: 'SIAP KIRIM CEPAT KE KAWASAN INDUSTRI RANCAEKEK',
      desc: 'Forklift diesel dan crane untuk Kawasan Industri Rancaekek, Jatinangor, Cileunyi, dan sekitarnya. Unit terawat siap kerja shift atau lembur.',
      activeTab: 'all',
      body: `
            <p>Respon cepat untuk bongkar muat bahan baku dan hasil produksi pabrik tekstil, garmen, serta pergudangan logistik di Bandung Timur. Unit 3-15 ton maupun mobile crane siap dikirim ke Rancaekek, Linggar, dan Cileunyi.</p>
            <p>Dengan akses Tol Cileunyi, pengiriman unit lebih efisien di luar jam sibuk. Tim mekanik dan operator siaga untuk sistem kerja shift maupun lembur pabrik.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-forklift-rancaekek.html',
      slug: 'rent-forklift-rancaekek',
      title: 'Forklift & Crane Rental Rancaekek & Cileunyi | Satria Mandiri',
      description:
        'Diesel forklift rental 3-15 ton and mobile cranes for Rancaekek Industrial Area, Jatinangor, Cileunyi, and East Bandung.',
      h1: 'Forklift & Crane Rental in Rancaekek & Cileunyi',
      subtitle: 'PROMPT DELIVERY TO RANCAEKEK INDUSTRIAL ZONE',
      desc: 'Forklift and crane rental for Rancaekek Industrial Area, Jatinangor, Cileunyi, and surrounding zones. Units ready for shift or overtime work.',
      activeTab: 'all',
      body: `
            <p>Fast response for loading raw material and finished goods at textile plants, garment factories, and logistics warehouses in East Bandung. 3-15 ton units and mobile cranes are dispatched to Rancaekek, Linggar, and Cileunyi.</p>
            <p>The Cileunyi toll access keeps delivery efficient outside peak traffic. Our mechanics and operators stay on standby for shift rotations and factory overtime.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sewa-forklift-gedebage.html',
      slug: 'sewa-forklift-gedebage',
      title: 'Sewa & Rental Forklift Gedebage Bandung | Satria Mandiri',
      description:
        'Sewa forklift 3-15 ton dan mobile crane di pergudangan Gedebage, Soekarno-Hatta, Bandung Timur. Respon cepat, harga transparan.',
      h1: 'Sewa & Rental Forklift Gedebage Bandung',
      subtitle: 'SPESIALIS RENTAL FORKLIFT & CRANE GUDANG GEDEBAGE & BYPASS',
      desc: 'Forklift 3-15 ton dan mobile crane di area pergudangan Gedebage, Soekarno-Hatta, dan Bandung Timur. Harga transparan, operator berpengalaman.',
      activeTab: 'all',
      body: `
            <p>Gedebage adalah pusat pergudangan utama Bandung yang menuntut forklift lincah dan crane tangguh untuk kargo impor-ekspor. Kami melayani bongkar kontainer dan logistik e-commerce di sepanjang jalur Soekarno-Hatta.</p>
            <p>Tarif kompetitif dengan administrasi sederhana. Unit dikirim dari yard terdekat, baik untuk pekerjaan harian maupun kontrak proyek di Bandung Timur.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-forklift-gedebage.html',
      slug: 'rent-forklift-gedebage',
      title: 'Forklift & Crane Rental Gedebage Bandung | Satria Mandiri',
      description:
        'Rent 3-15 ton diesel forklifts and mobile cranes in Gedebage warehousing, Soekarno-Hatta, and East Bandung. Fast response, transparent rates.',
      h1: 'Diesel Forklift & Crane Rental in Gedebage & East Bandung',
      subtitle: 'WAREHOUSE FORKLIFT & CRANE SPECIALIST IN GEDEBAGE & BYPASS',
      desc: '3-15 ton forklifts and mobile cranes for the Gedebage warehousing hub, Soekarno-Hatta, and East Bandung. Transparent rates, experienced crew.',
      activeTab: 'all',
      body: `
            <p>Gedebage is Bandung’s main warehousing hub, demanding agile forklifts and heavy-duty cranes for import-export cargo. We cover container unloading and e-commerce logistics along the Soekarno-Hatta corridor.</p>
            <p>Competitive rates with simple paperwork. Units are dispatched from the nearest yard for daily jobs or project contracts across East Bandung.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sewa-forklift-terdekat.html',
      slug: 'sewa-forklift-terdekat',
      title: 'Sewa Forklift Terdekat Bandung Raya | Satria Mandiri Forklift',
      description:
        'Mencari sewa forklift terdekat di Bandung Raya? Satria Mandiri melayani sewa forklift harian dan mingguan dengan harga bersahabat.',
      h1: 'Jasa Sewa & Rental Forklift Terdekat di Bandung Raya',
      subtitle: 'SOLUSI RENTAL FORKLIFT TERDEKAT CEPAT DAN BERPENGALAMAN',
      desc: 'Jasa sewa forklift terdekat untuk pemindahan mesin pabrik, konstruksi, dan logistik pergudangan di Bandung Raya.',
      activeTab: 'all',
      prio: '0.7',
      body: `
            <p>Butuh forklift yang bisa datang hari ini? Armada kami tersebar di beberapa titik Bandung Raya sehingga pengiriman langsung dari pool terdekat ke lokasi kerja Anda.</p>
            <p>Tersedia sewa harian, mingguan, dan bulanan dengan operator berpengalaman bersertifikat SIO aktif. Kirim lokasi dan kebutuhan kapasitas via WhatsApp untuk cek ketersediaan.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-forklift-nearest.html',
      slug: 'rent-forklift-nearest',
      title: 'Nearest Forklift Rental in Bandung Raya | Satria Mandiri',
      description:
        'Looking for the nearest forklift rental in Bandung? Daily and weekly forklift hire with SIO operators and fast dispatch.',
      h1: 'Nearest Forklift Rental & Hire in Bandung Raya',
      subtitle: 'FAST RESPONSIVE FORKLIFT RENTAL SERVICES NEARBY',
      desc: 'Nearby forklift rental for factory machinery moving, logistics, and heavy lifting projects across Bandung Raya.',
      activeTab: 'all',
      body: `
            <p>Need a forklift today? Our units are spread across several Bandung Raya points, so dispatch starts from the pool closest to your site.</p>
            <p>Daily, weekly, and monthly hire with experienced SIO-certified operators. Send your location and required capacity via WhatsApp to check availability.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sio-operator-forklift.html',
      slug: 'sio-operator-forklift',
      title: 'Syarat & Cara Mengurus SIO Operator Forklift | Satria Mandiri',
      description:
        'Panduan mengurus SIO forklift resmi: syarat dokumen, tahapan sertifikasi operator forklift Kemnaker, dan pentingnya lisensi untuk K3.',
      h1: 'Syarat & Cara Mengurus SIO Operator Forklift Resmi',
      subtitle: 'EDUKASI & KESELAMATAN KERJA ALAT BERAT',
      desc: 'Pelajari apa itu SIO forklift, syarat dokumen, tahapan sertifikasi operator Kemnaker, dan pentingnya lisensi resmi bagi operator.',
      activeTab: 'all',
      prio: '0.6',
      body: `
            <p>Operator forklift bertanggung jawab penuh atas pengoperasian unit secara aman. Kemnaker mewajibkan setiap pengemudi memiliki Surat Izin Operasional (SIO) sebagai bukti kompetensi dan lisensi resmi.</p>
            <p>Untuk memperolehnya, calon operator mengikuti pelatihan K3 di PJK3 yang ditunjuk. Syarat umum: usia minimal 18 tahun, ijazah pendidikan, surat keterangan sehat, pas foto, serta lulus ujian teori dan praktik.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-forklift-sio-operator.html',
      slug: 'rent-forklift-sio-operator',
      title: 'SIO Forklift Operator Licence Guide | Satria Mandiri',
      description:
        'How to obtain an official SIO forklift operator licence in Indonesia: documents, Kemnaker certification steps, and why the licence matters for K3.',
      h1: 'How to Obtain an Official SIO Forklift Operator Licence',
      subtitle: 'SAFETY EDUCATION & HEAVY MACHINERY LICENCE GUIDE',
      desc: 'Understand the certification pathway, required documents, and the role of a licensed forklift operator under Kemnaker rules.',
      activeTab: 'all',
      body: `
            <p>A forklift operator is fully responsible for running the unit safely. Kemnaker requires every driver to hold an official Operating Licence (SIO) as proof of competence.</p>
            <p>To obtain one, candidates complete a K3 training course at an appointed PJK3. Standard requirements: minimum age 18, school certificate, medical clearance, photos, and passing theoretical and practical exams.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sewa-crane-20-ton-bandung.html',
      slug: 'sewa-crane-20-ton-bandung',
      title: 'Sewa Crane 20 Ton Bandung & Cimahi | Satria Mandiri Forklift',
      description:
        'Jasa sewa mobile crane 20 ton di Bandung & Cimahi untuk erection dan instalasi mesin. Operator SIO aktif, respon cepat.',
      h1: 'Jasa Sewa Mobile Crane 20 Ton di Bandung & Cimahi',
      subtitle: 'UNIT MOBILE, COCOK UNTUK PROYEK & INSTALASI MESIN SEDANG',
      desc: 'Mobile crane 20 ton yang gesit dan tangguh untuk proyek konstruksi atau pemindahan mesin sedang, dengan operator berpengalaman.',
      activeTab: 'crane-20t',
      body: `
            <p>Mobile crane 20 ton fleksibel untuk erection balok beton, pemasangan tiang pancang ringan, maupun instalasi mesin pabrik berukuran sedang. Setup di lapangan relatif cepat sehingga jadwal proyek lebih efisien.</p>
            <p>Unitnya lincah di jalanan Bandung Raya dan sanggup menjangkau proyek perkotaan dengan boom teleskopik. Operator dibekali SIO kelas crane mobil aktif dari Kemnaker.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-crane-20-ton-bandung.html',
      slug: 'rent-crane-20-ton-bandung',
      title: 'Rent 20 Ton Crane Bandung & Cimahi | Satria Mandiri Forklift',
      description:
        'Rent a 20-ton mobile crane in Bandung & Cimahi for erection and machinery installation. Active SIO operators, fast response.',
      h1: 'Mobile Crane Rental 20 Ton in Bandung & Cimahi',
      subtitle: 'COMPACT MOBILE CRANE FOR MEDIUM PROJECTS & MACHINERY',
      desc: 'A mobile, efficient 20-ton crane for construction projects and medium machinery installation, with experienced operators.',
      activeTab: 'crane-20t',
      body: `
            <p>The 20-ton mobile crane is flexible for concrete beam erection, light piling, and medium machinery installation. Fast on-site setup keeps your construction schedule efficient.</p>
            <p>It manoeuvres well on Bandung Raya roads and reaches urban sites with a telescopic boom. Our crew holds an active Kemnaker mobile crane SIO licence.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sewa-crane-25-ton-bandung.html',
      slug: 'sewa-crane-25-ton-bandung',
      title: 'Sewa Crane 25 Ton Bandung & Cimahi | Satria Mandiri Forklift',
      description:
        'Jasa sewa mobile crane 25 ton di Bandung & Cimahi untuk erection baja dan konstruksi jembatan. Operator SIO aktif.',
      h1: 'Jasa Sewa Mobile Crane 25 Ton di Bandung & Cimahi',
      subtitle: 'KAPASITAS MEDIUM, UTAMA UNTUK ERECTION BAJA & JEMBATAN',
      desc: 'Rental truck crane 25 ton untuk pemasangan baja, konstruksi jembatan, dan bongkar muat kontainer di Bandung Raya.',
      activeTab: 'crane-25t',
      body: `
            <p>Truck crane 25 ton dilengkapi panjang boom optimal untuk rangka baja ruko, jembatan sekunder, dan pemindahan beban outdoor yang butuh jangkauan tinggi. Kestabilan outrigger menjaga pengangkatan ekstrem tetap aman.</p>
            <p>Unit disewakan lengkap dengan aksesoris rigging pendukung (shackle, webbing sling, wire rope) yang teruji. Tersedia opsi harian maupun bulanan.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-crane-25-ton-bandung.html',
      slug: 'rent-crane-25-ton-bandung',
      title: 'Rent 25 Ton Crane Bandung & Cimahi | Satria Mandiri Forklift',
      description:
        'Rent a 25-ton mobile crane in Bandung & Cimahi for steel erection and bridge construction. Active SIO operators.',
      h1: 'Mobile Crane Rental 25 Ton in Bandung & Cimahi',
      subtitle: 'MEDIUM CAPACITY, IDEAL FOR STEEL ERECTION & BRIDGES',
      desc: 'A 25-ton truck crane for steel installation, bridge work, and container handling across Bandung Raya.',
      activeTab: 'crane-25t',
      body: `
            <p>Our 25-ton truck crane has the boom length for steel shop-house frames, secondary bridges, and outdoor lifts that need vertical reach. Outrigger stability keeps extreme lifts safe.</p>
            <p>The unit comes with tested rigging accessories (shackles, webbing slings, wire rope). Daily and monthly options are available.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sewa-crane-35-ton-bandung.html',
      slug: 'sewa-crane-35-ton-bandung',
      title: 'Sewa Crane 35 Ton Bandung & Cimahi | Satria Mandiri Forklift',
      description:
        'Jasa sewa rough terrain crane 35 ton di Bandung & Cimahi untuk medan off-road. Operator ber-SIO aktif, respon cepat.',
      h1: 'Jasa Sewa Rough Terrain Crane 35 Ton di Bandung & Cimahi',
      subtitle: 'UNIT ROUGH TERRAIN, TANGGUH DI MEDAN BERLUMPUR & OFF-ROAD',
      desc: 'Rough terrain crane 35 ton untuk medan kasar atau area berlumpur, dibekali ban off-road besar dan operator berpengalaman.',
      activeTab: 'crane-35t',
      body: `
            <p>Rough terrain crane 35 ton memakai penggerak off-road dan ban besar bermotif pacul. Cocok untuk proyek infrastruktur jalan, jembatan, atau area proyek baru yang medannya masih tanah basah dan bergelombang.</p>
            <p>Meski handal di medan kasar, sistem hidrolik modern membuat pengangkatan tetap presisi. Direkomendasikan untuk pembukaan lahan industri baru di Bandung Barat maupun Bandung Regency.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-crane-35-ton-bandung.html',
      slug: 'rent-crane-35-ton-bandung',
      title: 'Rent 35 Ton Crane Bandung & Cimahi | Satria Mandiri Forklift',
      description:
        'Rent a rough terrain 35-ton crane in Bandung & Cimahi for muddy off-road sites. Active SIO crew, fast response.',
      h1: 'Rough Terrain Crane Rental 35 Ton in Bandung & Cimahi',
      subtitle: 'ROUGH TERRAIN CRANE, BUILT FOR MUDDY & OFF-ROAD SITES',
      desc: 'A 35-ton rough terrain crane for tough or muddy ground, with large off-road tyres and experienced operators.',
      activeTab: 'crane-35t',
      body: `
            <p>Our 35-ton rough terrain crane uses off-road drive and large traction tyres. It suits road and bridge infrastructure, or new project sites where ground is still wet and uneven.</p>
            <p>Despite the rough-ground capability, modern hydraulic controls keep lifts precise. Recommended for new industrial land clearing in West Bandung and Bandung Regency.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sewa-crane-45-ton-bandung.html',
      slug: 'sewa-crane-45-ton-bandung',
      title: 'Sewa Crane 45 Ton Bandung & Cimahi | Satria Mandiri Forklift',
      description:
        'Jasa sewa mobile crane 45 ton heavy duty di Bandung & Cimahi untuk konstruksi besar. Stabilizer kokoh, boom hingga 42 meter.',
      h1: 'Jasa Sewa Mobile Crane 45 Ton di Bandung & Cimahi',
      subtitle: 'UNIT HEAVY DUTY UNTUK KONSTRUKSI BESAR & MESIN RAKSASA',
      desc: 'Truck crane 45 ton heavy duty dengan stabilizer kokoh dan boom hingga 42 meter untuk proyek konstruksi skala besar di Bandung.',
      activeTab: 'crane-45t',
      body: `
            <p>Kapasitas maksimal 45 ton dengan boom teleskopik hingga 42 meter adalah andalan proyek gedung bertingkat, pemasangan girder beton, dan evakuasi alat berat di Bandung dan Cimahi. Outrigger hidrolik kokoh menjaga distribusi berat.</p>
            <p>Karena tergolong super heavy duty, penyewaan selalu diawali survei lokasi oleh tim kami untuk memastikan daya dukung tanah dan ruang manuver.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-crane-45-ton-bandung.html',
      slug: 'rent-crane-45-ton-bandung',
      title: 'Rent 45 Ton Crane Bandung & Cimahi | Satria Mandiri Forklift',
      description:
        'Rent a heavy-duty 45-ton mobile crane in Bandung & Cimahi for large construction. Strong stabilisers, boom up to 42 metres.',
      h1: 'Mobile Crane Rental 45 Ton in Bandung & Cimahi',
      subtitle: 'HEAVY-DUTY MOBILE CRANE FOR LARGE SCALE CONSTRUCTION',
      desc: 'A 45-ton heavy-duty truck crane with robust stabilisers and boom up to 42 metres for large construction projects in Bandung.',
      activeTab: 'crane-45t',
      body: `
            <p>A 45-ton maximum load with a telescopic boom reaching 42 metres is the workhorse for high-rise buildings, girder installation, and heavy equipment recovery in Bandung and Cimahi. Heavy hydraulic outriggers secure load distribution.</p>
            <p>As a super heavy-duty machine, every hire starts with a site survey by our team to verify ground bearing capacity and clearance.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sewa-forklift-kopo-bandung.html',
      slug: 'sewa-forklift-kopo-bandung',
      title: 'Sewa Forklift Kopo Bandung | Gudang & Pabrik | Satria Mandiri',
      description:
        'Sewa forklift diesel 3-15 ton di Kopo, Bandung Selatan. Dekat Bizpark & akses Tol Soroja, operator SIO, mobilisasi cepat dari pool Karasak.',
      h1: 'Sewa Forklift Diesel di Kopo Bandung',
      subtitle: 'GUDANG & PABRIK KORIDOR KOPO – SOEKARNO-HATTA',
      desc: 'Forklift diesel 3-15 ton untuk kawasan gudang Kopo, Kopo Bizpark, dan pabrik sepanjang Soekarno-Hatta dengan mobilisasi cepat.',
      activeTab: 'all',
      body: `
            <p>Koridor Kopo adalah jalur pergudangan padat Bandung Selatan: Kopo Sayati, Cigondewah, hingga Kopo Bizpark. Beban kerja di sini didominasi bongkar palet, penataan rak tinggi, dan perpindahan barang antar gudang dalam waktu singkat.</p>
            <p>Pool kami di Karasak Lama berjarak sekitar 6 km dari Kopo, sehingga unit bisa tiba tanpa biaya trailer panjang. Untuk gudang dengan lorong rapat, unit 3 ton pilihan utama; untuk gudang dengan beban kontainer, tersedia 7-15 ton.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-forklift-kopo-bandung.html',
      slug: 'rent-forklift-kopo-bandung',
      title: 'Forklift Rental Kopo Bandung | Warehouses | Satria Mandiri',
      description:
        'Rent 3-15 ton diesel forklifts in Kopo, South Bandung. Close to Bizpark and the Soroja toll, SIO operators, fast mobilisation from our Karasak pool.',
      h1: 'Diesel Forklift Rental in Kopo, Bandung',
      subtitle: 'WAREHOUSES & FACTORIES ALONG THE KOPO CORRIDOR',
      desc: '3-15 ton diesel forklifts for the Kopo warehouse belt, Kopo Bizpark, and plants along Soekarno-Hatta with fast mobilisation.',
      activeTab: 'all',
      body: `
            <p>The Kopo corridor is South Bandung's dense warehousing belt: Kopo Sayati, Cigondewah, up to Kopo Bizpark. Work here is dominated by pallet handling, high racking, and moving goods between warehouses quickly.</p>
            <p>Our Karasak Lama pool sits about 6 km from Kopo, so units arrive without long trailer cost. For tight aisles we recommend 3-ton units; container loads are served by 7-15 ton units.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sewa-forklift-soreang-bandung.html',
      slug: 'sewa-forklift-soreang-bandung',
      title: 'Sewa Forklift Soreang Kab. Bandung | Satria Mandiri Forklift',
      description:
        'Rental forklift diesel 3-15 ton di Soreang, Kabupaten Bandung. Melayani pabrik garmen, depo, dan proyek lewat Tol Soroja. Operator SIO.',
      h1: 'Sewa Forklift Diesel di Soreang Kabupaten Bandung',
      subtitle: 'PABRIK GARMEN, DEPO, DAN PROYEK KABUPATEN BANDUNG',
      desc: 'Forklift diesel 3-15 ton untuk pabrik garmen, gudang, dan proyek di Soreang dan sekitarnya. Mobilisasi via Tol Soroja, operator SIO.',
      activeTab: 'all',
      body: `
            <p>Soreang dan sabuk pabrik garmen sekitarnya (Katapang, Kutawaringin, Banjaran) membutuhkan forklift yang tahan kerja shift panjang di lantai pabrik dan halaman paving. Karakter beban di sini umumnya palet bahan jadi dan gulungan/boks ekspor.</p>
            <p>Akses Tol Soroja membuat pengiriman unit dari Bandung Kota lebih efisien, termasuk pada jam produksi. Tersedia skema kontrak bulanan untuk pabrik yang butuh unit standby setiap hari.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-forklift-soreang-bandung.html',
      slug: 'rent-forklift-soreang-bandung',
      title: 'Forklift Rental Soreang Bandung Regency | Satria Mandiri',
      description:
        'Rent 3-15 ton diesel forklifts in Soreang, Bandung Regency. Serving garment plants, depots, and projects via the Soroja toll. SIO operators.',
      h1: 'Diesel Forklift Rental in Soreang, Bandung Regency',
      subtitle: 'GARMENT PLANTS, DEPOTS, AND PROJECTS IN BANDUNG REGENCY',
      desc: '3-15 ton diesel forklifts for garment factories, warehouses, and projects in Soreang and surroundings. Soroja toll access, SIO operators.',
      activeTab: 'all',
      body: `
            <p>Soreang and the surrounding garment belt (Katapang, Kutawaringin, Banjaran) need forklifts that hold up to long shifts on factory floors and paved yards. Loads here are typically finished-goods pallets and export cartons.</p>
            <p>The Soroja toll keeps dispatch from Bandung City efficient, including during production hours. Monthly standby contracts are available for plants that need a unit every day.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sewa-forklift-padalarang.html',
      slug: 'sewa-forklift-padalarang',
      title: 'Sewa Forklift & Crane Padalarang | Satria Mandiri Forklift',
      description:
        'Rental forklift diesel 3-15 ton dan mobile crane di Padalarang, KBB. Melayani kawasan industri dan proyek perumahan lewat Tol Padalarang.',
      h1: 'Sewa Forklift & Crane di Padalarang Bandung Barat',
      subtitle: 'KAWASAN INDUSTRI DAN PROYEK BANDUNG BARAT',
      desc: 'Forklift diesel 3-15 ton serta mobile crane untuk kawasan industri dan proyek Padalarang, Batujajar, dan Bandung Barat.',
      activeTab: 'all',
      body: `
            <p>Padalarang menjadi simpul industri dan logistik Bandung Barat: pabrik tekstil, pergudangan, serta proyek perumahan skala besar. Venue operasi sering berupa halaman berkerikil atau jalan beton yang menuntut ground clearance lebih tinggi — semua unit kami diesel.</p>
            <p>Berada di jalur Tol Padalarang membuat mobilisasi unit berat masuk cepat. Untuk proyek struktur, mobile crane 20-45 ton dapat dikirim dalam paket yang sama dengan forklift.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-forklift-padalarang.html',
      slug: 'rent-forklift-padalarang',
      title: 'Forklift & Crane Rental Padalarang | Satria Mandiri Forklift',
      description:
        'Rent 3-15 ton diesel forklifts and mobile cranes in Padalarang, West Bandung. Serving industrial zones and projects via the Padalarang toll.',
      h1: 'Forklift & Crane Rental in Padalarang, West Bandung',
      subtitle: 'INDUSTRIAL ZONES AND PROJECTS IN WEST BANDUNG',
      desc: '3-15 ton diesel forklifts and mobile cranes for industrial zones and projects in Padalarang, Batujajar, and West Bandung.',
      activeTab: 'all',
      body: `
            <p>Padalarang is West Bandung's industrial and logistics junction: textile plants, warehousing, and large housing projects. Work sites range from gravel yards to concrete roads, so the extra ground clearance of our diesel fleet matters.</p>
            <p>Direct Padalarang toll access keeps heavy unit dispatch quick. For structural work, 20-45 ton mobile cranes can be delivered in the same package as forklifts.</p>
        `,
    },
  },
  {
    id: {
      lang: 'id',
      out: 'sewa-forklift-cimahi.html',
      slug: 'sewa-forklift-cimahi',
      title: 'Sewa Forklift Cimahi | Kawasan Industri Leuwigajah | Satria Mandiri',
      description:
        'Sewa forklift diesel 3-15 ton di Cimahi: Leuwigajah, Cibeureum, Cimahi Selatan. Blok tektonik dan pergudangan, operator SIO, respon cepat.',
      h1: 'Sewa Forklift Diesel di Cimahi',
      subtitle: 'LEUWIGAJAH, CIBEUREUM, DAN KAWASAN INDUSTRI CIMAHI',
      desc: 'Forklift diesel 3-15 ton untuk kawasan industri Leuwigajah, Cibeureum, dan pergudangan Cimahi dengan respon cepat.',
      activeTab: 'all',
      body: `
            <p>Cimahi punya karakter industri berbeda dari Bandung Kota: banyak pabrik tektonik dan garmen di Leuwigajah dan Cibeureum dengan halaman sempit, akses gang, serta larangan truk besar masuk jam tertentu. Unit 3-5 ton paling sering dipakai karena lebih mudah bermanuver.</p>
            <p>Karena jarak dari pool Karasak Lama hanya sekitar 10 km, mobilisasi bisa dilakukan dini hari sehingga unit siap saat shift pagi dimulai. Operator SIO tersedia untuk kerja shift maupun lembur.</p>
        `,
    },
    en: {
      lang: 'en',
      out: 'en/rent-forklift-cimahi.html',
      slug: 'rent-forklift-cimahi',
      title: 'Forklift Rental Cimahi | Leuwigajah Industrial Zone | Satria Mandiri',
      description:
        'Rent 3-15 ton diesel forklifts in Cimahi: Leuwigajah, Cibeureum, South Cimahi. Textile and garment plants, SIO operators, fast response.',
      h1: 'Diesel Forklift Rental in Cimahi',
      subtitle: 'LEUWIGAJAH, CIBEUREUM, AND CIMAHI INDUSTRIAL ZONES',
      desc: '3-15 ton diesel forklifts for the Leuwigajah and Cibeureum industrial zones plus Cimahi warehousing, with fast response.',
      activeTab: 'all',
      body: `
            <p>Cimahi's industrial profile differs from Bandung City: many textile and garment plants in Leuwigajah and Cibeureum work with tight yards, narrow access lanes, and heavy-truck restrictions at certain hours. 3-5 ton units are the most used because they manoeuvre more easily.</p>
            <p>About 10 km from our Karasak Lama pool, dispatch can run before dawn so the unit is ready when the morning shift starts. SIO operators are available for shifts and overtime.</p>
        `,
    },
  },
];
