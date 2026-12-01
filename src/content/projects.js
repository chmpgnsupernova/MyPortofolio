// Proyek pendukung di bawah case study PLN.
// Urutan, stack, tahun, dan deskripsi = section Projects di CV final
// (cv_generator.py). Jangan menambah klaim di sini tanpa mengubah CV.
//
// Yang sengaja TIDAK diklaim: desain DB & auth ByBrandy (dikerjakan
// anggota lain), integrasi API Beautiful of Java (dikerjakan anggota
// lain), peran lead. Repo ByBrandy private, jadi tidak ditautkan.

// Thumbnail: WebP 640px di /projects/thumbs (dari PNG asli 0,7–1,7 MB).
// Tidak ada tautan repo/live — memang sudah tidak tersedia.

export const projects = {
  eyebrow: "Projects",

  items: [
    // Proyek berjalan: repo private dan belum ada gambar, jadi tanpa
    // thumbnail dan tanpa tautan. Status dicek 1 Des 2026.
    {
      title: "Design Vault",
      stack: "Next.js · TypeScript · PostgreSQL · Drizzle",
      year: "Oct 2026 – Present · In progress",
      description:
        "Solo project built with Claude Code: a private web app for storing SVGs by project, with SVG sanitization, archive export and import, automated unit, integration, and end-to-end tests, and CI.",
    },
    {
      title: "Contract Tracker",
      stack: "Figma · BPMN",
      year: "Nov 2026 – Present · Design phase",
      description:
        "Solo portfolio project developed with Claude, using fictional data: specification and BPMN process models for a contract management tool, with role-based UI screens in progress in Figma.",
    },
    {
      title: "ByBrandy Website (Admin Panel)",
      thumbnail: {
        src: "/projects/thumbs/ByBrandy.webp",
        alt: "ByBrandy admin dashboard",
        width: 640,
        height: 319,
      },
      stack: "Laravel · MySQL · Bootstrap",
      year: "2024",
      description:
        "Built the admin dashboard for a fashion rental client's website (8-person course project): product CRUD with image upload, order status and payment management with stock adjustment, and user role management.",
    },
    {
      title: "Moodlens",
      thumbnail: {
        src: "/projects/thumbs/Moodlens.webp",
        alt: "Moodlens app cover",
        width: 640,
        height: 360,
      },
      stack: "Kotlin · Jetpack Compose",
      year: "2025",
      description:
        "Built the Mood Journal module UI in Jetpack Compose, including a reusable Card component used across its screens.",
    },
    {
      title: "Beautiful of Java",
      thumbnail: {
        src: "/projects/thumbs/BCJ.webp",
        alt: "Beautiful of Java landing page",
        width: 640,
        height: 304,
      },
      stack: "React.js",
      year: "2024",
      description:
        "Designed the user flow and built the dashboard, interactive map, destination detail, and About pages of a regional tourism platform in a 4-person team; proposed shared components (buttons, cards) for UI consistency.",
    },
  ],
};
