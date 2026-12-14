# Workflow

## 1. Perintah harian

| Perintah | Fungsi |
| --- | --- |
| `npm install` | Instal dependensi |
| `npm run dev` | Server pengembangan dengan hot reload (port 8443) |
| `npm run build` | Build produksi ke `dist/` |
| `npm run preview` | Menyajikan hasil build secara lokal |
| `npm run format` | Format kode dengan oxfmt |

Tidak ada test runner. Verifikasi = build + cek visual (lihat bagian 4). Build Vite akan gagal bila ada error sintaks JSX atau impor yang salah.

## 2. Alur kerja fitur

```mermaid
flowchart LR
  A[Tentukan perubahan] --> B[Baca DESIGN.md & GUIDELINES.md]
  B --> C[Buat branch]
  C --> D[Ubah kode / konten]
  D --> E[npm run format]
  E --> F[npm run build]
  F --> G{Cek visual\nterang & gelap\ndesktop & HP}
  G -- ada masalah --> D
  G -- oke --> H[Commit & PR]
  H --> I[Deploy]
```

Langkah singkat:

1. `git checkout -b feat/nama-fitur`
2. Ubah kode. Ikuti token dan pola di [DESIGN.md](./DESIGN.md).
3. `npm run format && npm run build`
4. Cek di browser (bagian 4).
5. Commit dengan pesan konvensional (bagian 5).

## 3. Bekerja dengan agen Antigravity

### Mode yang disarankan

| Jenis tugas | Mode agen | Alasan |
| --- | --- | --- |
| Ganti teks/data, tambah proyek | Fast | Perubahan kecil dan terlokalisasi |
| Section baru, refactor komponen | Planning | Agen menyusun rencana yang bisa Anda tinjau dulu |
| Perubahan visual besar | Planning + review artefak | Minta screenshot/rekaman browser dari agen |

### Pola prompt yang efektif

Sebut file, data, dan batasan secara eksplisit:

```text
Tambahkan proyek baru ke array PROJECTS di src/App.jsx:
- title: "Nama Proyek", category: "Web App", year: "2025"
- tags: ["React", "Laravel"] (pastikan keduanya ada di ToolLogos)
Ikuti docs/DESIGN.md. Jangan ubah layout kartu.
Jalankan /verify setelah selesai.
```

### Workflow siap pakai (`.agent/workflows/`)

| Perintah | Fungsi |
| --- | --- |
| `/verify` | Format, typecheck, build, dan checklist visual |
| `/add-project` | Menambah kartu proyek beserta logo tools |
| `/add-gallery-item` | Menambah karya desain/foto ke kolase |
| `/add-tool-logo` | Mendaftarkan logo merek baru dari `simple-icons` |

### Saat meninjau hasil agen

- Pastikan tidak ada `transition-all`, warna hex baru di luar token, atau library UI baru.
- Pastikan mode gelap juga diberi kelas `dark:` pada elemen baru.
- Pastikan elemen interaktif memakai `<button>` atau `<a href>`, bukan `<div onClick>`.

## 4. Checklist verifikasi visual

Cek di dua lebar (± 1280px dan ± 390px) dan di dua tema:

- [ ] Header: tombol tema berganti ikon dengan animasi, pilihan tersimpan setelah reload
- [ ] Hero: foto 3:4 tidak terdistorsi, teks tidak tertimpa latar geometri
- [ ] Grafik kontribusi: bisa digulir horizontal di HP, tooltip muncul
- [ ] Proyek: 2 kolom di ≥ 640px, filter bekerja, logo tools terlihat di mode gelap
- [ ] Kolase: tidak ada sel kosong di desktop, filter memudarkan karya lain
- [ ] Lightbox: panah kiri/kanan berpindah, Esc menutup, fokus kembali ke karya
- [ ] Navigasi keyboard: Tab menjangkau semua kontrol, cincin fokus terlihat
- [ ] `prefers-reduced-motion`: latar geometri diam

## 5. Konvensi Git

Branch: `feat/…`, `fix/…`, `content/…`, `docs/…`, `chore/…`

Pesan commit (Conventional Commits):

```text
feat(gallery): add photo lightbox keyboard navigation
fix(theme): persist dark mode on first load
content(projects): replace sample projects with real work
docs: update design tokens
```

## 6. Deploy

Hasil `npm run build` adalah situs statis di `dist/`. Pilih salah satu:

| Platform | Build command | Output dir |
| --- | --- | --- |
| Vercel | `npm run build` | `dist` |
| Netlify | `npm run build` | `dist` |
| Cloudflare Pages | `npm run build` | `dist` |
| GitHub Pages | `npm run build` | `dist` (atur `base` di `vite.config.js` ke `/nama-repo/`) |

Tidak ada environment variable yang dibutuhkan.

## 7. Pemecahan masalah

| Gejala | Penyebab umum | Solusi |
| --- | --- | --- |
| `Cannot find module './.figma/make/site.json'` | `vite.config.ts` bawaan Figma Make masih ada (Vite memprioritaskannya) | Ikuti Langkah 3 di MIGRATION-ANTIGRAVITY.md |
| Judul tab berisi `<!-- figma:title -->` | `index.html` masih versi Figma Make | Ikuti Langkah 4 |
| Port 8443 sudah dipakai | Proses lain di port itu | `npm run dev -- --port 5173` |
| Kelas Tailwind tidak berlaku | Nama kelas dirangkai dinamis (`bg-${x}`) | Tulis nama kelas lengkap sebagai string literal |
| Mode gelap tidak berlaku | Elemen baru tanpa varian `dark:` | Tambahkan pasangan kelas `dark:` |
