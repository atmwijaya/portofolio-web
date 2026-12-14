import { useEffect, useRef, useState } from "react";
import designBank from "../assets/gallery/design-bank.jpg";
import designDash from "../assets/gallery/design-dash.jpg";
import designKopi from "../assets/gallery/design-kopi.jpg";
import designPoster from "../assets/gallery/design-poster.jpg";
import photoArch from "../assets/gallery/photo-arch.jpg";
import photoBatik from "../assets/gallery/photo-batik.jpg";
import photoNight from "../assets/gallery/photo-night.jpg";
import photoStreet from "../assets/gallery/photo-street.jpg";
import photoTea from "../assets/gallery/photo-tea.jpg";

/**
 * @typedef {Object} Work
 * @property {string} src     Gambar dari src/assets/gallery.
 * @property {string} title
 * @property {"Desain" | "Foto"} group
 * @property {string} kind    Mis. "UI Design", "Street".
 * @property {string} meta    Tools atau data kamera.
 * @property {string} desc
 * @property {string} cell    Kelas span mobile + posisi grid desktop (5 × 4).
 */

// Desktop collage map (5 columns × 4 rows):
// [ bank  bank  street tea   tea  ]
// [ bank  bank  street kopi  arch ]
// [ poster dash  dash  batik  more ]
// [ poster night night batik  more ]
/** @type {Work[]} */
const WORKS = [
  {
    src: designBank,
    title: "Dompetku — Mobile Banking",
    group: "Desain",
    kind: "UI Design",
    meta: "Figma · Prototyping",
    desc: "Konsep aplikasi bank digital dengan fokus pada kejelasan saldo dan riwayat transaksi untuk pengguna pertama kali.",
    cell: "col-span-2 row-span-2 lg:col-start-1 lg:row-start-1",
  },
  {
    src: photoStreet,
    title: "Pagi di Jalan Braga",
    group: "Foto",
    kind: "Street",
    meta: "Bandung 2024 · 35mm · f/2.8 · 1/250s",
    desc: "Pedagang keliling melintas di antara kabut pagi.",
    cell: "row-span-2 lg:col-start-3 lg:row-start-1",
  },
  {
    src: photoTea,
    title: "Kebun Teh Rancabali",
    group: "Foto",
    kind: "Landscape",
    meta: "Ciwidey 2024 · 24mm · f/8 · 1/125s",
    desc: "Matahari terbit di atas lapisan kabut perkebunan.",
    cell: "col-span-2 lg:col-start-4 lg:row-start-1",
  },
  {
    src: designKopi,
    title: "Kopi Senja",
    group: "Desain",
    kind: "Brand Identity",
    meta: "Logo · Packaging",
    desc: "Identitas visual kedai kopi lokal: logo, palet warna terakota, kemasan, dan materi cetak.",
    cell: "lg:col-start-4 lg:row-start-2",
  },
  {
    src: photoArch,
    title: "Bayang Beton",
    group: "Foto",
    kind: "Arsitektur",
    meta: "Jakarta 2023 · 50mm · f/11 · 1/500s",
    desc: "Studi bentuk dan bayangan pada fasad minimalis.",
    cell: "lg:col-start-5 lg:row-start-2",
  },
  {
    src: designPoster,
    title: "Ruang Bunyi 2025",
    group: "Desain",
    kind: "Poster",
    meta: "Illustrator · Swiss Style",
    desc: "Seri poster festival musik dengan sistem grid modular dan bentuk geometris sebagai penanda tiap hari acara.",
    cell: "row-span-2 lg:col-start-1 lg:row-start-3",
  },
  {
    src: designDash,
    title: "Pulse Analytics",
    group: "Desain",
    kind: "Web Dashboard",
    meta: "Figma · Design System",
    desc: "Dashboard SaaS mode gelap dengan 40+ komponen yang terdokumentasi dalam design system.",
    cell: "col-span-2 lg:col-start-2 lg:row-start-3",
  },
  {
    src: photoBatik,
    title: "Tangan Pembatik",
    group: "Foto",
    kind: "Dokumenter",
    meta: "Pekalongan 2023 · 85mm · f/1.8 · 1/160s",
    desc: "Bagian dari seri dokumenter perajin batik tulis.",
    cell: "row-span-2 lg:col-start-4 lg:row-start-3",
  },
  {
    src: photoNight,
    title: "Selepas Hujan",
    group: "Foto",
    kind: "Street",
    meta: "Jakarta 2024 · 35mm · f/1.4 · 1/60s",
    desc: "Pantulan neon di aspal basah.",
    cell: "col-span-2 lg:col-start-2 lg:row-start-4",
  },
];

const FILTERS = ["Semua", "Desain", "Foto"];
const count = (f) => (f === "Semua" ? WORKS.length : WORKS.filter((w) => w.group === f).length);
const navBtn =
  "grid size-11 place-items-center rounded-full bg-white/10 transition-[background-color,scale] duration-150 hover:bg-white/20 active:scale-[0.96]";

