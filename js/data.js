/* =========================================================
   data.js — SEMUA ISI WEBSITE ADA DI SINI
   Ubah teks project, pengalaman, organisasi, dan kontak di file ini.
   Tidak perlu menyentuh file lain untuk mengganti isi.
   ========================================================= */

const IMG = {
  home: "images/home.webp",
  about: "images/about.webp",
};

/* ---------- Pendidikan ---------- */
const EDUCATION = [
  {
    date: "Sep 2023 – Saat ini",
    school: "Universitas Pamulang, Kampus Serang",
    major: "Sarjana Sistem Informasi",
    gpa: "IPK 3.77 / 4.00",
    desc: "Fokus pada analisis proses bisnis, pengembangan sistem, dan analisis data.",
    points: ["Pengabdian Kepada Masyarakat (PKM) di SMK Informatika Kota Serang"],
  },
  {
    date: "Jun 2020 – Jul 2023",
    school: "SMAN 4 Kota Serang",
    major: "Ilmu Pengetahuan Sosial",
    desc: "Aktif dalam organisasi sekolah dan kegiatan kepanitiaan acara.",
    points: [],
  },
];

/* ---------- Skill (angka persen bisa kamu ubah) ---------- */
const SKILLS = [
  { name: "Desain Grafis", icon: "pen", pct: 85, tools: "Canva, Figma" },
  { name: "Video Editing", icon: "video", pct: 90, tools: "CapCut, Alight Motion, VN" },
  { name: "Photography", icon: "cam", pct: 80, tools: "Dokumentasi acara & konten" },
  { name: "Project Management", icon: "layers", pct: 88, tools: "Ketua pelaksana, koordinasi panitia" },
  { name: "Administrasi", icon: "doc", pct: 92, tools: "Agenda rapat, notulensi, surat resmi" },
  { name: "Data Analyst", icon: "chart", pct: 75, tools: "Python, Looker Studio, Excel, Tableau" },
  { name: "Web Development", icon: "code", pct: 70, tools: "HTML, CSS, JavaScript, PHP, MySQL" },
  { name: "Microsoft Office", icon: "clip", pct: 95, tools: "Word, Excel" },
];

/* ---------- Tools (ikon kotak di About) ---------- */
/* img: logo PNG (latar transparan) di images/tools; tanpa img = ikon umum */
const TOOLS = [
  { name: "Word", img: "images/tools/word.png" },
  { name: "Excel", img: "images/tools/excel.png" },
  { name: "VS Code", img: "images/tools/vscode.png" },
  { name: "CapCut", img: "images/tools/capcut.png" },
  { name: "Canva", img: "images/tools/canva.png" },
  { name: "Figma", img: "images/tools/figma.png" },
  { name: "Looker Studio", img: "images/tools/looker.png" },
];

const LANGS = [
  ["Indonesia", "Native"],
  ["Inggris", "Dasar"],
  ["Jepang", "Dasar"],
];

const CATS = [
  {
    id: "web-development",
    key: "web",
    name: "Web Development",
    label: "Web Development",
    icon: "code",
    art: "web",
    v: 0,
    desc: "Kumpulan project pengembangan website dengan desain responsif dan fungsional.",
  },
  {
    id: "data-analytics",
    key: "data",
    name: "Data Analytics",
    label: "Data Analytics",
    icon: "chart",
    art: "data",
    v: 0,
    desc: "Pengolahan, analisis, dan visualisasi data untuk mendukung pelaporan.",
  },
  {
    id: "graphic-design",
    key: "design",
    name: "Graphic Design",
    label: "Graphic Design",
    icon: "pen",
    art: "poster",
    v: 0,
    desc: "Identitas visual, materi publikasi, dan dekorasi acara.",
  },
  {
    id: "video-editing",
    key: "video",
    name: "Video Editing",
    label: "Video Editing",
    icon: "video",
    art: "video",
    v: 0,
    desc: "Produksi dan penyuntingan video edukasi, promosi, dan dokumentasi.",
  },
  {
    id: "project-management",
    key: "pm",
    name: "Project Management / Business & System",
    label: "Project Management",
    icon: "layers",
    art: "flow",
    v: 0,
    desc: "Perencanaan kegiatan, koordinasi tim, administrasi acara, dan analisis proses bisnis.",
  },
];

