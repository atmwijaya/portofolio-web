# Panduan Kode

## 1. Struktur folder

```text
.
├── index.html                 # Shell HTML
├── vite.config.js             # Konfigurasi Vite (+ plugin Tailwind)
├── jsconfig.json              # Alias @/ dan dukungan JSX untuk editor
├── src/
│   ├── main.jsx               # Entry React, impor index.css
│   ├── index.css              # Tailwind, font, token tema, gaya dasar
│   ├── App.jsx                # Halaman: header, hero, section, data konten
│   ├── assets/
│   │   ├── portrait.jpg       # Foto hero 3:4
│   │   └── gallery/           # Gambar kolase desain & foto
│   └── components/
│       ├── ContributionGraph.jsx   # Grafik kontribusi ala GitHub
│       ├── CreativeGallery.jsx     # Kolase + lightbox + data karya
│       ├── GeometricBackground.jsx # Latar canvas dinamis
│       ├── ToolLogos.jsx           # Peta nama tool → logo simple-icons
│       └── Icons.jsx               # Ikon SVG inline
├── docs/                      # Dokumentasi ini
└── .agent/                    # Rules & workflows Antigravity
```

## 2. Di mana data berada

| Data | Lokasi | Tipe |
| --- | --- | --- |
| Email | `EMAIL` di `App.jsx` | `string` |
| Menu navigasi | `NAV` di `App.jsx` | `[label, href][]` |
| Proyek | `PROJECTS` di `App.jsx` | `Project[]` |
| Pengalaman | `EXPERIENCE` di `App.jsx` | `{ period, role, company, points[] }[]` |
| Keahlian | `SKILLS` di `App.jsx` | `Record<grup, string[]>` |
| Statistik hero | array inline di section hero `App.jsx` | `[angka, label][]` |
| Karya desain & foto | `WORKS` di `CreativeGallery.jsx` | `Work[]` |
| Logo tools | `ICONS` di `ToolLogos.jsx` | `Record<nama, SimpleIcon>` |
| Grafik kontribusi | dibangkitkan acak-deterministik di `ContributionGraph.jsx` | — |

Bentuk data didokumentasikan dengan **JSDoc** di atas array-nya, sehingga editor (Antigravity/VS Code) tetap memberi autocomplete tanpa TypeScript.

### Bentuk `Project`

```js
/**
 * @typedef {Object} Project
 * @property {string} title
 * @property {string} desc      Ditampilkan maksimal 2 baris.
 * @property {"Web App" | "Mobile" | "UI/UX"} category
 * @property {string[]} tags    Harus terdaftar di ICONS (ToolLogos.jsx), jika tidak tidak tampil.
 * @property {string} impact    Disimpan, saat ini tidak ditampilkan.
 * @property {string} year
 * @property {string} tone      Kelas gradien Tailwind untuk terang + gelap.
 */
```

### Bentuk `Work` (kolase)

```js
/**
 * @typedef {Object} Work
 * @property {string} src     Gambar dari src/assets/gallery.
 * @property {string} title
 * @property {"Desain" | "Foto"} group
 * @property {string} kind    Mis. "UI Design", "Street".
 * @property {string} meta    Tools atau data kamera.
 * @property {string} desc
 * @property {string} cell    Kelas span mobile + posisi grid desktop.
 */
```

## 3. Konvensi kode

- **Bahasa**: JavaScript murni. File komponen berekstensi `.jsx`, utilitas `.js`. Jangan menambah file `.ts`/`.tsx` atau dependensi TypeScript.
- **Komponen**: satu komponen utama per file, `export default function NamaKomponen`.
- **Dokumentasi bentuk data**: pakai JSDoc (`@typedef`, `@type`, `@param`) bila struktur data tidak jelas.
- **Penamaan**: komponen `PascalCase`, data konstan `UPPER_SNAKE_CASE`, variabel `camelCase`.
- **String**: ikuti format oxfmt (kutip ganda). Teks berapostrof aman dalam kutip ganda.
- **Styling**: hanya kelas Tailwind. Gaya global hanya di `src/index.css` di dalam `@layer base`.
- **Kelas kondisional**: template literal dengan dua cabang kelas lengkap; jangan merangkai nama kelas.
- **State**: `useState`/`useRef` lokal. Tidak ada state global; tema dikelola `useTheme()` di `App.jsx`.
- **Efek**: setiap `addEventListener` wajib dibersihkan di return `useEffect`.
- **Komentar**: hanya untuk logika yang tidak jelas (mis. kenapa `inert`, kenapa canvas berhenti saat di luar layar).
- **Dependensi baru**: hanya bila tidak bisa dibuat dengan wajar. Catat alasannya di PR.

## 4. Resep umum

### Menambah proyek

1. Tambah objek ke `PROJECTS` di `App.jsx`.
2. Pastikan setiap `tags` ada di `ICONS` (`ToolLogos.jsx`). Jika belum, lihat resep berikut.
3. Pilih `tone` dari pasangan gradien yang sudah ada, atau buat pasangan baru dengan format `from-X-200 to-Y-400 dark:from-X-800 dark:to-Y-950`.

### Menambah logo tool

```ts
// ToolLogos.jsx
import { siVuedotjs } from 'simple-icons'
const ICONS = { /* … */ 'Vue.js': siVuedotjs }
```

Cari nama ekspor di [simpleicons.org](https://simpleicons.org): tambahkan awalan `si` + slug dengan huruf awal kapital (titik ditulis `dot`, contoh `siNextdotjs`).

### Menambah karya ke kolase

Kolase desktop adalah grid **5 kolom × 4 baris** (20 sel) dengan peta posisi tertulis di komentar `WORKS`. Total sel yang dipakai harus tetap 20, termasuk sel "Lebih banyak karya" (1×2).

| Bentuk gambar | Ukuran sel | Kelas span |
| --- | --- | --- |
| Portrait 3:4 | 1×2 | `row-span-2` |
| Landscape 3:2 / 4:3 kecil | 2×1 | `col-span-2` |
| Landscape unggulan | 2×2 | `col-span-2 row-span-2` |
| Persegi | 1×1 | — |

Tambahkan juga posisi desktop `lg:col-start-N lg:row-start-N`. Jika ingin lebih dari 9 karya, ubah `lg:grid-rows-4` dan `lg:h-[440px]` (± 110px per baris).

### Mengganti foto hero

Timpa `src/assets/portrait.jpg` dengan foto 3:4 (± 720×960). Perbarui `alt` di `App.jsx`.

### Menambah section

```jsx
<section id="slug" className="scroll-mt-20 py-16">
  <SectionHead title="Judul" sub="Opsional" />
  {/* konten */}
</section>
```

Tambahkan `['Label', '#slug']` ke `NAV`.

## 5. Kinerja

- Gambar baru dikompres terlebih dahulu (mis. `magick in.png -resize '1200x1200>' -quality 80 out.jpg`).
- Latar canvas berhenti menggambar saat hero di luar layar; pertahankan logika ini.
- Hindari `will-change` kecuali ada patah-patah di frame pertama.

## 6. Definition of done

- [ ] `npm run format` dijalankan
- [ ] `npm run build` sukses
- [ ] Diperiksa di mode terang & gelap, desktop & HP
- [ ] Bisa dioperasikan dengan keyboard
- [ ] Tidak ada warna/hex baru di luar [DESIGN.md](./DESIGN.md)
