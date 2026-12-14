import { useEffect, useRef } from "react";

const GAP = 96;

// Low-poly triangle mesh that drifts slowly and lights up around the cursor.
export default function GeometricBackground({ dark }) {
  const canvasRef = useRef(null);
  const darkRef = useRef(dark);
  const drawRef = useRef(null);

  useEffect(() => {
    darkRef.current = dark;
    drawRef.current?.(performance.now());
  }, [dark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -9999, y: -9999 };
    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let pts = [];
    let accents = [];
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 2;
      rows = Math.ceil(h / GAP) + 2;
      pts = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          pts.push({
            bx: (c - 1) * GAP + (Math.random() - 0.5) * GAP * 0.5,
            by: (r - 1) * GAP + (Math.random() - 0.5) * GAP * 0.5,
            phase: Math.random() * Math.PI * 2,
            amp: 5 + Math.random() * 9,
            x: 0,
            y: 0,
          });
        }
      }
      // A sparse, stable patchwork of tinted triangles.
      accents = Array.from({ length: (rows - 1) * (cols - 1) * 2 }, () =>
        Math.random() < 0.09 ? 0.35 + Math.random() * 0.65 : 0,
      );
    };

    const draw = (t) => {
      const isDark = darkRef.current;
      const line = isDark ? "255,255,255" : "28,25,23";
      const accent = isDark ? "52,211,153" : "16,185,129";
      ctx.clearRect(0, 0, w, h);

      for (const p of pts) {
        let x = p.bx + (reduce ? 0 : Math.cos(t * 0.00035 + p.phase) * p.amp);
        let y = p.by + (reduce ? 0 : Math.sin(t * 0.00045 + p.phase) * p.amp);
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (!reduce && d < 200 && d > 0) {
          const f = (1 - d / 200) * 22;
          x += (dx / d) * f;
          y += (dy / d) * f;
        }
        p.x = x;
        p.y = y;
      }

      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(${line},${isDark ? 0.07 : 0.08})`;
      let i = 0;
      for (let r = 0; r < rows - 1; r++) {
        for (let c = 0; c < cols - 1; c++) {
          const a = pts[r * cols + c];
          const b = pts[r * cols + c + 1];
          const d = pts[(r + 1) * cols + c];
          const e = pts[(r + 1) * cols + c + 1];
          const tris =
            (r + c) % 2
              ? [
                  [a, b, e],
                  [a, e, d],
                ]
              : [
                  [a, b, d],
                  [b, e, d],
                ];
          for (const [p1, p2, p3] of tris) {
            const cx = (p1.x + p2.x + p3.x) / 3;
            const cy = (p1.y + p2.y + p3.y) / 3;
            const near = Math.max(0, 1 - Math.hypot(cx - mouse.x, cy - mouse.y) / 260);
            const alpha = accents[i] * (isDark ? 0.1 : 0.12) + near * near * (isDark ? 0.32 : 0.28);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.lineTo(p3.x, p3.y);
            ctx.closePath();
            if (alpha > 0.005) {
              ctx.fillStyle = `rgba(${accent},${alpha})`;
              ctx.fill();
            }
            ctx.stroke();
            i++;
          }
        }
      }

      ctx.fillStyle = `rgba(${line},${isDark ? 0.18 : 0.2})`;
      for (const p of pts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    drawRef.current = draw;
    const loop = (t) => {
      // Skip work once the hero has scrolled out of view.
      if (window.scrollY < h) draw(t);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const onResize = () => {
      resize();
      draw(performance.now());
    };

    resize();
    window.addEventListener("resize", onResize);
    if (reduce) {
      draw(0);
    } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      drawRef.current = null;
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[880px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_50%,transparent)]"
    >
      <canvas ref={canvasRef} className="size-full" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_20%,var(--color-stone-50)_85%)] dark:bg-[radial-gradient(ellipse_at_50%_35%,transparent_20%,#0b0d10_85%)]" />
    </div>
  );
}