/* ---------- Project ----------
   gal / docs: ["Keterangan", "path/gambar.webp"]  → foto asli
               ["Keterangan", "jenisIlustrasi", nomor] → ilustrasi
   cover : gambar untuk kartu & halaman detail
   repo  : link GitHub project (kosongkan jika tidak ada)
   shape : "portrait" untuk galeri gambar tegak (reels, story)
*/
const PJIMG = "images/projects/";
const PROJECTS = [
  {
    id: "hi-kopi",
    cat: "web",
    title: "HI-Kopi",
    sub: "Website coffee shop dengan menu interaktif dan keranjang belanja",
    year: "2026",
    role: "Front-end Developer",
    tools: ["HTML", "CSS", "JavaScript"],
    art: "web",
    v: 0,
    cover: PJIMG + "hi-kopi/01.webp",
    repo: "https://github.com/Hiranaaa/HI-Kopi",
    overview:
      "HI-Kopi adalah website coffee shop bertema kopi dan matcha. Pengunjung bisa melihat menu, memfilter kategori, mencari produk, memilih ukuran dan jumlah, lalu memasukkannya ke keranjang belanja.",
    problem:
      "Kedai kopi kecil butuh etalase online yang menampilkan menu, lokasi toko, dan kabar terbaru tanpa harus memakai platform pihak ketiga.",
    solution:
      "Membangun website satu halaman dengan HTML, CSS, dan JavaScript murni: menu dengan filter dan pencarian, modal produk, keranjang belanja, daftar lokasi toko, dan form kontak.",
    features: [
      "Filter menu Coffee / Matcha dan pencarian produk",
      "Modal produk dengan pilihan ukuran dan jumlah",
      "Keranjang belanja dengan total harga otomatis",
      "Lokasi toko, berita, dan form kontak",
      "Animasi muncul saat scroll dan tampilan responsif",
    ],
    proc: [
      ["Planning", "clip"],
      ["UI Design", "pen"],
      ["Development", "code"],
      ["Testing", "shield"],
    ],
    procLabel: "Process",
    gal: [
      ["Hero halaman utama", PJIMG + "hi-kopi/01.webp"],
      ["Bagian About & statistik", PJIMG + "hi-kopi/02.webp"],
      ["Menu dengan filter kategori", PJIMG + "hi-kopi/03.webp"],
      ["Lokasi toko", PJIMG + "hi-kopi/04.webp"],
    ],
    galLabel: "Screenshot",
    result:
      "Website coffee shop yang berjalan penuh di browser tanpa backend, lengkap dengan alur pilih menu sampai keranjang belanja.",
  },
  {
    id: "spk-toko-bintang",
    cat: "web",
    title: "SPK Toko Bintang",
    sub: "Sistem Pendukung Keputusan metode AHP (tokbintelligence)",
    year: "2026",
    role: "Full-stack Developer",
    tools: ["PHP", "MySQL", "Bootstrap 5", "AHP"],
    art: "web",
    v: 1,
    cover: PJIMG + "spk-toko-bintang/01.webp",
    repo: "https://github.com/Hiranaaa/tokbintelligence",
    overview:
      "Sistem Pendukung Keputusan berbasis web untuk Toko Bintang menggunakan metode Analytical Hierarchy Process (AHP). Studi kasusnya adalah pemilihan strategi promosi: iklan media sosial, endorsement influencer lokal, dan live streaming.",
    problem:
      "Keputusan seperti memilih strategi promosi melibatkan banyak kriteria (biaya, jangkauan pasar, kemudahan pengelolaan, konversi penjualan) sehingga sulit diputuskan secara objektif.",
    solution:
      "Membangun aplikasi PHP native dan MySQL yang menghitung bobot kriteria dan alternatif lewat matriks perbandingan berpasangan, lalu menampilkan perangkingan beserta rekomendasinya.",
    features: [
      "CRUD data kriteria dan alternatif",
      "Perhitungan matriks perbandingan berpasangan AHP",
      "Topik proyek dinamis (bisa direset untuk kasus lain)",
      "Ekspor hasil ke PDF dan Excel",
      "Dark mode dan validasi data otomatis",
    ],
    proc: [
      ["Analisis kebutuhan", "search"],
      ["Perancangan database", "db"],
      ["Development", "code"],
      ["Pengujian hitungan", "check"],
    ],
    procLabel: "Process",
    gal: [
      ["Dashboard admin", PJIMG + "spk-toko-bintang/01.webp"],
      ["Hasil akhir & perangkingan", PJIMG + "spk-toko-bintang/02.webp"],
      ["Perbandingan antar kriteria", PJIMG + "spk-toko-bintang/03.webp"],
      ["Halaman login", PJIMG + "spk-toko-bintang/04.webp"],
    ],
    galLabel: "Screenshot",
    result:
      "Aplikasi menghasilkan perangkingan alternatif secara otomatis dan laporan yang bisa langsung diekspor.",
  },
  {
    id: "sportz",
    cat: "web",
    title: "SportZ",
    sub: "Website booking lapangan badminton dan futsal",
    year: "2026",
    role: "Full-stack Developer",
    tools: ["Laravel 12", "Tailwind CSS", "Livewire", "Midtrans", "PostgreSQL"],
    art: "web",
    v: 2,
    cover: PJIMG + "sportz/01.webp",
    repo: "https://github.com/Hiranaaa/sportZ",
    overview:
      "SportZ adalah platform booking lapangan badminton dan futsal. Pelanggan bisa melihat lapangan, memilih slot jam, membayar online, dan check-in dengan QR code, sementara admin mengelola lapangan, booking, pembayaran, dan laporan.",
    problem:
      "Booking lapangan lewat chat rawan jadwal bentrok, pembayaran sulit dilacak, dan pengelola tidak punya rekap pendapatan yang rapi.",
    solution:
      "Membangun aplikasi Laravel dengan slot booking real-time, pembayaran Midtrans, invoice, check-in QR code, serta dasbor admin dengan laporan yang bisa diekspor ke PDF dan Excel.",
    features: [
      "Booking slot lapangan secara real-time",
      "Pembayaran online lewat Midtrans dan invoice otomatis",
      "Check-in dengan QR code",
      "Dasbor admin: lapangan, booking, promo, voucher, ulasan",
      "Laporan pendapatan, ekspor PDF dan Excel",
    ],
    proc: [
      ["Analisis kebutuhan", "search"],
      ["Perancangan database", "db"],
      ["Development", "code"],
      ["Deployment", "flag"],
    ],
    procLabel: "Process",
    gal: [
      ["Landing page", PJIMG + "sportz/01.webp"],
      ["Daftar lapangan", PJIMG + "sportz/02.webp"],
      ["Detail lapangan & jam operasional", PJIMG + "sportz/03.webp"],
      ["Dasbor admin", PJIMG + "sportz/04.webp"],
    ],
    galLabel: "Screenshot",
    result:
      "Alur booking dari pilih lapangan sampai pembayaran dan check-in berjalan dalam satu sistem, dengan rekap yang siap dipakai pengelola.",
  },
  {
    id: "kmeans-jalan-banten",
    cat: "data",
    title: "Clustering Kondisi Jalan",
    sub: "K-Means Clustering 93 ruas jalan Provinsi Banten · Project Data Mining",
    year: "2026",
    role: "Data Analyst",
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Excel"],
    art: "data",
    v: 0,
    cover: PJIMG + "kmeans-jalan-banten/01.webp",
    coverFit: true,
    overview:
      "Project mata kuliah Data Mining yang mengelompokkan ruas jalan Provinsi Banten berdasarkan persentase kondisi jalan (baik, sedang, rusak ringan, rusak berat) menggunakan K-Means Clustering dengan 3 cluster. Perhitungan dikerjakan manual di Excel lalu diverifikasi dengan Python.",
    problem:
      "Data kondisi jalan berisi puluhan ruas dengan panjang yang berbeda-beda, sehingga sulit melihat ruas mana yang cukup dirawat rutin dan mana yang perlu diprioritaskan.",
    solution:
      "Memeriksa konsistensi data (panjang total vs jumlah kondisi), mengeluarkan 1 data anomali, mengubah panjang tiap kondisi menjadi persentase, lalu menjalankan K-Means dengan Euclidean Distance sampai tidak ada lagi data yang berpindah cluster.",
    featLabel: "Hasil Clustering",
    features: [
      "93 ruas diperiksa; 8 ruas perlu ditinjau dan 1 anomali dikeluarkan, sehingga 92 ruas dianalisis",
      "K = 3, konvergen setelah iterasi ketiga (tidak ada data yang berpindah cluster)",
      "Kondisi Prima / Pemeliharaan Rutin: 85 ruas (92,39%)",
      "Perawatan Berkala: 4 ruas (4,35%)",
      "Prioritas Rekonstruksi: 3 ruas (3,26%), rata-rata rusak berat 36,10%",
    ],
    proc: [
      ["Pemeriksaan data", "search"],
      ["Data cleaning", "layers"],
      ["Transformasi persentase", "table"],
      ["K-Means (Excel & Python)", "terminal"],
    ],
    procLabel: "Process",
    gal: [
      ["Sebaran hasil clustering: kondisi baik vs rusak berat", PJIMG + "kmeans-jalan-banten/01.webp", "c"],
      ["Jumlah ruas jalan per cluster", PJIMG + "kmeans-jalan-banten/02.webp", "c"],
      ["Karakteristik centroid akhir setiap cluster", PJIMG + "kmeans-jalan-banten/03.webp", "c"],
    ],
    galLabel: "Visualisasi (Python)",
    result:
      "Sebagian besar ruas (92,39%) berada pada kondisi prima, sementara 3 ruas teridentifikasi sebagai prioritas rekonstruksi dan bisa menjadi bahan pertimbangan penanganan.",
  },
  {
    id: "sensasi",
    cat: "design",
    title: "SENSASI 2025",
    sub: "Identitas visual Seminar Nasional Program Studi Sistem Informasi",
    year: "2025",
    role: "Publikasi, Dekorasi & Dokumentasi",
    tools: ["Canva", "Figma"],
    art: "poster",
    v: 1,
    cover: PJIMG + "sensasi/poster.webp",
    overview:
      "Merancang identitas visual SENSASI, Seminar Nasional Program Studi Sistem Informasi Universitas Pamulang Kampus Serang bertema “Unlocking Digital Potential: Big Data and AI as the Core of Smart Transformation”: poster, backdrop panggung, twibbon, dan konten media sosial.",
    problem:
      "Acara membutuhkan identitas visual yang konsisten, dari promosi di media sosial sampai dekorasi di lokasi acara.",
    solution:
      "Menyusun satu gaya visual biru gelap bernuansa teknologi, lalu menerapkannya ke poster pembicara, backdrop, twibbon, live report, dan photobooth.",
    proc: [
      ["Konsep visual", "idea"],
      ["Desain materi", "pen"],
      ["Produksi & dekorasi", "tool"],
      ["Dokumentasi", "cam"],
    ],
    procLabel: "Process",
    gal: [
      ["Poster pembicara", PJIMG + "sensasi/poster.webp"],
      ["Backdrop panggung", PJIMG + "sensasi/backdrop.webp"],
      ["Twibbon peserta", PJIMG + "sensasi/twibbon.webp", "p"],
      ["Twibbon dipakai di Instagram Story", PJIMG + "sensasi/story.webp", "p"],
    ],
    galLabel: "Output Karya",
    docs: [
      ["Foto bersama panitia dan peserta", PJIMG + "sensasi/foto-1.webp"],
      ["Backdrop di aula acara", PJIMG + "sensasi/foto-2.webp"],
      ["Penampilan pembuka", PJIMG + "sensasi/foto-3.webp"],
      ["Sesi talkshow", PJIMG + "sensasi/foto-4.webp"],
    ],
    docLabel: "Dokumentasi Kegiatan",
    result:
      "Materi publikasi dan dekorasi terpakai dari tahap promosi sampai hari acara, dengan tampilan yang seragam di semua media.",
  },
  {
    id: "rumah-konseling",
    cat: "video",
    title: "Rumah Konseling Aku Temanmu",
    sub: "Video recap kegiatan dan konten edukasi untuk Instagram Reels",
    year: "2026",
    role: "Video Editor",
    tools: ["CapCut", "Alight Motion", "VN", "Canva"],
    art: "video",
    v: 0,
    cover: PJIMG + "rumah-konseling/02.webp",
    shape: "portrait",
    overview:
      "Sebagai Video Editor di Divisi Information and Technology, saya memproduksi dan menyunting video recap kegiatan serta konten edukasi untuk Instagram, termasuk desain cover reels-nya.",
    problem:
      "Kegiatan organisasi perlu dipublikasikan secara rutin dengan video yang rapi, konsisten, dan menarik di feed.",
    solution:
      "Mendokumentasikan setiap acara besar, menyunting footage menjadi reels berdurasi pendek, lalu membuat cover dengan gaya visual yang seragam.",
    proc: [
      ["Dokumentasi", "cam"],
      ["Editing", "video"],
      ["Desain cover", "pen"],
      ["Publikasi", "check"],
    ],
    procLabel: "Process",
    gal: [
      ["Recap Campaign Hari Kesehatan Mental Sedunia", PJIMG + "rumah-konseling/01.webp"],
      ["Mitedi 5D: Pertolongan di Situasi Genting", PJIMG + "rumah-konseling/02.webp"],
      ["Recap Seminar Anti Bullying", PJIMG + "rumah-konseling/03.webp"],
      ["Recap RK Class #21: Unlocking Trust", PJIMG + "rumah-konseling/04.webp"],
    ],
    galLabel: "Cover Reels",
    videoLabel: "Tonton di Instagram",
    videos: [
      "https://www.instagram.com/reel/DfT42DHpWhu/",
      "https://www.instagram.com/reel/DbYWRbLpCFI/",
      "https://www.instagram.com/reel/Da41YwPRHTC/",
      "https://www.instagram.com/reel/DX6sNi6R1Ud/",
    ],
    result: "Konten reels dengan gaya visual konsisten yang siap dipublikasikan di kanal digital organisasi.",
  },
  {
    id: "workshop-hmsi",
    cat: "pm",
    title: "KABAR Vol. 8",
    sub: "Ketua Pelaksana Workshop Optimalisasi LinkedIn · HMSI Universitas Pamulang",
    year: "2025",
    role: "Ketua Pelaksana",
    tools: ["Word", "Excel", "Canva"],
    art: "flow",
    v: 1,
    cover: PJIMG + "workshop-hmsi/02.webp",
    overview:
      "Memimpin pelaksanaan KABAR (Kajian Bareng) Vol. 8, workshop Optimalisasi LinkedIn dari Divisi Pengembangan Minat dan Bakat HMSI, mulai dari konsep acara sampai hari pelaksanaan.",
    problem:
      "Workshop melibatkan banyak panitia, pemateri, dan peserta, sehingga perlu alur kerja yang jelas agar tidak ada tugas yang terlewat.",
    solution:
      "Merancang konsep program, memfasilitasi kebutuhan acara, membagi tugas, dan mengoordinasi tim panitia sampai acara selesai.",
    proc: [
      ["Konsep program", "idea"],
      ["Perencanaan", "clip"],
      ["Koordinasi tim", "users"],
      ["Pelaksanaan", "flag"],
    ],
    procLabel: "Workflow",
    gal: [
      ["Pembukaan workshop", PJIMG + "workshop-hmsi/02.webp"],
      ["Foto bersama peserta dan panitia", PJIMG + "workshop-hmsi/01.webp"],
    ],
    galLabel: "Dokumentasi",
    result: "Workshop terlaksana dengan alur kerja panitia yang terstruktur dan diikuti banyak peserta.",
  },
  {
    id: "sifest",
    cat: "pm",
    title: "SIFEST Vol. 1 2025",
    sub: "PIC Lomba Videografi · Sistem Informasi Festival Universitas Pamulang",
    year: "2025",
    role: "PIC Lomba Videografi",
    tools: ["Koordinasi", "Komunikasi"],
    art: "flow",
    v: 0,
    cover: PJIMG + "sifest/01.webp",
    overview:
      "Menjadi PIC Lomba Videografi di Sistem Informasi Festival (SIFEST) Vol. 1 2025, festival tahunan Program Studi Sistem Informasi Universitas Pamulang Kampus Serang.",
    problem:
      "Lomba melibatkan banyak peserta dari luar kampus yang butuh informasi cepat dan jelas, sambil tetap berkoordinasi dengan PIC lomba lain.",
    solution:
      "Mengoordinasi lomba videografi: berkomunikasi dengan peserta, menjawab pertanyaan, dan berkolaborasi dengan PIC lomba lain agar jadwal tetap selaras.",
    proc: [
      ["Persiapan lomba", "clip"],
      ["Komunikasi peserta", "phone"],
      ["Koordinasi antar-PIC", "users"],
      ["Pelaksanaan", "flag"],
    ],
    procLabel: "Workflow",
    gal: [
      ["Foto bersama panitia SIFEST", PJIMG + "sifest/01.webp"],
      ["Kegiatan peserta di area kampus", PJIMG + "sifest/02.webp", "p"],
    ],
    galLabel: "Dokumentasi",
    result: "Lomba videografi berjalan sesuai jadwal dengan komunikasi peserta yang tertib lewat satu pintu.",
  },
];
const PJ = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));
const CATK = Object.fromEntries(CATS.map((c) => [c.key, c]));
const CATID = Object.fromEntries(CATS.map((c) => [c.id, c]));

