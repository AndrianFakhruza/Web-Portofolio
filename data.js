// ══════════════════════════════════════════════
//  DATA.JS — Edit file ini untuk ubah konten
// ══════════════════════════════════════════════

const PROFILE = {
  name: "Nama Kamu",
  role: "Mahasiswa Teknik Informatika",
  tagline: "Membangun software yang bersih, fungsional, dan estetis.",
  email: "kamu@email.com",
  location: "Medan, Indonesia",
  social: {
    instagram: { url: "https://instagram.com/username", label: "Instagram" },
    linkedin:  { url: "https://linkedin.com/in/username", label: "LinkedIn" },
    github:    { url: "https://github.com/username", label: "GitHub" },
  },
};

const SKILLS = [
  "JavaScript", "Python", "React", "Node.js",
  "Figma", "UI/UX Design", "MySQL", "Git",
];

// category: "programming" | "design"
const PROJECTS = [
  {
    title: "Sistem Inventaris",
    desc: "Manajemen stok barang real-time dengan dashboard laporan bulanan.",
    category: "programming",
    tech: ["React", "Node.js", "MySQL"],
    link: "#",
    year: "2024",
  },
  {
    title: "App Absensi QR",
    desc: "Absensi kampus berbasis QR Code, terintegrasi Firebase.",
    category: "programming",
    tech: ["Flutter", "Firebase"],
    link: "#",
    year: "2024",
  },
  {
    title: "REST API Blog",
    desc: "Backend API platform blog dengan autentikasi JWT.",
    category: "programming",
    tech: ["Express.js", "PostgreSQL"],
    link: "#",
    year: "2023",
  },
  {
    title: "Redesign E-Commerce",
    desc: "Redesign UI/UX aplikasi belanja dengan pendekatan modern dan minimalis.",
    category: "design",
    tech: ["Figma", "Prototyping"],
    link: "#",
    year: "2024",
  },
  {
    title: "Landing Page Startup",
    desc: "Desain landing page startup teknologi lokal dengan visual branding kuat.",
    category: "design",
    tech: ["Figma", "Illustrator"],
    link: "#",
    year: "2023",
  },
  {
    title: "UI Kit Mobile",
    desc: "Komponen UI kit lengkap untuk aplikasi mobile tersedia di Figma Community.",
    category: "design",
    tech: ["Figma", "Auto Layout"],
    link: "#",
    year: "2023",
  },
];