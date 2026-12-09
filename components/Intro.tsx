"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { animate, motion, useMotionTemplate, useMotionValue, useTransform, type MotionValue } from "motion/react";

const KEY = "szolane-intro";
const EASE = [0.22, 1, 0.36, 1] as const;
const r2 = (v: number) => Math.round(v * 100) / 100;

const TICKS = Array.from({ length: 60 }, (_, i) => i);

/** One trial-lens ring: the rim draws itself while the scale turns into place. */
function Ring({ x, y, size, draw, scale, opacity }: { x: number; y: number; size: number; draw: MotionValue<number>; scale: MotionValue<number>; opacity: MotionValue<number> }) {
  const turn = useTransform(draw, [0, 1], [-40, 0]);
  return (
    <motion.svg viewBox="-110 -110 220 220" className="absolute" style={{ left: x - size * 1.1, top: y - size * 1.1, width: size * 2.2, height: size * 2.2, scale, opacity }}>
      <motion.circle r="100" fill="none" stroke="var(--gold)" strokeWidth="2.2" style={{ pathLength: draw, rotate: -90 }} />
      <motion.g style={{ opacity: draw, rotate: turn }}>
        {TICKS.map((i) => {
          const a = (i / TICKS.length) * Math.PI * 2;
          const long = i % 5 === 0;
          return (
            <line
              key={i}
              x1={r2(Math.cos(a) * 88)}
              y1={r2(Math.sin(a) * 88)}
              x2={r2(Math.cos(a) * (long ? 96 : 92))}
              y2={r2(Math.sin(a) * (long ? 96 : 92))}
              stroke="var(--gold-soft)"
              strokeOpacity={long ? 0.9 : 0.45}
              strokeWidth={long ? 1.4 : 0.8}
            />
          );
        })}
      </motion.g>
    </motion.svg>
  );
}

/**
 * Runs before the page on the first visit of a session: written into the HTML by the server, and
 * hidden by the inline script in the layout before it is ever painted if it has played already
 * or the visitor prefers less motion. Two trial-lens rings draw themselves, the logo comes into
 * focus while the dioptre counts down, then the lenses open and the page is seen through them.
 * A click anywhere skips to the opening.
 */
export default function Intro() {
  const [gone, setGone] = useState(false);
  const [view, setView] = useState({ w: 1440, h: 900 });

  const draw = useMotionValue(0);
  const focus = useMotionValue(0);
  const open = useMotionValue(0);

  // where the two lenses sit, and how far they must open to uncover the whole screen
  const ring = Math.min(Math.max(Math.min(view.w, view.h) * 0.11, 46), 110);
  const cx1 = view.w / 2 - ring * 1.32;
  const cx2 = view.w / 2 + ring * 1.32;
  const cy = view.h / 2 - ring * 0.55;
  const far = Math.hypot(view.w, view.h);

  const hole = useTransform(open, (v) => v * far);
  const mask = useMotionTemplate`radial-gradient(circle ${hole}px at ${cx1}px ${cy}px, transparent 99%, #000 100%), radial-gradient(circle ${hole}px at ${cx2}px ${cy}px, transparent 99%, #000 100%)`;
  const ringsScale = useTransform(open, [0, 1], [1, 9]);
  const ringsOpacity = useTransform(open, [0, 0.25], [1, 0]);
  const logoBlur = useTransform(focus, [0, 1], [14, 0]);
  const logoFilter = useMotionTemplate`blur(${logoBlur}px)`;
  const logoOpacity = useTransform(focus, [0, 0.4], [0, 1]);
  const lowerOpacity = useTransform(open, [0, 0.15], [1, 0]);
  const dioptre = useTransform(focus, (v) => {
    const q = Math.round(-2.5 * (1 - v) * 4) / 4;
    return q === 0 ? "0,00" : `−${Math.abs(q).toFixed(2).replace(".", ",")}`;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "play") {
      // the inline script has hidden it already; just take it out of the page
      const t = setTimeout(() => setGone(true), 0);
      return () => clearTimeout(t);
    }
    const measure = () => setView({ w: window.innerWidth, h: window.innerHeight });
    measure();
    window.addEventListener("resize", measure);

    const finish = () => {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
      root.dataset.intro = "done";
      setGone(true);
    };
    const reveal = () => animate(open, 1, { duration: 1.1, ease: [0.65, 0, 0.35, 1] }).then(finish);

    const runs = [
      animate(draw, 1, { duration: 1.1, ease: EASE, delay: 0.15 }),
      animate(focus, 1, { duration: 1.3, ease: [0.45, 0, 0.2, 1], delay: 0.55 }),
    ];
    let opening: ReturnType<typeof animate> | undefined;
    const t = setTimeout(() => {
      opening = animate(open, 1, { duration: 1.1, ease: [0.65, 0, 0.35, 1] });
      opening.then(finish);
    }, 2050);

    const skip = () => {
      clearTimeout(t);
      runs.forEach((r) => r.complete());
      if (!opening) reveal();
    };
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });

    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, [draw, focus, open]);

  if (gone) return null;

  return (
    <motion.div id="intro" aria-hidden="true" style={{ maskImage: mask, WebkitMaskImage: mask, maskComposite: "intersect", WebkitMaskComposite: "source-in" }} className="fixed inset-0 z-[100] bg-emerald-deep">
      <Ring x={cx1} y={cy} size={ring} draw={draw} scale={ringsScale} opacity={ringsOpacity} />
      <Ring x={cx2} y={cy} size={ring} draw={draw} scale={ringsScale} opacity={ringsOpacity} />
      {/* the bridge between them */}
      <motion.svg viewBox="0 0 100 40" className="absolute" style={{ left: view.w / 2 - ring * 0.3, top: cy - ring * 0.62, width: ring * 0.6, opacity: ringsOpacity }}>
        <motion.path d="M4 30 C 30 6, 70 6, 96 30" fill="none" stroke="var(--gold)" strokeWidth="5" strokeLinecap="round" style={{ pathLength: draw }} />
      </motion.svg>

      <motion.div className="absolute inset-x-0 flex flex-col items-center gap-6" style={{ top: cy + ring * 1.55, opacity: lowerOpacity }}>
        <motion.div style={{ filter: logoFilter, opacity: logoOpacity }}>
          <Image src="/brand/logo-white.png" alt="" width={1023} height={616} priority className="h-16 w-auto sm:h-20" />
        </motion.div>
        <span className="flex items-baseline gap-2 rounded-full border border-gold/30 px-3.5 py-1.5 font-mono text-xs text-gold-soft tabular-nums sm:text-sm">
          <span className="text-[10px] text-paper/50 sm:text-xs">SPH</span>
          <motion.span>{dioptre}</motion.span> D
        </span>
      </motion.div>
    </motion.div>
  );
}
