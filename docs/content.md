# Checklist Konten

Semua konten saat ini adalah **contoh**. Ganti sebelum dipublikasikan.

## Identitas

- [ ] Nama "Raka Pratama" di header, hero, alt foto, figcaption, footer (`App.jsx`)
- [ ] Inisial "RP" di header (`App.jsx`)
- [ ] Judul dan deskripsi hero (`App.jsx`)
- [ ] Lokasi "Bandung, Indonesia · Remote OK" (`App.jsx`)
- [ ] `EMAIL` (`App.jsx`)
- [ ] `<title>` dan meta description (`index.html`)

## Media

- [ ] `src/assets/portrait.jpg` → foto asli 3:4 (saat ini gambar AI)
- [ ] 9 gambar di `src/assets/gallery/` → karya asli (saat ini gambar AI)
- [ ] `public/favicon.png`

## Data

- [ ] Statistik hero (tahun pengalaman, jumlah proyek, kontribusi, kepuasan)
- [ ] `PROJECTS`: judul, deskripsi, kategori, tahun, tags
- [ ] `WORKS`: judul, jenis, metadata, deskripsi
- [ ] `EXPERIENCE`: periode, peran, perusahaan, poin pencapaian
- [ ] `SKILLS`
- [ ] Grafik kontribusi: masih data acak (lihat DIAGRAM.md §6 untuk data asli)

## Tautan yang masih `href="#"`

- [ ] Tombol "Unduh CV" → taruh PDF di `public/cv.pdf`, ubah `href="/cv.pdf"` dan tambahkan atribut `download`
- [ ] Setiap kartu proyek → URL demo/studi kasus
- [ ] GitHub dan LinkedIn di section kontak
- [ ] Behance dan Instagram di kolase

## Tips menulis untuk HR

- Awali deskripsi proyek dengan masalah, lalu hasil terukur.
- Pakai angka nyata (persentase, jumlah pengguna, waktu).
- Poin pengalaman diawali kata kerja: "Membangun…", "Memimpin…", "Menurunkan…".
