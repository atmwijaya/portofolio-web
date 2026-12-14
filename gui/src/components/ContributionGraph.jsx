import { useEffect, useMemo, useRef, useState } from "react";

const GITHUB_USER = "atmwijaya";
const API_BASE = "https://github-contributions-api.jogruber.de/v4";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const DAYS = ["", "Sen", "", "Rab", "", "Jum", ""];
const LEVEL_CLASS = [
  "bg-stone-200/80 dark:bg-white/[0.06]",
  "bg-emerald-200 dark:bg-emerald-900",
  "bg-emerald-400 dark:bg-emerald-700",
  "bg-emerald-600 dark:bg-emerald-500",
  "bg-emerald-800 dark:bg-emerald-300",
];

function toDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function buildWeeks(year, contributions = []) {
  const byDate = new Map(contributions.map((item) => [item.date, item]));
  const start = new Date(year, 0, 1);
  start.setDate(start.getDate() - start.getDay());
  const today = new Date();
  today.setHours(23, 59, 59, 999);

  const weeks = [];
  const cursor = new Date(start);
  while (cursor.getFullYear() <= year) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(cursor);
      const inYear = date.getFullYear() === year && date <= today;
      const entry = inYear ? byDate.get(toDateKey(date)) : null;
      const count = entry?.count ?? 0;
      const level = Math.min(4, Math.max(0, entry?.level ?? 0));
      week.push({ date, count, level, inYear });
      cursor.setDate(cursor.getDate() + 1);
    }
    weeks.push(week);
    if (cursor.getFullYear() > year) break;
  }
  return weeks;
}

export default function ContributionGraph({ username = GITHUB_USER }) {
  const current = new Date().getFullYear();
  const years = [current, current - 1, current - 2];
  const [year, setYear] = useState(current);
  const [hover, setHover] = useState(null);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const cacheRef = useRef({});

  useEffect(() => {
    const cacheKey = `${username}:${year}`;
    if (reloadKey === 0 && cacheRef.current[cacheKey]) {
      setData(cacheRef.current[cacheKey]);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(`${API_BASE}/${encodeURIComponent(username)}?y=${year}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        const entry = {
          total: json.total?.[String(year)] ?? null,
          contributions: Array.isArray(json.contributions) ? json.contributions : [],
        };
        cacheRef.current[cacheKey] = entry;
        setData(entry);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError("Gagal memuat data kontribusi GitHub.");
        setLoading(false);
      });

    return () => controller.abort();
  }, [username, year, reloadKey]);

  const weeks = useMemo(() => buildWeeks(year, data?.contributions), [year, data]);

  const stats = useMemo(() => {
    const days = weeks.flat().filter((d) => d.inYear);
    const computedTotal = days.reduce((s, d) => s + d.count, 0);
    const total = data?.total ?? computedTotal;
    let longest = 0;
    let run = 0;
    for (const d of days) {
      run = d.count > 0 ? run + 1 : 0;
      longest = Math.max(longest, run);
    }
    let currentStreak = 0;
    for (let i = days.length - 1; i >= 0 && days[i].count > 0; i--) currentStreak++;
    return {
      total,
      longest,
      currentStreak,
      active: days.filter((d) => d.count > 0).length,
    };
  }, [weeks, data]);

  const monthLabels = weeks.map((w, i) => {
    const first = w.find((d) => d.date.getDate() === 1 && d.date.getFullYear() === year);
    return first && i < weeks.length - 1 ? MONTHS[first.date.getMonth()] : "";
  });

  const fmt = (d) =>
    d.toLocaleDateString("id-ID", {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7 dark:border-white/10 dark:bg-white/[0.02]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p
            className={`text-3xl font-semibold tracking-tight tabular-nums ${loading ? "animate-pulse opacity-60" : ""}`}
          >
            {loading ? "—" : stats.total.toLocaleString("id-ID")}
          </p>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            kontribusi sepanjang {year} ·{" "}
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400"
            >
              @{username} ↗
            </a>
          </p>
        </div>
        <div
          role="tablist"
          aria-label="Pilih tahun"
          className="flex rounded-full bg-stone-100 p-1 dark:bg-white/5"
        >
          {years.map((y) => (
            <button
              key={y}
              role="tab"
              aria-selected={y === year}
              onClick={() => {
                setHover(null);
                setYear(y);
              }}
              className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                y === year
                  ? "bg-white text-stone-900 shadow-sm dark:bg-stone-100 dark:text-stone-900"
                  : "text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm text-stone-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-stone-300">
          <span>{error}</span>
          <button
            onClick={() => setReloadKey((k) => k + 1)}
            className="rounded-full border border-stone-300 px-3 py-1 text-xs font-medium text-stone-900 transition-[border-color] hover:border-stone-900 dark:border-white/20 dark:text-stone-100 dark:hover:border-white/60"
          >
            Coba lagi
          </button>
        </div>
      )}

      <div className="relative mt-6 overflow-x-auto pb-2" onMouseLeave={() => setHover(null)}>
        <div className={`inline-flex gap-2 ${loading ? "animate-pulse" : ""}`}>
          <div className="grid grid-rows-[16px_repeat(7,12px)] gap-[3px] pr-1 font-mono text-[10px] text-stone-400">
            <span />
            {DAYS.map((d, i) => (
              <span key={i} className="leading-[12px]">
                {d}
              </span>
            ))}
          </div>
          <div className="flex gap-[3px]">
            {weeks.map((week, wi) => (
              <div key={wi} className="grid grid-rows-[16px_repeat(7,12px)] gap-[3px]">
                <span className="w-3 overflow-visible font-mono text-[10px] whitespace-nowrap text-stone-400">
                  {monthLabels[wi]}
                </span>
                {week.map((day, di) => (
                  <span
                    key={di}
                    onMouseEnter={(e) => {
                      if (loading || !day.inYear) return;
                      const parent = e.currentTarget.closest(".relative");
                      const pr = parent.getBoundingClientRect();
                      const r = e.currentTarget.getBoundingClientRect();
                      setHover({
                        day,
                        x: r.left - pr.left + parent.scrollLeft + 6,
                        y: r.top - pr.top,
                      });
                    }}
                    className={`size-3 rounded-[3px] transition-transform duration-150 ${
                      day.inYear
                        ? `${LEVEL_CLASS[loading ? 0 : day.level]} hover:scale-[1.35] hover:ring-1 hover:ring-stone-900/30 dark:hover:ring-white/40`
                        : "bg-transparent"
                    }`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {hover && (
          <div
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-md bg-stone-900 px-2.5 py-1.5 text-xs whitespace-nowrap text-white shadow-lg dark:bg-stone-100 dark:text-stone-900"
            style={{ left: hover.x, top: hover.y - 6 }}
          >
            <span className="font-semibold">
              {hover.day.count === 0 ? "Tidak ada" : hover.day.count} kontribusi
            </span>{" "}
            <span className="opacity-70">· {fmt(hover.day.date)}</span>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-4 dark:border-white/5">
        <dl className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {[
            ["Streak saat ini", loading ? "—" : `${stats.currentStreak} hari`],
            ["Streak terpanjang", loading ? "—" : `${stats.longest} hari`],
            ["Hari aktif", loading ? "—" : `${stats.active} hari`],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs text-stone-500 dark:text-stone-400">{k}</dt>
              <dd className="mt-0.5 font-medium tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-stone-400">
          Sedikit
          {LEVEL_CLASS.map((c, i) => (
            <span key={i} className={`size-3 rounded-[3px] ${c}`} />
          ))}
          Banyak
        </div>
      </div>
    </div>
  );
}
