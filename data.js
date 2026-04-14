// ═══════════════════════════════════════════════════════════════
//  DATA.JS — Data awal. Setelah admin panel dipakai, data
//  disimpan di localStorage dan file ini hanya jadi seed awal.
// ═══════════════════════════════════════════════════════════════

const PROFILE = {
  name: "Andrian Fakhruza",
  role: "Junior Web Developer",
  about: "Halo! Saya Andrian, mahasiswa Teknik Informatika yang passionate di dunia web development. Saya suka membangun aplikasi yang tidak hanya fungsional tapi juga nyaman dipakai. Selalu semangat belajar teknologi baru dan mengerjakan proyek-proyek seru.",
  email: "fakhruzaandrian561@gmail.com",
  location: "Aceh, Indonesia",
  social: {
    linkedin: { url: "https://www.linkedin.com/in/andrian-fakhruza", label: "LinkedIn" },
    github:   { url: "https://github.com/AndrianFakhruza", label: "GitHub" },
    instagram:{ url: "#", label: "Instagram" },
  },
};

const SKILLS = [
  "JavaScript","React","Node.js","Python",
  "HTML & CSS","MySQL","Git","Figma",
];

// category: "programming" | "design"
// id: unik, dipakai untuk URL detail halaman (?id=xxx)
// content: isi blog dalam HTML sederhana (bisa diedit di admin)
// images: array base64 atau URL gambar
const PROJECTS_SEED = [
  {
    id: "sistem-inventaris",
    title: "Sistem Inventaris",
    desc: "Aplikasi manajemen stok barang real-time dengan dashboard laporan bulanan.",
    category: "programming", tech: ["React","Node.js","MySQL"], link: "#", year: "2024",
    content: "<p>Proyek ini adalah sistem manajemen inventaris berbasis web yang saya bangun untuk membantu pengelolaan stok barang secara real-time.</p><h3>Latar Belakang</h3><p>Banyak usaha kecil masih menggunakan pencatatan manual yang rentan error. Sistem ini hadir sebagai solusi digital yang mudah dipakai.</p><h3>Fitur Utama</h3><ul><li>Dashboard laporan stok real-time</li><li>Notifikasi stok hampir habis</li><li>Export laporan ke PDF/Excel</li><li>Multi-user dengan role management</li></ul><h3>Tantangan</h3><p>Tantangan terbesar adalah sinkronisasi data real-time antara beberapa user secara bersamaan. Saya menggunakan WebSocket untuk mengatasi hal ini.</p>",
    images: [],
  },
  {
    id: "app-absensi-qr",
    title: "App Absensi QR",
    desc: "Absensi kampus berbasis QR Code, terintegrasi dengan Firebase.",
    category: "programming", tech: ["Flutter","Firebase"], link: "#", year: "2024",
    content: "<p>Aplikasi mobile untuk absensi mahasiswa menggunakan QR Code dinamis yang berubah setiap menit untuk mencegah kecurangan.</p><h3>Teknologi</h3><p>Dibangun dengan Flutter agar bisa berjalan di Android dan iOS sekaligus, dengan backend Firebase Realtime Database.</p><h3>Cara Kerja</h3><ul><li>Dosen generate QR Code unik tiap sesi</li><li>Mahasiswa scan QR lewat app</li><li>Data absensi langsung tersimpan ke Firebase</li><li>Rekap otomatis tersedia di dashboard dosen</li></ul>",
    images: [],
  },
  {
    id: "rest-api-blog",
    title: "REST API Blog",
    desc: "Backend API untuk platform blog dengan autentikasi JWT yang aman.",
    category: "programming", tech: ["Express.js","PostgreSQL"], link: "#", year: "2023",
    content: "<p>REST API lengkap untuk platform blog dengan fitur autentikasi, manajemen artikel, komentar, dan kategori.</p><h3>Endpoint Utama</h3><ul><li>Auth: register, login, refresh token</li><li>Posts: CRUD dengan pagination</li><li>Comments: nested comments support</li><li>Tags & Categories</li></ul><h3>Keamanan</h3><p>Menggunakan JWT dengan refresh token rotation, rate limiting, dan input validation dengan Joi.</p>",
    images: [],
  },
  {
    id: "redesign-ecommerce",
    title: "Redesign E-Commerce",
    desc: "Redesign UI/UX aplikasi belanja dengan pendekatan modern dan bersih.",
    category: "design", tech: ["Figma","Prototyping"], link: "#", year: "2024",
    content: "<p>Proyek redesign aplikasi e-commerce lokal dengan fokus pada peningkatan user experience dan konversi pembelian.</p><h3>Proses Desain</h3><ul><li>User research & competitive analysis</li><li>Wireframing low-fidelity</li><li>Prototype interaktif di Figma</li><li>Usability testing dengan 5 responden</li></ul><h3>Hasil</h3><p>Redesain berhasil menyederhanakan alur checkout dari 5 langkah menjadi 3 langkah, dan meningkatkan kejelasan navigasi kategori produk.</p>",
    images: [],
  },
  {
    id: "landing-page-startup",
    title: "Landing Page Startup",
    desc: "Desain landing page startup teknologi lokal dengan visual branding kuat.",
    category: "design", tech: ["Figma","Illustrator"], link: "#", year: "2023",
    content: "<p>Desain landing page untuk startup teknologi di Aceh yang fokus pada agritech. Visual branding disesuaikan dengan identitas lokal namun tetap modern.</p><h3>Konsep Visual</h3><p>Menggunakan palet warna hijau yang terinspirasi dari alam Aceh, dipadukan dengan tipografi modern yang bersih.</p><h3>Deliverable</h3><ul><li>Landing page design (desktop & mobile)</li><li>Brand guideline dasar</li><li>Aset ilustrasi custom</li></ul>",
    images: [],
  },
  {
    id: "ui-kit-mobile",
    title: "UI Kit Mobile",
    desc: "Komponen UI kit lengkap untuk aplikasi mobile di Figma Community.",
    category: "design", tech: ["Figma","Auto Layout"], link: "#", year: "2023",
    content: "<p>UI Kit komprehensif untuk desain aplikasi mobile yang menggunakan Figma Auto Layout secara maksimal.</p><h3>Komponen Tersedia</h3><ul><li>50+ komponen siap pakai</li><li>Light & dark mode</li><li>Responsive variants</li><li>Interactive prototype support</li></ul><h3>Publikasi</h3><p>Dipublikasikan di Figma Community dan mendapat lebih dari 200 duplikat dari desainer lain.</p>",
    images: [],
  },
];