export default function CreativeGallery() {
  const [filter, setFilter] = useState("Semua");
  const [open, setOpen] = useState(null);
  const dialogRef = useRef(null);

  // Lightbox steps only through works that match the active filter.
  const visible = WORKS.map((w, i) => ({ w, i })).filter(
    ({ w }) => filter === "Semua" || w.group === filter,
  );
  const pos = visible.findIndex((v) => v.i === open);
  const current = open === null ? null : WORKS[open];

  // Native <dialog> provides focus trapping, Escape-to-close, and focus restore.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (dir) => {
    if (pos < 0) return;
    setOpen(visible[(pos + dir + visible.length) % visible.length].i);
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition-[background-color,border-color,color] duration-150 ${
              filter === f
                ? "border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900"
                : "border-stone-200 text-stone-600 hover:border-stone-400 dark:border-white/10 dark:text-stone-400 dark:hover:border-white/30"
            }`}
          >
            {f === "Foto" ? "Fotografi" : f}
            <span className="font-mono text-[11px] tabular-nums opacity-60">{count(f)}</span>
          </button>
        ))}
      </div>

      <ul className="grid grid-flow-dense auto-rows-[96px] grid-cols-2 gap-2 sm:auto-rows-[110px] sm:grid-cols-3 lg:h-[440px] lg:auto-rows-auto lg:grid-flow-row lg:grid-cols-5 lg:grid-rows-4">
        {WORKS.map((w, i) => {
          const dim = filter !== "Semua" && w.group !== filter;
          return (
            <li key={w.title} className={w.cell} inert={dim}>
              <button
                onClick={() => setOpen(i)}
                aria-label={`Lihat ${w.title} (${w.kind})`}
                className={`group relative block size-full overflow-hidden rounded-xl bg-stone-200 text-left transition-[opacity,filter] duration-300 ease-out dark:bg-white/5 ${dim ? "opacity-20 grayscale" : ""}`}
              >
                <img
                  src={w.src}
                  alt=""
                  loading="lazy"
                  className="size-full rounded-xl object-cover outline outline-1 -outline-offset-1 outline-black/10 transition-transform duration-500 ease-out group-hover:scale-[1.05] dark:outline-white/10"
                />
                <span className="absolute top-2 left-2 rounded-full bg-black/45 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
                  {w.group}
                </span>
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-2.5 pt-8 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
                  <span className="block truncate text-xs font-medium">{w.title}</span>
                  <span className="block truncate font-mono text-[10px] text-white/70">
                    {w.kind}
                  </span>
                </span>
              </button>
            </li>
          );
        })}

        <li className="col-span-2 flex flex-col justify-between rounded-xl border border-dashed border-stone-300 p-4 sm:col-span-1 lg:col-start-5 lg:row-span-2 lg:row-start-3 dark:border-white/15">
          <p className="text-sm leading-snug text-stone-600 dark:text-stone-400">
            Lebih banyak karya di
          </p>
          <div className="mt-3 flex flex-col gap-1.5 text-sm font-medium">
            <a href="#" className="underline-offset-4 hover:underline">
              Behance ↗
            </a>
            <a href="#" className="underline-offset-4 hover:underline">
              Instagram ↗
            </a>
          </div>
        </li>
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current?.title}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto max-h-[92vh] w-[min(1000px,94vw)] overscroll-contain bg-transparent p-0 text-white backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        {current && (
          <div className="grid gap-4 md:grid-cols-[1fr_240px] md:gap-6">
            <img
              src={current.src}
              alt={current.title}
              className="max-h-[78vh] w-full rounded-xl object-contain"
            />
            <div className="flex flex-col">
              <p className="font-mono text-xs text-emerald-400">
                {current.group} · {current.kind}
              </p>
              <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-balance">
                {current.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-pretty text-white/70">
                {current.desc}
              </p>
              <p className="mt-4 font-mono text-xs text-white/50">{current.meta}</p>
              <div className="mt-6 flex items-center gap-2 md:mt-auto">
                <button onClick={() => step(-1)} aria-label="Karya sebelumnya" className={navBtn}>
                  <svg
                    viewBox="0 0 24 24"
                    className="size-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button onClick={() => step(1)} aria-label="Karya berikutnya" className={navBtn}>
                  <svg
                    viewBox="0 0 24 24"
                    className="size-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
                <span className="ms-2 font-mono text-xs text-white/50 tabular-nums">
                  {pos + 1} / {visible.length}
                </span>
                <button
                  onClick={() => setOpen(null)}
                  className="ms-auto rounded-full bg-white px-4 py-2.5 text-sm font-medium text-stone-900 transition-[scale] duration-150 active:scale-[0.96]"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
