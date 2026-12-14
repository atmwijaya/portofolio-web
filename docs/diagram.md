# Diagram

Diagram ditulis dalam Mermaid dan dirender otomatis di GitHub dan pratinjau Markdown Antigravity/VS Code.

## 1. Pohon komponen

```mermaid
graph TD
  main[main.jsx] --> App[App.jsx]
  App --> GB[GeometricBackground]
  App --> Header[Header + toggle tema]
  App --> Hero[Hero: teks + foto 3:4 + statistik]
  App --> S1[Section Aktivitas]
  S1 --> CG[ContributionGraph]
  App --> S2[Section Proyek]
  S2 --> PC[Kartu proyek ×N]
  PC --> TL[ToolLogos]
  App --> S3[Section Galeri]
  S3 --> CrG[CreativeGallery]
  CrG --> Collage[Kolase 5×4]
  CrG --> LB[Lightbox dialog]
  App --> S4[Section Pengalaman + Keahlian]
  App --> S5[Section Kontak]
  App --> Footer
  Icons[Icons.jsx] -.dipakai oleh.-> Header
  Icons -.-> Hero
  Icons -.-> S5
  SI[(simple-icons)] -.-> TL
```

## 2. Tata letak halaman

```mermaid
flowchart TB
  H[Header sticky: inisial · nav · toggle tema · Hubungi]
  subgraph Hero
    direction LR
    T[Judul · deskripsi · CTA · lokasi] --- P[Foto 3:4]
  end
  ST[Statistik 4 sel]
  A[Aktivitas: grafik kontribusi]
  PR[Proyek: filter + grid 2 kolom]
  G[Galeri: filter + kolase 5×4]
  E[Pengalaman: timeline | Keahlian]
  K[Kontak: email · salin · sosial]
  F[Footer]
  H --> Hero --> ST --> A --> PR --> G --> E --> K --> F
```

## 3. Alur tema terang/gelap

```mermaid
sequenceDiagram
  participant U as Pengunjung
  participant A as useTheme (App)
  participant LS as localStorage
  participant D as html.classList
  participant BG as GeometricBackground

  A->>LS: getItem('theme')
  alt tersimpan
    LS-->>A: 'dark' | 'light'
  else belum ada
    A->>A: matchMedia(prefers-color-scheme)
  end
  A->>D: toggle('dark')
  A->>LS: setItem('theme')
  A->>BG: prop dark
  U->>A: klik toggle
  A->>D: toggle('dark')
  A->>LS: setItem('theme')
  BG->>BG: redraw dengan palet baru
```

## 4. Siklus latar geometri

```mermaid
flowchart TD
  M[Mount] --> R{prefers-reduced-motion?}
  R -- ya --> S[Gambar sekali, statis]
  R -- tidak --> L[requestAnimationFrame loop]
  L --> V{scrollY < tinggi hero?}
  V -- ya --> D[Hitung posisi titik + dorongan kursor\nGambar segitiga & titik]
  V -- tidak --> L
  D --> L
  PM[pointermove] -.update mouse.-> D
  RS[resize] --> G[Bangun ulang grid titik] --> D
  U[Unmount] --> C[cancelAnimationFrame + lepas listener]
```

## 5. State kolase & lightbox

```mermaid
stateDiagram-v2
  [*] --> Kolase
  state Kolase {
    Semua --> Desain: chip Desain
    Semua --> Foto: chip Fotografi
    Desain --> Semua
    Foto --> Semua
    Desain --> Foto
    Foto --> Desain
  }
  Kolase --> Lightbox: klik karya (open = index)
  Lightbox --> Lightbox: ← / → (hanya karya sesuai filter)
  Lightbox --> Kolase: Esc / Tutup / klik backdrop
```

## 6. Grafik kontribusi

```mermaid
flowchart LR
  Y[Tahun dipilih] --> B[buildYear: seed = tahun × 7919]
  B --> W[53 minggu × 7 hari\ncount + level 0–4]
  W --> ST[Statistik: total · streak · hari aktif]
  W --> GR[Render sel]
  GR -- hover --> TT[Tooltip: jumlah + tanggal]
```

Untuk memakai data GitHub asli, ganti `buildYear` dengan data dari GitHub GraphQL API (`contributionsCollection`) melalui backend atau build step, karena API itu butuh token yang tidak boleh ada di frontend.

## 7. Alur pengguna (HR)

```mermaid
journey
  title Perjalanan HR di portofolio
  section Kesan pertama
    Lihat nama, peran, foto: 5: HR
    Pindai statistik: 4: HR
  section Bukti kerja
    Lihat konsistensi kontribusi: 4: HR
    Buka kartu proyek & tools: 5: HR
    Lihat kolase desain/foto: 4: HR
  section Keputusan
    Baca pengalaman: 4: HR
    Unduh CV / salin email: 5: HR
```

## 8. Alur kerja pengembangan

```mermaid
gitGraph
  commit id: "main"
  branch feat/fitur
  checkout feat/fitur
  commit id: "ubah kode"
  commit id: "format + verify"
  checkout main
  merge feat/fitur id: "PR"
  commit id: "deploy"
```
