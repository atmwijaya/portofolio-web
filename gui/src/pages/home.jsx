import { useEffect, useState } from "react";
import ContributionGraph from "../components/ContributionGraph";
import CreativeGallery from "../components/CreativeGallery";
import ToolLogos from "../components/ToolLogos";
import GeometricBackground from "../components/GeometricBackground";
import portrait from "../assets/pasfoto.jpg";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Instagram,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Sun,
} from "../components/Icons";

const EMAIL = "raka.pratama@email.com";
const NAV = [
  ["Tentang", "#tentang"],
  ["Aktivitas", "#aktivitas"],
  ["Proyek", "#proyek"],
  ["Galeri", "#galeri"],
  ["Pengalaman", "#pengalaman"],
  ["Kontak", "#kontak"],
];

/**
 * @typedef {Object} Project
 * @property {string} title
 * @property {string} desc      Ditampilkan maksimal 2 baris.
 * @property {"Web App" | "Mobile" | "UI/UX"} category
 * @property {string[]} tags    Harus terdaftar di ICONS (components/ToolLogos.jsx).
 * @property {string} impact    Disimpan, saat ini tidak ditampilkan.
 * @property {string} year
 * @property {string} tone      Kelas gradien Tailwind untuk tema terang + gelap.
 */

/** @type {Project[]} */
const PROJECTS = [
  {
    title: "Kasirku POS",
    desc: "Sistem kasir berbasis web untuk UMKM dengan laporan penjualan real-time dan mode offline.",
    category: "Web App",
    tags: ["React", "TypeScript", "Supabase"],
    impact: "1.200+ toko aktif",
    year: "2025",
    tone: "from-emerald-300 to-teal-500 dark:from-emerald-700 dark:to-teal-900",
  },
  {
    title: "Sehatin",
    desc: "Aplikasi pengingat obat dan jadwal kontrol untuk lansia dengan antarmuka aksesibel.",
    category: "Mobile",
    tags: ["React Native", "Expo", "Firebase"],
    impact: "4.8 rating Play Store",
    year: "2024",
    tone: "from-amber-200 to-orange-400 dark:from-amber-700 dark:to-orange-900",
  },
  {
    title: "Redesign Portal Akademik",
    desc: "Riset pengguna dan redesign portal mahasiswa; menurunkan waktu pengisian KRS hingga 47%.",
    category: "UI/UX",
    tags: ["Figma", "Laravel", "PHP"],
    impact: "−47% waktu tugas",
    year: "2024",
    tone: "from-sky-200 to-indigo-400 dark:from-sky-800 dark:to-indigo-950",
  },
  {
    title: "Jejak Dashboard",
    desc: "Dashboard analitik logistik dengan peta pengiriman interaktif dan notifikasi anomali.",
    category: "Web App",
    tags: ["Next.js", "D3.js", "PostgreSQL"],
    impact: "30% lebih cepat",
    year: "2023",
    tone: "from-rose-200 to-fuchsia-400 dark:from-rose-800 dark:to-fuchsia-950",
  },
];

const EXPERIENCE = [
  {
    period: "2024 — Sekarang",
    role: "Frontend Developer",
    company: "Tokopedia (Kontrak)",
    points: [
      "Membangun design system internal yang dipakai oleh 6 tim produk.",
      "Meningkatkan skor Lighthouse dari 62 menjadi 94 di halaman checkout.",
    ],
  },
  {
    period: "2023 — 2024",
    role: "UI/UX Designer & Developer",
    company: "Studio Rupa",
    points: [
      "Merancang dan mengirim 12 produk digital untuk klien di sektor F&B dan pendidikan.",
      "Memimpin sesi usability testing bersama lebih dari 80 partisipan.",
    ],
  },
  {
    period: "2022",
    role: "Software Engineer Intern",
    company: "Gojek",
    points: ["Mengembangkan fitur riwayat transaksi yang digunakan oleh 2 juta pengguna bulanan."],
  },
];

