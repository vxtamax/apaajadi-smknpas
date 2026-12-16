/**
 * ============================================================
 * KONFIGURASI LINK & DATA SMKN PASIRIAN
 * ============================================================
 * Bisa di-update langsung di sini, ATAU otomatis dari Google Sheets!
 * Lihat panduan lengkap di README.md untuk menyambungkan Google Sheets.
 */

const SCHOOL_CONFIG = {
  googleSheetCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQqg2jFXa91Oq78UZ4nNhN7eGwn9_-q9fmO_uzvS8Hkwxj7jC7ujEj1UgRD_2f-S7kRWuWvZ3e5C3Rw/pub?output=csv",

  name: "SMKN Pasirian",
  handle: "@smknpasofficial",
  tagline: "Sekolah Menengah Kejuruan Negeri Pasirian • Lumajang",
  badge: "Official Microsite & Link Hub",
  logoUrl: "./assets/logo-smknpas.png",
  address: "Jl. Raya Condro No.568, Kebonan, Condro, Kec. Pasirian, Kab. Lumajang",

  // Hero Video & Headline
  hero: {
    headlineStart: "Lulus SMK Langsung",
    headlineKinetic: ["Siap Kerja", "Siap Berkarya", "Siap Wirausaha"],
    subtitle: "10 Program Keahlian unggulan berbasis praktik industri nyata di Lumajang. Temukan jurusan paling cocok dengan minatmu sekarang!",
    ctaText: "Cek Jurusan Cocok",
    ctaHref: "#kuis-jurusan",
    // Ganti dengan video praktik siswa SMKN Pasirian nanti (format .mp4 ringan)
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-students-working-on-a-laptop-in-a-library-4519-large.mp4",
    videoPoster: "./assets/logo-smknpas.png",
  },

  // 1. Banner Pengumuman / Highlight
  announcement: {
    active: true,
    tag: "SPMB & Info",
    text: "Pendaftaran & informasi resmi SMKN Pasirian serta dokumentasi event terbaru tersedia di sini.",
    ctaText: "Lihat Web",
    ctaUrl: "https://www.smkpasirian-lmj.sch.id/",
  },

  // 2. Link Utama
  mainLinks: [
    {
      id: "website",
      title: "Website Resmi Sekolah",
      subtitle: "smkpasirian-lmj.sch.id • Info SPMB, jurusan & berita",
      url: "https://www.smkpasirian-lmj.sch.id/",
      icon: "globe",
      accent: "blue",
      featured: true,
    },
    {
      id: "youtube",
      title: "YouTube Channel",
      subtitle: "@SMKNPasirianOfficial • Video profil & dokumentasi",
      url: "https://www.youtube.com/@SMKNPasirianOfficial",
      icon: "youtube",
      accent: "red",
      featured: false,
    },
    {
      id: "instagram",
      title: "Instagram Resmi",
      subtitle: "@smknpasofficial • Update harian & info kegiatan",
      url: "https://www.instagram.com/smknpasofficial/",
      icon: "instagram",
      accent: "pink",
      featured: false,
    },
    {
      id: "maps",
      title: "Lokasi Maps",
      subtitle: "Jl. Raya Condro No.568, Kebonan, Condro, Pasirian",
      url: "https://maps.google.com/?q=SMKN+Pasirian+Jl.+Raya+Condro+No.568+Kebonan+Condro+Lumajang",
      icon: "map-pin",
      accent: "emerald",
      featured: false,
    },
  ],

  // 2b. Portal Internal (Khusus Guru & Pengawas — terpisah dari tautan publik)
  internalLinks: [
    {
      id: "supervisi",
      title: "Supervisi Akademik",
      subtitle: "Drive pengumpulan instrumen tim penilai & dokumen foto/video",
      url: "https://drive.google.com/",
      icon: "clipboard",
      accent: "indigo",
      badge: "Guru & Pengawas",
    },
  ],

  // 3. Dokumentasi Event Sedang Berlangsung (1 Link Google Drive Spotlight)
  activeEvent: {
    active: true,
    badge: "Event Berlangsung",
    title: "Dokumentasi Event Terbaru SMKN Pasirian",
    date: "Update Terbaru",
    fileCount: "Foto & Video HD",
    description: "Klik untuk membuka folder Google Drive dokumentasi kegiatan terbaru sekolah.",
    url: "https://drive.google.com/",
  },

  // 4. Angka Prestasi (Bento Stats)
  stats: [
    { value: "90%", label: "Lulusan Terserap Kerja & Kuliah", accent: "blue" },
    { value: "50+", label: "Mitra Industri & Tempat PKL", accent: "emerald" },
    { value: "10", label: "Program Keahlian Unggulan", accent: "amber" },
  ],

  // 5. 10 Program Keahlian Resmi SMKN Pasirian (Referensi web.smkpasirian-lmj.sch.id)
  majors: [
    {
      code: "RPL",
      name: "Rekayasa Perangkat Lunak",
      prospect: "Web/App Developer, UI/UX Designer, Software Engineer",
      icon: "code",
      rumpun: "Teknologi",
      cluster: "tech",
    },
    {
      code: "TKJ",
      name: "Teknik Komputer & Jaringan",
      prospect: "Network Engineer, IT Support, Cyber & Cloud Admin",
      icon: "cpu",
      rumpun: "Teknologi",
      cluster: "tech",
    },
    {
      code: "DKV",
      name: "Desain Komunikasi Visual",
      prospect: "Graphic Designer, Motion Artist, Creative Brand Specialist",
      icon: "palette",
      rumpun: "Kreatif",
      cluster: "creative",
    },
    {
      code: "PSPT",
      name: "Produksi & Siaran Program TV",
      prospect: "Videographer, Video Editor, Sutradara & Broadcaster",
      icon: "video",
      rumpun: "Kreatif",
      cluster: "creative",
    },
    {
      code: "KKKR",
      name: "Kriya Kreatif Kayu & Rotan",
      prospect: "Artisan Kriya Ekspor, Desainer Produk Kreatif, Entrepreneur",
      icon: "sparkles",
      rumpun: "Kreatif",
      cluster: "creative",
    },
    {
      code: "TKR",
      name: "Teknik Kendaraan Ringan",
      prospect: "Mekanik Profesional, Teknisi Bengkel Resmi, Wirausaha Otomotif",
      icon: "wrench",
      rumpun: "Teknik",
      cluster: "engineering",
    },
    {
      code: "DPIB",
      name: "Desain Pemodelan & Info Bangunan",
      prospect: "Drafter CAD/BIM, Arsitek Junior, Estimator Konstruksi",
      icon: "building",
      rumpun: "Teknik",
      cluster: "engineering",
    },
    {
      code: "DTF",
      name: "Desain & Teknik Furnitur",
      prospect: "Desainer Interior & Mebel, Quality Control Pabrik Furnitur",
      icon: "layers",
      rumpun: "Teknik",
      cluster: "engineering",
    },
    {
      code: "BD",
      name: "Bisnis Digital",
      prospect: "Digital Marketer, Social Media Specialist, E-Commerce Manager",
      icon: "trending",
      rumpun: "Bisnis",
      cluster: "business",
    },
    {
      code: "AKL",
      name: "Akuntansi & Keuangan Lembaga",
      prospect: "Staf Akuntansi, Teller/Admin Bank, Konsultan Pajak Junior",
      icon: "calculator",
      rumpun: "Bisnis",
      cluster: "business",
    },
  ],

  // 6. Galeri Mini Karya Siswa
  studentWorks: [
    {
      tag: "RPL • Aplikasi",
      title: "Sistem Absensi & Link Hub Digital Sekolah",
      desc: "Aplikasi web modern responsif yang dipakai langsung untuk informasi & kegiatan sekolah.",
      accent: "blue",
    },
    {
      tag: "DKV & PSPT • Visual",
      title: "Film Pendek & Profil Sinematik Sekolah",
      desc: "Produksi video dokumenter, liputan event, serta desain grafis profesional karya siswa.",
      accent: "pink",
    },
    {
      tag: "TKR & Kriya • Praktik",
      title: "Tune-Up Mesin Injeksi & Furnitur Modern",
      desc: "Praktik servis kendaraan standar bengkel resmi serta produk furnitur & kriya siap jual.",
      accent: "emerald",
    },
  ],

  // 7. Kuis Interaktif: Tes Minat Jurusan (4 Pertanyaan — 100% sinkron dengan 4 Rumpun & 10 Jurusan)
  quizQuestions: [
    {
      question: "Kalau lagi waktu luang, aktivitas mana yang paling bikin kamu lupa waktu?",
      options: [
        { label: "Ngulik komputer, bikin website/aplikasi, atau setting jaringan internet", cluster: "tech" },
        { label: "Edit video, motret, bikin desain visual, atau kerajinan kreatif kayu & rotan", cluster: "creative" },
        { label: "Ngoprek mesin kendaraan, gambar denah bangunan 3D, atau merancang furnitur", cluster: "engineering" },
        { label: "Jualan online, bikin strategi promosi digital, atau mengatur hitungan keuangan", cluster: "business" },
      ],
    },
    {
      question: "Alat kerja mana yang paling pengen kamu kuasai sampai jago?",
      options: [
        { label: "Laptop coding, server, router, dan perangkat jaringan modern", cluster: "tech" },
        { label: "Kamera sinema, studio siaran TV, software desain grafis, dan alat kriya seni", cluster: "creative" },
        { label: "Scanner injeksi mobil, perkakas bengkel, AutoCAD/SketchUp, atau mesin furnitur", cluster: "engineering" },
        { label: "Dashboard iklan digital, marketplace e-commerce, dan software akuntansi", cluster: "business" },
      ],
    },
    {
      question: "Lingkungan kerja impianmu setelah lulus nanti seperti apa?",
      options: [
        { label: "Startup teknologi, perusahaan IT, atau kerja remote jadi developer & network admin", cluster: "tech" },
        { label: "Agency kreatif, stasiun TV/PH, konten kreator, atau studio produk kriya ekspor", cluster: "creative" },
        { label: "Bengkel resmi otomotif, proyek arsitektur/konstruksi, atau industri furnitur modern", cluster: "engineering" },
        { label: "Perbankan, kantor keuangan/akuntansi, atau mengelola bisnis digital sendiri", cluster: "business" },
      ],
    },
    {
      question: "Kalau ada proyek tim di sekolah, peran apa yang biasanya kamu ambil?",
      options: [
        { label: "Yang bikin sistem aplikasi, urus teknis IT, dan memecahkan bug/masalah jaringan", cluster: "tech" },
        { label: "Yang pegang kamera, bikin desain visual, atau membuat karya seni yang estetik", cluster: "creative" },
        { label: "Yang merakit mesin, menggambar teknis presisi, dan eksekusi konstruksi/furnitur", cluster: "engineering" },
        { label: "Yang atur anggaran keuangan, pembukuan, serta strategi pemasaran & penjualan", cluster: "business" },
      ],
    },
  ],

  quizResults: {
    tech: {
      title: "Rumpun Teknologi & IT",
      majors: ["Rekayasa Perangkat Lunak (RPL)", "Teknik Komputer & Jaringan (TKJ)"],
      desc: "Kamu punya logika kuat dan suka membangun solusi digital. Jurusan RPL atau TKJ di SMKN Pasirian bakal mengasah skill coding, jaringan, dan IT-mu sampai siap kerja!",
    },
    creative: {
      title: "Rumpun Kreatif & Media",
      majors: ["Desain Komunikasi Visual (DKV)", "Produksi & Siaran Program TV (PSPT)", "Kriya Kreatif Kayu & Rotan (KKKR)"],
      desc: "Imajinasi visual, storytelling, dan jiwa senimu menonjol! Di DKV, PSPT, atau Kriya Kreatif Kayu & Rotan SMKN Pasirian, kamu bakal praktik langsung di studio desain, siaran TV, dan workshop kriya.",
    },
    engineering: {
      title: "Rumpun Teknik & Rekayasa",
      majors: ["Teknik Kendaraan Ringan (TKR)", "Desain Pemodelan & Info Bangunan (DPIB)", "Desain & Teknik Furnitur (DTF)"],
      desc: "Kamu suka hal nyata, presisi, dan praktik langsung di bengkel atau proyek. TKR, DPIB, dan Teknik Furnitur siap membekalimu keahlian teknik standar industri.",
    },
    business: {
      title: "Rumpun Bisnis & Manajemen",
      majors: ["Bisnis Digital (BD)", "Akuntansi & Keuangan Lembaga (AKL)"],
      desc: "Kamu jeli melihat peluang usaha, rapi mengelola keuangan, dan paham dunia pemasaran modern. Cocok banget masuk Bisnis Digital atau Akuntansi & Keuangan Lembaga!",
    },
  },

  // 8. Mitra Industri (Logo Marquee)
  partners: [
    "Astra Daihatsu",
    "Toyota Auto2000",
    "Telkom Indonesia",
    "Bank Jatim",
    "JTV Broadcasting",
    "Honda MPM Motor",
    "PT Indomarco Prismatama",
    "Workshop Furnitur Ekspor",
    "Studio Kreatif Nusantara",
    "Mitra Konstruksi Lumajang",
  ],

  // 9. Cerita Alumni
  alumni: [
    {
      name: "Raka Pratama",
      initial: "RP",
      major: "Alumni RPL • Lulus 2024",
      role: "Frontend Developer di Startup Surabaya",
      quote: "Praktik proyek web sejak kelas XI bikin saya langsung percaya diri ikut tes kerja dan diterima sebelum wisuda.",
      accent: "blue",
    },
    {
      name: "Nadia Putri",
      initial: "NP",
      major: "Alumni DKV • Lulus 2023",
      role: "Graphic & Brand Designer",
      quote: "Portofolio desain dan pengalaman PKL dari SMKN Pasirian jadi modal utama saya berkarier di agensi kreatif.",
      accent: "pink",
    },
    {
      name: "Dimas Saputra",
      initial: "DS",
      major: "Alumni TKR • Lulus 2024",
      role: "Teknisi Bengkel Resmi Otomotif",
      quote: "Fasilitas bengkel praktik di sekolah lengkap, jadi pas masuk dunia kerja sudah terbiasa dengan standar industri.",
      accent: "emerald",
    },
  ],

  // 10. Pertanyaan Umum (FAQ Instan 24/7 & Pop-up Tanya Minpas)
  faqs: [
    {
      q: "Bagaimana cara daftar SPMB / PPDB di SMKN Pasirian?",
      a: "Pendaftaran mengikuti jadwal resmi SPMB SMA/SMK Negeri Jawa Timur secara online. Pantau info terbaru, jadwal, dan panduan lengkapnya melalui Website Resmi SMKN Pasirian (smkpasirian-lmj.sch.id) atau Instagram @smknpasofficial.",
    },
    {
      q: "Apakah sekolah di SMKN Pasirian gratis (SMK Negeri)?",
      a: "SMKN Pasirian adalah Sekolah Menengah Kejuruan Negeri di bawah naungan Dinas Pendidikan Provinsi Jawa Timur. Informasi resmi terkait ketentuan pendidikan dapat dilihat langsung di website sekolah atau ditanyakan ke admin saat jam layanan.",
    },
    {
      q: "Ada berapa jurusan di SMKN Pasirian?",
      a: "Tersedia 10 Program Keahlian unggulan: RPL, TKJ, DKV, PSPT (Broadcasting TV), KKKR (Kriya Kayu & Rotan), TKR (Otomotif), DPIB (Bangunan), DTF (Furnitur), Bisnis Digital, dan Akuntansi (AKL). Kamu bisa coba Kuis Tes Minat di halaman ini!",
    },
    {
      q: "Di mana lokasi sekolah & jam layanannya?",
      a: "SMKN Pasirian beralamat di Jl. Raya Condro No.568, Kebonan, Condro, Kec. Pasirian, Kab. Lumajang. Jam layanan sekolah: Senin – Jumat pukul 07.00 – 15.00 WIB.",
    },
    {
      q: "Bagaimana cara mengakses foto/video dokumentasi event sekolah?",
      a: "Semua dokumentasi foto & video HD event terbaru tersedia di kartu 'Dokumentasi Event Terbaru (Google Drive)' pada halaman ini dan selalu di-update otomatis.",
    },
  ],

  // 11. Kontak Cepat & Jam Layanan Sekolah (WIB)
  serviceInfo: {
    days: "Senin – Jumat",
    hours: "07.00 – 15.00 WIB",
    openHour: 7,
    closeHour: 15,
    whatsappNumber: "6281234567890", // Ganti dengan nomor WA Humas/Admin SPMB (format 62...)
    whatsappText: "Halo Admin SPMB SMKN Pasirian, saya ingin bertanya informasi mengenai pendaftaran & jurusan.",
    email: "info@smkpasirian-lmj.sch.id",
  },

  // 11. Link Sosial Media di Footer
  socials: [
    { name: "Instagram", url: "https://www.instagram.com/smknpasofficial/", icon: "instagram" },
    { name: "YouTube", url: "https://www.youtube.com/@SMKNPasirianOfficial", icon: "youtube" },
    { name: "Website", url: "https://www.smkpasirian-lmj.sch.id/", icon: "globe" },
    { name: "Email", url: "mailto:info@smkpasirian-lmj.sch.id", icon: "mail" },
  ],
};
