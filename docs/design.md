# Panduan Desain

Prinsip utama: **tenang, editorial, dan mudah dipindai HR dalam 30 detik.** Konten adalah pusat perhatian; dekorasi (latar geometri, gradasi) hanya mendukung dan selalu memudar di belakang teks.

## 1. Prinsip

1. **Hierarki lewat ukuran dan ruang**, bukan warna atau garis berlebihan.
2. **Satu aksen**: emerald. Netral: stone. Jangan menambah warna aksen baru.
3. **Ringkas**: hindari scroll panjang. Kartu dan kolase dibuat padat.
4. **Dua tema setara**: setiap elemen dirancang untuk terang dan gelap sekaligus.
5. **Aksesibel secara default**: elemen native, fokus terlihat, gerak bisa dimatikan.

## 2. Warna

Semua warna memakai palet bawaan Tailwind. Mode gelap diaktifkan dengan kelas `.dark` pada `<html>` (lihat `@custom-variant dark` di `src/index.css`).

### Permukaan

| Peran | Terang | Gelap |
| --- | --- | --- |
| Latar halaman | `stone-50` | `#0b0d10` |
| Kartu | `white` + `border-stone-200` | `white/[0.02]` + `border-white/10` |
| Sel statistik | `white` | `#0f1115` |
| Chip/tag netral | `stone-100` | `white/5` – `white/[0.06]` |
| Blok kontak (inversi) | `stone-900` | `stone-100` |

### Teks

| Peran | Terang | Gelap |
| --- | --- | --- |
| Utama | `stone-900` | `stone-100` |
| Sekunder (`muted`) | `stone-500` | `stone-400` |
| Tersier / label mono | `stone-400` | `stone-400` |
| Aksen | `emerald-700` | `emerald-400` |

### Aksen & grafik kontribusi

| Level | Terang | Gelap |
| --- | --- | --- |
| 0 (kosong) | `stone-200/80` | `white/[0.06]` |
| 1 | `emerald-200` | `emerald-900` |
| 2 | `emerald-400` | `emerald-700` |
| 3 | `emerald-600` | `emerald-500` |
| 4 | `emerald-800` | `emerald-300` |

Latar geometri memakai `rgb(16,185,129)` (terang) dan `rgb(52,211,153)` (gelap), setara emerald-500/400.

### Tombol

| Varian | Terang | Gelap |
| --- | --- | --- |
| Primer | `bg-stone-900 text-white` | `bg-stone-100 text-stone-900` |
| Sekunder | `border-stone-300` transparan | `border-white/15` transparan |
| Chip aktif | `bg-stone-900 text-white` | `bg-stone-100 text-stone-900` |

## 3. Tipografi

| Font | Peran | Variabel |
| --- | --- | --- |
| Inter Tight 400–700 | Semua teks | `--font-sans` → `font-sans` |
| JetBrains Mono 400–500 | Label kecil, tahun, metadata kamera, angka | `--font-mono` → `font-mono` |

### Skala

| Penggunaan | Kelas |
| --- | --- |
| H1 hero | `text-[2.6rem] sm:text-6xl font-semibold tracking-tight leading-[1.05] text-balance` |
| H2 section | `text-3xl sm:text-4xl font-semibold tracking-tight` |
| H2 kontak | `text-3xl sm:text-5xl` |
| H3 kartu | `text-lg font-semibold tracking-tight` |
| Lead hero | `text-lg leading-relaxed text-pretty`, maks `max-w-xl` |
| Body | `text-sm` |
| Label/metadata | `font-mono text-[10px]–text-xs` |

Aturan:

- Angka yang bisa berubah memakai `tabular-nums`.
- Judul memakai `text-balance`, deskripsi `text-pretty`.
- Paragraf panjang dibatasi `max-w-xl`/`max-w-2xl`.
- Kapitalisasi: **sentence case** untuk tombol dan judul ("Lihat proyek", bukan "Lihat Proyek").

## 4. Layout & spasi

| Token | Nilai |
| --- | --- |
| Kontainer | `mx-auto max-w-5xl px-5` |
| Jarak antar section | `py-16`, anchor `scroll-mt-20` (kompensasi header sticky) |
| Judul section → konten | `mb-8` |
| Grid kartu | `gap-5` (proyek), `gap-2` (kolase) |
| Padding kartu | `p-5` (proyek), `p-6` (keahlian) |
| Tinggi header | `h-16`, sticky, blur saat scroll |

Breakpoint dipakai seperlunya: `sm` (640) untuk 2 kolom proyek, `md` (768) untuk hero dua kolom, `lg` (1024) untuk kolase 5×4.

### Radius