const SKILLS = {
  Frontend: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"],
  Backend: ["Node.js", "PostgreSQL", "Supabase", "REST & GraphQL"],
  Desain: ["Figma", "Design System", "Prototyping", "User Research"],
  Tools: ["Git", "Vercel", "Jest", "Storybook"],
};

function useTheme() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return [dark, () => setDark((d) => !d)];
}

function SectionHead({ title, sub }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {sub && <p className="max-w-sm text-sm text-stone-500 dark:text-stone-400">{sub}</p>}
    </div>
  );
}

export default function Home() {
  const [dark, toggle] = useTheme();
  const [filter, setFilter] = useState("Semua");
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      /* clipboard may be blocked in iframes */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const shown = filter === "Semua" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const muted = "text-stone-500 dark:text-stone-400";
  const card =
    "rounded-2xl border border-stone-200 bg-white dark:border-white/10 dark:bg-white/[0.02]";

  return (
    <div className="relative isolate min-h-screen">
      <GeometricBackground dark={dark} />
      {/* Nav */}
      <header
        className={`sticky top-0 z-30 transition-[background-color,border-color] duration-200 ${
          scrolled
            ? "border-b border-stone-200/70 bg-stone-50/80 backdrop-blur-md dark:border-white/5 dark:bg-[#0b0d10]/80"
            : "border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
          <a href="#" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="hidden sm:inline">Arrasyid Atma Wijaya</span>
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="rounded-full px-3 py-1.5 text-sm text-stone-600 transition hover:bg-stone-200/60 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-white/5 dark:hover:text-stone-100"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label={dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              className="relative flex h-8 w-14 items-center rounded-full border border-stone-200 bg-white p-0.5 transition dark:border-white/10 dark:bg-white/5"
            >
              <span
                className={`grid size-6 place-items-center rounded-full bg-stone-900 text-white shadow transition-transform duration-300 dark:bg-stone-100 dark:text-stone-900 ${dark ? "translate-x-6" : ""}`}
              >
                <span className="relative grid place-items-center">
                  <Moon
                    className={`absolute size-3.5 transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${dark ? "scale-100 opacity-100 blur-none" : "scale-[0.25] opacity-0 blur-[4px]"}`}
                  />
                  <Sun
                    className={`size-3.5 transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${dark ? "scale-[0.25] opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-none"}`}
                  />
                </span>
              </span>
            </button>
            <a
              href="#kontak"
              className="hidden rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-700 sm:inline-flex dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white"
            >
              Hubungi
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-5">
        {/* Hero */}
        <section id="tentang" className="pt-12 pb-20 sm:pt-20">
          <div className="grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
            <div className="order-2 md:order-1">
              <h1 className="max-w-2xl text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
                Frontend developer yang merancang produk{" "}
                <span className="text-emerald-700 dark:text-emerald-400">mudah dipakai</span> dan
                cepat.
              </h1>
              <p className={`mt-6 max-w-xl text-lg leading-relaxed text-pretty ${muted}`}>
                Halo, saya Raka. 3+ tahun menjembatani desain dan kode — dari riset pengguna di
                Figma hingga komponen React yang siap produksi.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#proyek"
                  className="inline-flex items-center gap-2 rounded-full bg-stone-900 py-3 ps-5 pe-4.5 text-sm font-medium text-white transition-[gap,background-color,scale] duration-150 ease-out hover:gap-3 hover:bg-stone-700 active:scale-[0.96] dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white"
                >
                  Lihat proyek <ArrowUpRight />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-stone-50/70 py-3 ps-4.5 pe-5 text-sm font-medium backdrop-blur transition-[border-color,scale] duration-150 ease-out hover:border-stone-900 active:scale-[0.96] dark:border-white/15 dark:bg-[#0b0d10]/60 dark:hover:border-white/50"
                >
                  <Download /> Unduh CV
                </a>
              </div>
              <p className={`mt-6 inline-flex items-center gap-1.5 text-sm ${muted}`}>
                <MapPin /> Bandung, Indonesia · Remote OK
              </p>
            </div>

            <figure className="relative order-1 w-44 justify-self-start sm:w-56 md:order-2 md:w-64 md:justify-self-end lg:w-72">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-emerald-600/40 dark:border-emerald-400/30"
              />
              <img
                src={portrait}
                alt="Pas foto Arrasyid Atma Wijaya"
                width={720}
                height={960}
                className="relative aspect-[3/4] w-full rounded-2xl object-cover shadow-xl shadow-stone-900/10 outline outline-1 -outline-offset-1 outline-black/10 dark:shadow-black/40 dark:outline-white/10"
              />
              <figcaption className="absolute -bottom-4 left-4 rounded-full bg-white px-3 py-1.5 font-mono text-[11px] whitespace-nowrap text-stone-700 shadow-md shadow-stone-900/10 dark:bg-stone-900 dark:text-stone-300 dark:shadow-black/40">
                Arrasyid Atma Wijaya
              </figcaption>
            </figure>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 sm:grid-cols-4 dark:border-white/10 dark:bg-white/10">
            {[
              ["3+", "Tahun pengalaman"],
              ["24", "Proyek selesai"],
              ["1.2K", "Kontribusi / tahun"],
              ["98%", "Kepuasan klien"],
            ].map(([n, l]) => (
              <div key={l} className="bg-white p-5 dark:bg-[#0f1115]">
                <dd className="text-2xl font-semibold tracking-tight tabular-nums">{n}</dd>
                <dt className={`mt-1 text-xs ${muted}`}>{l}</dt>
              </div>
            ))}
          </dl>
        </section>

        {/* Activity */}
        <section id="aktivitas" className="scroll-mt-20 py-16">
          <SectionHead title="Kontribusi Penulisan Kode" />
          <ContributionGraph />
        </section>

        {/* Projects */}
        <section id="proyek" className="scroll-mt-20 py-16">
          <SectionHead title="Karya yang berdampak" />
          <div className="mb-6 flex flex-wrap gap-2">
            {["Semua", "Web App", "Mobile", "UI/UX"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full border px-4 py-1.5 text-sm transition ${
                  filter === f
                    ? "border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900"
                    : "border-stone-200 text-stone-600 hover:border-stone-400 dark:border-white/10 dark:text-stone-400 dark:hover:border-white/30"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {shown.map((p) => (
              <a
                key={p.title}
                href="#"
                className={`group ${card} flex flex-col overflow-hidden transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-stone-900/5 dark:hover:border-white/20`}
              >
                <div className={`relative h-32 overflow-hidden bg-gradient-to-br ${p.tone}`}>
                  <div className="absolute inset-x-6 bottom-0 h-20 translate-y-3 rounded-t-lg border border-white/40 bg-white/60 p-2 shadow-md backdrop-blur transition-transform duration-500 ease-out group-hover:translate-y-1 dark:border-white/10 dark:bg-black/40">
                    <div className="flex gap-1">
                      <span className="size-1.5 rounded-full bg-stone-900/20 dark:bg-white/30" />
                      <span className="size-1.5 rounded-full bg-stone-900/20 dark:bg-white/30" />
                      <span className="size-1.5 rounded-full bg-stone-900/20 dark:bg-white/30" />
                    </div>
                    <div className="mt-2 h-1.5 w-1/2 rounded bg-stone-900/15 dark:bg-white/20" />
                    <div className="mt-1.5 h-1.5 w-3/4 rounded bg-stone-900/10 dark:bg-white/10" />
                  </div>
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-white/80 px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-stone-800 backdrop-blur dark:bg-black/40 dark:text-stone-200">
                    {p.category} · {p.year}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                    <ArrowUpRight className="size-4 shrink-0 text-stone-400 transition-[translate,color] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-stone-900 dark:group-hover:text-white" />
                  </div>
                  <p
                    className={`mt-1.5 line-clamp-2 text-sm leading-normal ${muted}`}
                    title={p.desc}
                  >
                    {p.desc}
                  </p>
                  <div className="mt-auto pt-4">
                    <ToolLogos tools={p.tags} />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Design & Photography */}
        <section id="galeri" className="scroll-mt-20 py-16">
          <SectionHead title="Di luar baris kode" />
          <CreativeGallery />
        </section>

        {/* Experience + Skills */}
        <section id="pengalaman" className="scroll-mt-20 py-16">
          <SectionHead title="Perjalanan karier" />
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <ol className="relative border-l border-stone-200 dark:border-white/10">
              {EXPERIENCE.map((e, i) => (
                <li key={e.role} className="relative pb-10 pl-7 last:pb-0">
                  <span
                    className={`absolute top-1.5 -left-[5px] size-[9px] rounded-full ring-4 ring-stone-50 dark:ring-[#0b0d10] ${i === 0 ? "bg-emerald-500" : "bg-stone-300 dark:bg-stone-600"}`}
                  />
                  <p className="font-mono text-xs text-stone-400">{e.period}</p>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-tight">{e.role}</h3>
                  <p className={`text-sm ${muted}`}>{e.company}</p>
                  <ul className={`mt-3 space-y-1.5 text-sm leading-relaxed ${muted}`}>
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-stone-400" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <div className={`${card} p-6`}>
              <h3 className="font-semibold tracking-tight">Keahlian</h3>
              <div className="mt-5 space-y-5">
                {Object.entries(SKILLS).map(([group, items]) => (
                  <div key={group}>
                    <p className="font-mono text-[11px] tracking-wider text-stone-400 uppercase">
                      {group}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {items.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-stone-200 px-3 py-1 text-xs transition hover:border-emerald-500 hover:text-emerald-700 dark:border-white/10 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="kontak" className="scroll-mt-20 py-16">
          <div className="relative overflow-hidden rounded-3xl bg-stone-900 px-6 py-14 text-white sm:px-12 dark:bg-stone-100 dark:text-stone-900">
            <div
              aria-hidden="true"
              className="absolute -top-10 -right-10 grid grid-cols-8 gap-1.5 opacity-40 [mask-image:radial-gradient(circle_at_top_right,black,transparent_70%)]"
            >
              {Array.from({ length: 64 }).map((_, i) => (
                <span
                  key={i}
                  className={`size-4 rounded-[4px] ${["bg-emerald-900", "bg-emerald-700", "bg-emerald-500", "bg-emerald-300"][(i * 7 + (i % 5)) % 4]}`}
                />
              ))}
            </div>
            <h2 className="relative max-w-xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
              Mari bangun sesuatu yang hebat bersama.
            </h2>
            <p className="relative mt-4 max-w-md text-stone-400 dark:text-stone-600">
              Biasanya membalas dalam 24 jam. Terbuka untuk peran full-time, kontrak, maupun
              kolaborasi.
            </p>
            <div className="relative mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-stone-900 transition hover:bg-emerald-300 dark:bg-stone-900 dark:text-white dark:hover:bg-emerald-800"
              >
                <Mail /> Kirim email
              </a>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-mono text-sm transition hover:border-white/60 dark:border-stone-900/20 dark:hover:border-stone-900/60"
              >
                {copied ? <Check /> : <Copy />}
                {copied ? "Tersalin!" : EMAIL}
              </button>
              <div className="flex gap-2">
                {[
                  [Instagram, "Instagram"],
                  [Github, "GitHub"],
                  [Linkedin, "LinkedIn"],
                ].map(([Icon, label]) => {
                  const I = Icon;
                  return (
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      className="grid size-11 place-items-center rounded-full border border-white/20 transition hover:border-white/60 dark:border-stone-900/20 dark:hover:border-stone-900/60"
                    >
                      <I className="size-[18px]" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer
        className={`mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-5 py-10 text-xs ${muted}`}
      >
        <span>© {new Date().getFullYear()} Arrasyid Atma Wijaya</span>
      </footer>
    </div>
  );
}
