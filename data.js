// ═══════════════════════════════════════
//  DATA.JS — Edit di sini untuk ubah isi
// ═══════════════════════════════════════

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
const PROJECTS = [
  {
    title: "Sistem Inventaris",
    desc: "Aplikasi manajemen stok barang real-time dengan dashboard laporan bulanan.",
    category: "programming", tech: ["React","Node.js","MySQL"], link: "#", year: "2024",
  },
  {
    title: "App Absensi QR",
    desc: "Absensi kampus berbasis QR Code, terintegrasi dengan Firebase.",
    category: "programming", tech: ["Flutter","Firebase"], link: "#", year: "2024",
  },
  {
    title: "REST API Blog",
    desc: "Backend API untuk platform blog dengan autentikasi JWT yang aman.",
    category: "programming", tech: ["Express.js","PostgreSQL"], link: "#", year: "2023",
  },
  {
    title: "Redesign E-Commerce",
    desc: "Redesign UI/UX aplikasi belanja dengan pendekatan modern dan bersih.",
    category: "design", tech: ["Figma","Prototyping"], link: "#", year: "2024",
  },
  {
    title: "Landing Page Startup",
    desc: "Desain landing page startup teknologi lokal dengan visual branding kuat.",
    category: "design", tech: ["Figma","Illustrator"], link: "#", year: "2023",
  },
  {
    title: "UI Kit Mobile",
    desc: "Komponen UI kit lengkap untuk aplikasi mobile di Figma Community.",
    category: "design", tech: ["Figma","Auto Layout"], link: "#", year: "2023",
  },
];