const EXPERIENCE = [
  {
    org: "Dinas Pekerjaan Umum dan Penataan Ruang Provinsi Banten",
    place: "Kota Serang",
    when: "Sep 2026 – Des 2026",
    role: "Internship",
    art: ["office", 0],
    points: [
      "Ketua tim Kerja Praktik: menerapkan Business Intelligence pada data Laporan Kinerja DPUPR Provinsi Banten 2025",
      "Mengolah data Target Murni dan Target Perubahan dengan Python, lalu menyajikannya dalam dashboard Tableau",
      "Menyusun laporan Kerja Praktik bersama tim",
    ],
  },
  {
    org: "Toko Bintang",
    place: "Kota Serang",
    when: "Mei 2023 – Jun 2023",
    role: "Kasir dan Pramuniaga (Paruh Waktu)",
    art: ["shop", 0],
    points: [
      "Mengoperasikan sistem transaksi (Point of Sales) untuk memproses pembayaran pelanggan dengan tingkat akurasi tinggi",
      "Mengelola inventaris produk, termasuk pelabelan harga, pemantauan ketersediaan stok, dan penataan visual area ritel",
      "Memberikan pelayanan pelanggan yang responsif untuk memastikan pengalaman berbelanja yang optimal",
    ],
  },
];
const ORGS = [
  {
    org: "Rumah Konseling Aku Temanmu",
    place: "Kota Serang",
    when: "Feb 2026 – Sekarang",
    role: "Video Editor, Divisi Information and Technology",
    type: "Kontrak",
    art: ["video", 0],
    points: [
      "Memproduksi dan menyunting video konten edukasi, promosi, serta recap kegiatan untuk publikasi digital organisasi",
      "Mengelola dokumentasi visual secara komprehensif pada setiap acara besar",
    ],
    link: "rumah-konseling",
  },
  {
    org: "Himpunan Mahasiswa Sistem Informasi (HMSI) Universitas Pamulang",
    place: "Kota Serang",
    when: "Feb 2025 – Des 2025",
    role: "Anggota, Divisi Pengembangan Minat dan Bakat",
    type: "Kontrak",
    art: ["event", 1],
    points: [
      "Aktif mendukung dan mengeksekusi program kerja divisi untuk pengembangan minat mahasiswa",
      "Ketua Pelaksana Workshop: merancang konsep program, memfasilitasi kebutuhan acara, dan mengoordinasi tim panitia",
      "Sekretaris Acara: menyusun agenda rapat, notulensi, surat resmi (undangan/pengumuman), serta menjadi narahubung",
    ],
    link: "workshop-hmsi",
  },
  {
    org: "Seminar Nasional Sistem Informasi Vol. 4 Universitas Pamulang",
    place: "Kota Serang",
    when: "Nov 2025 – Des 2025",
    role: "Panitia Publikasi, Dekorasi dan Dokumentasi",
    type: "Paruh Waktu",
    art: ["poster", 1],
    points: [
      "Merancang identitas visual acara melalui banner, live report, dan photobooth",
      "Menyediakan konten promosi digital dan memastikan tata ruang/dekorasi mendukung operasional acara",
    ],
    link: "sensasi",
  },
  {
    org: "Festival Teater Banten 2025",
    place: "Kota Serang",
    when: "Agu 2025 – Sep 2025",
    role: "Panitia Crowd Control",
    type: "Paruh Waktu",
    art: ["theater", 0],
    points: [
      "Memimpin pengendalian massa dan mengarahkan audiens untuk menjamin kelancaran tata tertib acara",
    ],
  },
  {
    org: "Sistem Informasi Festival Universitas Pamulang",
    place: "Kota Serang",
    when: "Apr 2025 – Mei 2025",
    role: "PIC Lomba Videografi",
    type: "Paruh Waktu",
    art: ["video", 1],
    points: [
      "Mengoordinasi lomba videografi: komunikasi dengan peserta, menjawab pertanyaan, hingga kolaborasi dengan PIC lomba lain",
    ],
    link: "sifest",
  },
];
const CONTACT = [
  {
    k: "Email",
    v: "fahirafebriana0702@gmail.com",
    href: "mailto:fahirafebriana0702@gmail.com",
    icon: "mail",
  },
  {
    k: "WhatsApp / Telepon",
    v: "+62 895-3104-3531",
    href: "https://wa.me/6289531043531",
    icon: "phone",
    copy: "+6289531043531",
  },
  { k: "Lokasi", v: "Serang, Banten", icon: "pin" },
  {
    k: "LinkedIn",
    v: "linkedin.com/in/fahirafebriana",
    href: "https://linkedin.com/in/fahirafebriana",
    icon: "linkedin",
  },
  { k: "GitHub", v: "github.com/Hiranaaa", href: "https://github.com/Hiranaaa", icon: "github" },
  { k: "Instagram", v: "@h.iranaa", href: "https://instagram.com/h.iranaa", icon: "insta" },
];
