# Dokumentasi Portofolio

Portofolio pribadi satu halaman (React 19 + Vite 8 + Tailwind CSS v4) dengan mode terang/gelap, grafik kontribusi ala GitHub, kolase desain & fotografi, dan latar geometri dinamis.

Dokumentasi ini ditulis agar proyek bisa dilanjutkan di **Google Antigravity** (atau editor lain) oleh manusia maupun agen AI tanpa kehilangan konsistensi desain.

## Peta dokumen

| Dokumen | Isi | Baca saat |
| --- | --- | --- |
| [migration-guide.md](./migration-guide.md) | Langkah memindahkan proyek dari Figma Make ke Antigravity | Pertama kali membuka proyek di Antigravity |
| [workflow.md](./WORKFLOW.md) | Setup, perintah harian, alur kerja dengan agen, Git, deploy | Setiap mulai bekerja |
| [design.md](./DESIGN.md) | Design system: warna, tipografi, spasi, komponen, motion, aksesibilitas | Sebelum mengubah tampilan |
| [guidelines.md](./GUIDELINES.md) | Konvensi kode, struktur folder, cara mengganti konten | Sebelum menulis kode |
| [diagram.md](./DIAGRAM.md) | Diagram arsitektur, alur data, state, dan alur pengguna (Mermaid) | Saat perlu memahami cara kerja |
| [content.md](./CONTENT.md) | Checklist mengganti semua data contoh dengan data asli | Sebelum dipublikasikan |

File pendukung untuk agen Antigravity:

| Lokasi | Fungsi |
| --- | --- |
| `.agent/rules/rules.md` | Aturan wajib agen (selalu aktif), ringkasan dari DESIGN.md dan GUIDELINES.md |
| `.agent/workflows/*.md` | Prosedur siap pakai, dipanggil dengan `/nama-workflow` di panel agen |

## Ringkasan teknologi

| Lapisan | Pilihan |
| --- | --- |
| Framework | React 19 (tanpa router, satu halaman) |
| Bahasa | JavaScript (ES2022 + JSX), tanpa TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` (tanpa `tailwind.config`) |
| Ikon | SVG inline (`src/components/Icons.jsx`), logo merek dari `simple-icons` |
| Font | Inter Tight (teks), JetBrains Mono (label/angka) via Google Fonts |
| Formatter | oxfmt (`npm run format`) |
| Runtime & package manager | Node.js 22 LTS + npm (bawaan Node) |

## Mulai cepat

```bash
npm install
npm run dev        # http://localhost:8443
```

Jika ini pertama kali di luar Figma Make, ikuti [MIGRATION-ANTIGRAVITY.md](./MIGRATION-ANTIGRAVITY.md) dulu.
