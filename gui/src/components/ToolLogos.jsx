import {
  siD3,
  siExpo,
  siFigma,
  siFirebase,
  siLaravel,
  siNextdotjs,
  siPhp,
  siPostgresql,
  siReact,
  siSupabase,
  siTypescript,
} from "simple-icons";

const ICONS = {
  React: siReact,
  "React Native": siReact,
  TypeScript: siTypescript,
  Supabase: siSupabase,
  Expo: siExpo,
  Firebase: siFirebase,
  Figma: siFigma,
  Laravel: siLaravel,
  PHP: siPhp,
  "Next.js": siNextdotjs,
  "D3.js": siD3,
  PostgreSQL: siPostgresql,
};

// Near-black brand marks (Next.js, Expo) would vanish in dark mode, so they inherit text color.
const isDark = (hex) => {
  const n = parseInt(hex, 16);
  return ((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 < 60;
};

export default function ToolLogos({ tools }) {
  return (
    <ul aria-label="Tools yang digunakan" className="flex flex-wrap items-center gap-2">
      {tools.map((name) => {
        const icon = ICONS[name];
        if (!icon) return null;
        return (
          <li
            key={name}
            title={name}
            className="grid size-8 place-items-center rounded-lg bg-stone-100 dark:bg-white/[0.06]"
          >
            <svg
              role="img"
              aria-label={name}
              viewBox="0 0 24 24"
              className={`size-4 ${isDark(icon.hex) ? "fill-stone-900 dark:fill-white" : ""}`}
              style={isDark(icon.hex) ? undefined : { fill: `#${icon.hex}` }}
            >
              <path d={icon.path} />
            </svg>
          </li>
        );
      })}
    </ul>
  );
}
