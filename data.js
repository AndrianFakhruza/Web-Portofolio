// ============================================================
//  DATA.JS — Edit file ini untuk mengubah konten portfolio
// ============================================================

const PROFILE = {
  name: "Nama Kamu",
  tagline: "Software Developer & UI Designer",
  about: "Mahasiswa Teknik Informatika yang passionate di bidang pengembangan software dan desain antarmuka. Suka membangun solusi digital yang bersih, fungsional, dan estetis.",
  email: "email@example.com",
  location: "Medan, Indonesia",
  // Ganti link di bawah dengan link asli kamu
  social: {
    instagram: "https://instagram.com/username",
    linkedin: "https://linkedin.com/in/username",
    github: "https://github.com/username",
  },
};

// ============================================================
//  SKILLS — Tambah / hapus sesuai keahlianmu
// ============================================================
const SKILLS = [
  "JavaScript", "Python", "React", "Node.js",
  "Figma", "UI/UX Design", "MySQL", "Git",
];

// ============================================================
//  PROJECTS — Isi array ini dengan proyek-proyekmu
//  category: "programming" | "design"
// ============================================================
const PROJECTS = [
  {
    title: "Sistem Manajemen Inventaris",
    description: "Aplikasi web untuk manajemen stok barang dengan fitur laporan real-time menggunakan React & Node.js.",
    category: "programming",
    tech: ["React", "Node.js", "MySQL"],
    link: "#",
  },
  {
    title: "App Absensi QR Code",
    description: "Aplikasi absensi berbasis QR Code untuk lingkungan kampus, terintegrasi dengan database Firebase.",
    category: "programming",
    tech: ["Flutter", "Firebase"],
    link: "#",
  },
  {
    title: "Redesign App E-Commerce",
    description: "Proyek redesign UI/UX sebuah aplikasi belanja online dengan pendekatan modern dan minimalis.",
    category: "design",
    tech: ["Figma", "Prototyping"],
    link: "#",
  },
  {
    title: "Landing Page Startup",
    description: "Desain landing page untuk startup teknologi lokal dengan visual branding yang kuat.",
    category: "design",
    tech: ["Figma", "Illustrator"],
    link: "#",
  },
  {
    title: "REST API Blog Platform",
    description: "Backend API untuk platform blog menggunakan Express.js dengan autentikasi JWT.",
    category: "programming",
    tech: ["Express.js", "JWT", "PostgreSQL"],
    link: "#",
  },
  {
    title: "Design System UI Kit",
    description: "Komponen UI kit lengkap untuk kebutuhan desain aplikasi mobile, tersedia di Figma Community.",
    category: "design",
    tech: ["Figma", "Auto Layout"],
    link: "#",
  },
];