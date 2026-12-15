<div align="center">
  <img src="./public/nafeka-logo.png" alt="Logo Nafeka Design" width="96" />

  <h1>Nafeka Design</h1>

  <p>
    <strong>Studio Desain Grafis, Identitas Merek, UI/UX &amp; Pengembangan Web Modern</strong>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 16.5" />
    <img src="https://img.shields.io/badge/React-19.3-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19.3" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.9" />
    <img src="https://img.shields.io/badge/Framer_Motion-15-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion 15" />
  </p>
</div>

---

## Tentang Proyek

**Nafeka Design** adalah aplikasi web landing page resmi untuk studio kreatif **Nafeka Kreatif Nusantara** yang berfokus pada layanan desain grafis, perancangan identitas merek, antarmuka UI/UX, serta pengembangan website responsif.

Situs ini dibangun dengan arsitektur **Next.js App Router** terbaru, sistem desain berbasis **Tailwind CSS v4**, tipografi **Plus Jakarta Sans** & **DM Sans**, serta animasi GPU-accelerated yang mulus di perangkat desktop maupun mobile.

---

## Fitur Utama

| Bagian | Deskripsi |
| :--- | :--- |
| **Navigasi & Top Bar** | Header mengambang dengan logo transparan Nafeka Design, navigasi anchor halus (`#hero`, `#features`, `#integrations`, `#faqs`), CTA utama, serta drawer mobile responsif. |
| **Hero Interaktif** | Kartu pratinjau desain yang dapat digeser (*drag*), animasi melayang kontinu, pointer kolaboratif, dan formulir email dengan validasi yang langsung terhubung ke modal brief proyek. |
| **Logo Ticker** | Marquee logo klien tanpa patah menggunakan animasi CSS `translate3d` dengan fitur jeda otomatis saat kursor diarahkan. |
| **Scroll-Reveal Pengenalan** | Teks pengenalan yang menyala kata demi kata mengikuti progres gulir halaman. |
| **Layanan & Keunggulan** | Grid fitur kolaborasi tim, pratinjau video interaktif dengan kontras terjaga, pratinjau desain multi-perangkat, dan ringkasan kapabilitas studio. |
| **Integrasi & Alur Kerja** | Dua kolom vertikal bergerak berlawanan arah yang menampilkan ekosistem alat kerja modern (Figma, Notion, Slack, Relume, Framer, GitHub). |
| **FAQ Akordeon** | Daftar pertanyaan umum berbahasa Indonesia yang dapat dibuka-tutup secara aksesibel (`aria-expanded`). |
| **Modal Konsultasi & Legal** | Dialog interaktif **Mulai Proyek** (pemilihan layanan, validasi form, konfirmasi brief) serta modal **Kontak**, **Kebijakan Privasi**, dan **Syarat & Ketentuan** di footer. |

---

## Teknologi yang Digunakan

- **Framework**: [Next.js 16.5](https://nextjs.org/) (App Router, Standalone Output)
- **UI Library**: [React 19.3](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & `@tailwindcss/postcss`
- **Animasi**: [Framer Motion 15](https://motion.dev/) & CSS Keyframes (`translate3d`)
- **Ikon & Utilitas**: `lucide-react`, `class-variance-authority`, `tailwind-merge`
- **Bahasa & Kualitas Kode**: TypeScript 5.9, ESLint 10 (`eslint-config-next` flat config)

---

## Struktur Direktori

```text
.
├── public/
│   ├── nafeka-logo.png          # Logo utama Nafeka Design (PNG transparan)
│   ├── favicon.ico              # Ikon tab browser
│   ├── gif-incredible.mp4       # Video latar kartu komunikasi interaktif
│   └── cursor-you.svg           # Kursor kustom area Hero
├── src/
│   ├── app/
│   │   ├── globals.css          # Konfigurasi Tailwind v4, font token, & keyframes
│   │   ├── layout.tsx           # Root layout, metadata SEO, & Google Fonts
│   │   └── page.tsx             # Entry halaman utama
│   ├── assets/
│   │   └── images/              # Aset gambar & ikon SVG lokal
│   ├── components/
│   │   ├── Avatar.tsx
│   │   ├── Button.tsx
│   │   ├── FeatureCard.tsx
│   │   ├── IntegrationComponents.tsx
│   │   ├── LandingShell.tsx     # Pengelola state modal di seluruh halaman
│   │   ├── LegalModal.tsx       # Modal Kontak, Privasi, & Syarat Ketentuan
│   │   ├── Pointer.tsx
│   │   ├── ProjectModal.tsx     # Modal konsultasi & brief proyek
│   │   └── Tag.tsx
│   └── sections/
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── LogoTicker.tsx
│       ├── Introduction.tsx
│       ├── Features.tsx
│       ├── Integrations.tsx
│       ├── Faqs.tsx
│       ├── CallToAction.tsx
│       └── Footer.tsx
├── eslint.config.mjs            # Konfigurasi ESLint flat config
├── next.config.ts               # Konfigurasi Next.js (output: standalone)
├── postcss.config.mjs           # Konfigurasi PostCSS Tailwind v4
└── tsconfig.json                # Konfigurasi TypeScript
```

---

## Memulai Secara Lokal

### Prasyarat

- **Node.js** versi `20.x` atau `22.x` (disarankan LTS terbaru)
- **npm** (paket manajer bawaan Node.js)

### Instalasi & Menjalankan

1. **Instal seluruh dependensi:**

   ```bash
   npm install
   ```

2. **Jalankan server pengembangan:**

   ```bash
   npm run dev
   ```

   Aplikasi akan aktif di [http://localhost:3000](http://localhost:3000).

3. **Perintah Tambahan:**

   ```bash
   # Build produksi (menghasilkan bundle standalone di .next/standalone)
   npm run build

   # Jalankan server produksi
   npm run start

   # Pemeriksaan linting (ESLint)
   npm run lint

   # Pemeriksaan tipe TypeScript
   npx tsc --noEmit
   ```

---

## Kontak

**Nafeka Design — Nafeka Kreatif Nusantara**  
Email: [halo@nafekadesign.com](mailto:halo@nafekadesign.com)

---

<p align="center">
  &copy; 2026 Nafeka Design. Seluruh hak cipta dilindungi.
</p>