| Elemen | Kelas |
| --- | --- |
| Kartu, foto hero, blok kontak | `rounded-2xl` / `rounded-3xl` |
| Sel kolase, lightbox | `rounded-xl` |
| Kotak logo tools | `rounded-lg` |
| Tombol, chip, toggle | `rounded-full` |
| Sel kontribusi | `rounded-[3px]` |

## 5. Komponen

| Komponen | File | Catatan desain |
| --- | --- | --- |
| Header + toggle tema | `App.jsx` | Toggle geser 56×32; ikon matahari/bulan cross-fade (scale 0.25→1, blur 4px→0) |
| Hero | `App.jsx` | Teks kiri, foto 3:4 kanan; di HP foto di atas. Bingkai hijau offset 12px di belakang foto |
| Statistik | `App.jsx` | 4 sel, garis pemisah 1px dari `gap-px` |
| Latar geometri | `GeometricBackground.jsx` | Canvas mesh segitiga, `GAP = 96px`, memudar ke bawah; diam saat reduced motion |
| Grafik kontribusi | `ContributionGraph.jsx` | Sel 12px, jarak 3px; tooltip gelap/terang terbalik dari tema |
| Kartu proyek | `App.jsx` | 2 kolom; visual gradien `h-32`; deskripsi `line-clamp-2`; logo tools di bawah |
| Logo tools | `ToolLogos.jsx` | Kotak 32px, ikon 16px warna merek; merek gelap ikut warna teks |
| Kolase | `CreativeGallery.jsx` | Grid 5×4 setinggi 440px di desktop; label "Desain"/"Foto"; filter memudarkan, tidak menghapus |
| Lightbox | `CreativeGallery.jsx` | `<dialog>` native, gambar kiri, info kanan |
| Timeline pengalaman | `App.jsx` | Garis kiri, titik aktif emerald |
| Kontak | `App.jsx` | Blok inversi dengan pola kotak kontribusi dekoratif |

### Pola kartu standar

```jsx
const card =
  'rounded-2xl border border-stone-200 bg-white dark:border-white/10 dark:bg-white/[0.02]'
```

### Pola chip filter

```jsx
className={`rounded-full border px-4 py-1.5 text-sm ${
  active
    ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
    : 'border-stone-200 text-stone-600 hover:border-stone-400 dark:border-white/10 dark:text-stone-400 dark:hover:border-white/30'
}`}
aria-pressed={active}
```

## 6. Gambar

- Foto hero: rasio **3:4**, ± 720×960 px, JPG kualitas 80–85.
- Kolase: maks. 1200 px sisi terpanjang, JPG ≤ 200 KB.
- Semua gambar diberi outline netral: `outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10`.
- Gambar dekoratif di dalam tombol berlabel memakai `alt=""`; gambar di lightbox memakai `alt` judul karya.
- Gunakan `loading="lazy"` untuk gambar di bawah lipatan pertama layar.

## 7. Motion

| Interaksi | Spesifikasi |
| --- | --- |
| Hover kartu | `hover:-translate-y-1`, 300ms, `ease-out` |
| Hover gambar | `scale-[1.03–1.05]`, 500ms |
| Tekan tombol | `active:scale-[0.96]`, 150ms |
| Ikon kontekstual | opacity 0→1, scale 0.25→1, blur 4px→0, `cubic-bezier(0.2,0,0,1)` 300ms |
| Latar geometri | Drift sinus lambat; dorongan kursor radius 200px |

Aturan: **jangan pakai `transition-all`**; sebutkan properti, misalnya `transition-[scale,background-color]`. Semua gerak harus aman saat `prefers-reduced-motion: reduce` (aturan global ada di `src/index.css`).

## 8. Aksesibilitas

- `<button>` untuk aksi, `<a href>` untuk navigasi. Tidak ada `<div onClick>`.
- Cincin fokus global di `src/index.css` (`:focus-visible`, 2px). Jangan dihapus.
- Tombol ikon wajib `aria-label` (toggle tema, panah lightbox, ikon sosial).
- Chip filter memakai `aria-pressed`; item kolase yang dipudarkan memakai `inert`.
- Lightbox memakai `<dialog>.showModal()`: fokus terkunci, Esc menutup, fokus kembali ke pemicu.
- Elemen dekoratif (latar geometri, pola kotak di kontak) memakai `aria-hidden="true"`.
- Target sentuh minimal 32px; tombol lightbox 44px.

## 9. Hal yang dilarang

- Menambah library UI (MUI, Chakra, shadcn) atau CSS-in-JS. Tetap Tailwind.
- Menambah warna aksen kedua.
- Membuat kelas Tailwind dinamis (`bg-${color}-500`). Tulis kelas lengkap.
- Menggunakan emoji sebagai ikon.
- Menghapus outline fokus.
