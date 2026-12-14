# Migrasi ke Google Antigravity

Proyek ini dibuat di Figma Make. Kode aplikasinya (`src/`) adalah React + Vite standar dalam **JavaScript murni (`.jsx`)**, tetapi ada **dua file yang bergantung pada lingkungan Figma Make** dan harus disesuaikan agar bisa berjalan mandiri.

## Ringkasan perubahan wajib

| File | Masalah di luar Figma Make | Tindakan |
| --- | --- | --- |
| `vite.config.ts` → `vite.config.js` | Versi Figma Make ditulis dalam TypeScript, mengimpor `./.figma/make/site.json` dan memuat ±10 plugin internal Figma | Hapus `vite.config.ts`, buat `vite.config.js` mandiri di bawah |
| `index.html` | Berisi placeholder `<!-- figma:lang -->`, `<!-- figma:title -->`, dll. yang hanya diisi plugin Figma | Ganti dengan HTML statis di bawah |
| `.figma/`, `.mise.toml` | Skrip dan toolchain khusus Figma Make | Boleh dihapus |
| `pnpm-lock.yaml` | Lockfile pnpm dari Figma Make | Hapus; npm membuat `package-lock.json` sendiri |
| `AGENTS.md`, `CLAUDE.md` | Instruksi untuk agen Figma Make | Boleh dipertahankan; aturan Antigravity ada di `.agent/rules/` |

## Langkah 1 — Ambil kode

Pilih salah satu:

- **Unduh dari Figma Make** (menu ekspor/download kode), lalu ekstrak.
- **Git**: jika proyek sudah di-push ke GitHub, `git clone <url-repo>`.

Buka foldernya di Antigravity: **File → Open Folder**.

## Langkah 2 — Siapkan toolchain

Cukup **Node.js 22 LTS**. npm sudah ikut terinstal bersama Node.

```bash
node -v   # harus v22.x
npm -v    # 10.x
```

Unduh Node dari [nodejs.org](https://nodejs.org) bila belum ada. Opsional: kunci versi untuk tim dengan menambahkan ke `package.json`:

```json
"engines": { "node": ">=22" }
```

## Langkah 3 — Ganti `vite.config.ts` dengan `vite.config.js`

Hapus `vite.config.ts`, lalu buat `vite.config.js`:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  server: { port: 8443 },
  preview: { port: 8443 },
})
```

## Langkah 4 — Ganti `index.html`

```html
<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Raka Pratama — Frontend Developer</title>
    <meta name="description" content="Portofolio frontend developer, UI/UX, desain, dan fotografi." />
    <meta property="og:title" content="Raka Pratama — Frontend Developer" />
    <meta property="og:description" content="Portofolio frontend developer, UI/UX, desain, dan fotografi." />
    <link rel="icon" href="/favicon.png" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

Ganti nama dan deskripsi dengan data asli Anda.

## Langkah 5 — Instal dan jalankan

```bash
rm -rf node_modules pnpm-lock.yaml
npm install
npm run dev
```

`npm install` akan membuat `package-lock.json`. Commit file ini agar versi dependensi seragam.

Buka `http://localhost:8443`. Lalu pastikan build produksi berhasil:

```bash
npm run build && npm run preview
```

## Langkah 6 — Bersihkan (opsional)

```bash
rm -rf .figma .mise.toml
```

Tambahkan ke `.gitignore` bila belum ada: `node_modules`, `dist`, `.DS_Store`.

## Langkah 7 — Aktifkan aturan agen

Folder `.agent/` sudah disertakan. Di Antigravity:

1. Buka panel agen, pastikan **workspace rules** dari `.agent/rules/rules.md` terbaca dengan mode **Always On** (lihat menu Customizations → Rules).
2. Workflow di `.agent/workflows/` muncul sebagai perintah garis miring, misalnya `/verify` atau `/add-project`.

> Catatan: lokasi folder rules/workflows mengikuti konvensi Antigravity saat dokumen ini ditulis. Jika versi Antigravity Anda memakai lokasi berbeda, pindahkan isi file tanpa perlu mengubah teksnya.

## Checklist verifikasi migrasi

- [ ] `npm run dev` berjalan tanpa error di terminal
- [ ] Halaman tampil, toggle terang/gelap bekerja dan tersimpan setelah reload
- [ ] Latar geometri bergerak dan bereaksi ke kursor
- [ ] Grafik kontribusi menampilkan tooltip saat hover
- [ ] Kolase galeri membuka lightbox; Esc menutup
- [ ] Logo tools tampil di kartu proyek
- [ ] `npm run build` sukses, `dist/` terbentuk
