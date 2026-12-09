"use client";

import { useEffect, useId, useRef, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SITE } from "@/lib/site";
import OpenNow from "../OpenNow";

/* ---------- The frames ---------- */

/**
 * One lens, described by numbers so any frame can turn into any other:
 * size, a radius for each corner (outer = away from the nose), how far the outer top corner
 * lifts (a cat-eye), how thick the rim is, how dark the glass is and whether a brow bar runs across.
 */
type Shape = { label: string; w: number; h: number; tO: number; tI: number; bO: number; bI: number; lift: number; rim: number; tint: number; brow: number };

const SHAPES: Shape[] = [
  { label: "Kerek fémkeret", w: 300, h: 300, tO: 150, tI: 150, bO: 150, bI: 150, lift: 0, rim: 5, tint: 0, brow: 0 },
  { label: "Pilóta napszemüveg", w: 330, h: 280, tO: 80, tI: 46, bO: 140, bI: 118, lift: 0, rim: 4, tint: 1, brow: 1 },
  { label: "Wayfarer napszemüveg", w: 330, h: 238, tO: 26, tI: 44, bO: 108, bI: 80, lift: 20, rim: 17, tint: 1, brow: 0 },
  { label: "Macskaszem acetátkeret", w: 342, h: 226, tO: 18, tI: 96, bO: 112, bI: 98, lift: 56, rim: 12, tint: 0, brow: 0 },
  { label: "Szögletes acetátkeret", w: 340, h: 218, tO: 34, tI: 34, bO: 34, bI: 34, lift: 0, rim: 11, tint: 0, brow: 0 },
];
const KEYS = ["w", "h", "tO", "tI", "bO", "bI", "lift", "rim", "tint", "brow"] as const;
type Num = Pick<Shape, (typeof KEYS)[number]>;

const K = 0.5523; // circle by cubic beziers

/** A lens outline around (cx, cy). `side` is 1 for the right lens, -1 for the left (mirrored). */
function lensPath(s: Num, cx: number, cy: number, side: 1 | -1) {
  const r = (v: number) => Math.min(v, s.w / 2, s.h / 2);
  const [tO, tI, bO, bI] = [r(s.tO), r(s.tI), r(s.bO), r(s.bI)];
  const X = (x: number) => (cx + side * x).toFixed(1);
  const Y = (y: number) => (cy + y).toFixed(1);
  const L = -s.w / 2; // inner edge, by the nose
  const R = s.w / 2; // outer edge
  const T = -s.h / 2;
  const B = s.h / 2;
  const TR = T - s.lift; // the outer top corner, raised for a cat-eye
  return [
    `M${X(L + tI)} ${Y(T)}`,
    `L${X(R - tO)} ${Y(TR)}`,
    `C${X(R - tO + tO * K)} ${Y(TR)} ${X(R)} ${Y(TR + tO - tO * K)} ${X(R)} ${Y(TR + tO)}`,
    `L${X(R)} ${Y(B - bO)}`,
    `C${X(R)} ${Y(B - bO + bO * K)} ${X(R - bO + bO * K)} ${Y(B)} ${X(R - bO)} ${Y(B)}`,
    `L${X(L + bI)} ${Y(B)}`,
    `C${X(L + bI - bI * K)} ${Y(B)} ${X(L)} ${Y(B - bI + bI * K)} ${X(L)} ${Y(B - bI)}`,
    `L${X(L)} ${Y(T + tI)}`,
    `C${X(L)} ${Y(T + tI - tI * K)} ${X(L + tI - tI * K)} ${Y(T)} ${X(L + tI)} ${Y(T)}Z`,
  ].join(" ");
}

const ease = (t: number) => t * t * (3 - 2 * t);
const MORPH_END = 0.8; // after this the frame holds, and the whole line comes into focus

/** The shape at scroll progress p: each frame holds for a while, then flows into the next. */
function shapeAt(p: number): Num & { index: number } {
  const t = (Math.min(p, MORPH_END) / MORPH_END) * (SHAPES.length - 1);
  const i = Math.min(Math.floor(t), SHAPES.length - 2);
  const local = ease(Math.min(1, Math.max(0, (t - i - 0.35) / 0.65)));
  const a = SHAPES[i];
  const b = SHAPES[i + 1];
  const out = {} as Num;
  for (const k of KEYS) out[k] = a[k] + (b[k] - a[k]) * local;
  return { ...out, index: local > 0.5 ? i + 1 : i };
}

/* ---------- Layout: a wide stage and a tall one for phones ---------- */

const WIDE = { vw: 1600, vh: 900, cx: 800, cy: 430, scale: 1, gap: 84, lines: ["Optika és szemészet", "Tápiószelén."], size: 132, base: [418, 556] };
const TALL = { vw: 640, vh: 1000, cx: 320, cy: 450, scale: 0.72, gap: 40, lines: ["Optika és", "szemészet", "Tápiószelén."], size: 92, base: [372, 470, 568] };
type Stage = typeof WIDE;

function useStage(): Stage {
  const [tall, setTall] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(max-width: 639px)");
    const read = () => setTall(mq.matches);
    read();
    mq.addEventListener("change", read);
    return () => mq.removeEventListener("change", read);
  }, []);
  return tall ? TALL : WIDE;
}

/** The headline, set in the stage's own lines, like a line on a reading chart. */
function Words({ stage, fill }: { stage: Stage; fill: string }) {
  return (
    <text textAnchor="middle" fontFamily="var(--font-sans-face), sans-serif" fontWeight={700} fontSize={stage.size} letterSpacing="-0.045em" fill={fill}>
      {stage.lines.map((line, i) => (
        <tspan key={line} x={stage.cx} y={stage.base[i]}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

const PAPER = "#ffffff";
const SHADE = "#04130e";
const GOLD = "#c5a25b";

/** How the small things arrive after the frame is on: a short rise, once. */
function arrive(still: boolean | null, delay: number) {
  return still ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const } };
}

/* ---------- The scene ---------- */

/**
 * The homepage opens the way an eye test does: a line of type, out of focus, and a frame held
 * up to it. Flat colours only: green ground, white type, a gold frame. Through the lenses the
 * words are sharp. Scrolling turns the frame from round to
 * aviator, wayfarer, cat-eye and rectangle, and at the end the whole line comes into focus.
 *
 * On first load it plays the moment of putting glasses on: the line swims in out of focus, the
 * gold frame draws itself, then the words behind the lenses snap sharp and the buttons arrive.
 */
export default function FrameHero() {
  const section = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const fixed = useMotionValue(0);
  const p = still ? fixed : scrollYProgress;
  const stage = useStage();
  const id = useId().replace(/:/g, "");

  // the opening, 0 → 1 once on load; each part takes its own slice of it
  const intro = useMotionValue(0);
  useEffect(() => {
    if (still) {
      intro.set(1);
      return;
    }
    const run = animate(intro, 1, { duration: 2.1, delay: 0.2, ease: "linear" });
    return () => run.stop();
  }, [intro, still]);
  const slice = (a: number, b: number) => (k: number) => ease(Math.min(1, Math.max(0, (k - a) / (b - a))));
  const textIn = useTransform(intro, slice(0, 0.3));
  const draw = useTransform(intro, slice(0.12, 0.62));
  const drawSeen = useTransform(draw, (d) => Math.min(1, d * 10));
  const focusIn = useTransform(intro, slice(0.58, 0.9));
  const focusBlur = useTransform(focusIn, (f) => (1 - f) * 12);

  const [index, setIndex] = useState(0);
  useMotionValueEvent(p, "change", (v) => {
    const i = shapeAt(v).index;
    if (i !== index) setIndex(i);
  });

  const geo = (v: number) => {
    const s = shapeAt(v);
    const k = stage.scale;
    const sc: Num = { ...s, w: s.w * k, h: s.h * k, tO: s.tO * k, tI: s.tI * k, bO: s.bO * k, bI: s.bI * k, lift: s.lift * k, rim: s.rim * k };
    const off = stage.gap / 2 + sc.w / 2;
    return { s: sc, lx: stage.cx - off, rx: stage.cx + off };
  };
  const left = useTransform(p, (v) => {
    const g = geo(v);
    return lensPath(g.s, g.lx, stage.cy, -1);
  });
  const right = useTransform(p, (v) => {
    const g = geo(v);
    return lensPath(g.s, g.rx, stage.cy, 1);
  });
  const rim = useTransform(p, (v) => geo(v).s.rim);
  const tint = useTransform(p, (v) => geo(v).s.tint);
  const brow = useTransform(p, (v) => geo(v).s.brow);
  const bridge = useTransform(p, (v) => {
    const g = geo(v);
    const y = stage.cy - g.s.h * 0.2;
    const a = stage.cx - stage.gap / 2 - 2;
    const b = stage.cx + stage.gap / 2 + 2;
    return `M${a} ${y} C${a + stage.gap * 0.25} ${y - g.s.h * 0.16} ${b - stage.gap * 0.25} ${y - g.s.h * 0.16} ${b} ${y}`;
  });
  const browBar = useTransform(p, (v) => {
    const g = geo(v);
    const y = stage.cy - g.s.h / 2 + g.s.rim;
    return `M${g.lx - g.s.w * 0.12} ${y} L${g.rx + g.s.w * 0.12} ${y}`;
  });
  const hinges = useTransform(p, (v) => {
    const g = geo(v);
    const y = stage.cy - g.s.h * 0.32 - g.s.lift * 0.6;
    const l = g.lx - g.s.w / 2;
    const r = g.rx + g.s.w / 2;
    const t = 34 * stage.scale;
    return `M${l} ${y} L${l - t} ${y} M${r} ${y} L${r + t} ${y}`;
  });

  // the blur around the lenses, and how the whole line comes into focus at the end
  const scrollBlur = useTransform(p, [0, MORPH_END, 0.94], [12, 12, 0]);
  const scrollHaze = useTransform(p, [0, MORPH_END, 0.94], [0.5, 0.5, 1]);
  const blur = useTransform([scrollBlur, textIn], ([b, t]: number[]) => b + (1 - t) * 26);
  const haze = useTransform([scrollHaze, textIn], ([h, t]: number[]) => h * t);

  return (
    <section ref={section} aria-labelledby="hero-title" className="relative h-[400svh]">
      <h1 id="hero-title" className="sr-only">
        Szolane Optika: optika és szemészet Tápiószelén
      </h1>
      <div className="sticky top-[68px] h-[calc(100svh-68px)] p-2 sm:p-3">
        <div className="relative h-full overflow-hidden rounded-[28px] bg-emerald text-paper">
          <svg aria-hidden="true" viewBox={`0 0 ${stage.vw} ${stage.vh}`} preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full">
            <defs>
              <filter id={`${id}-blur`} x="-20%" y="-50%" width="140%" height="200%">
                <motion.feGaussianBlur stdDeviation={blur} />
              </filter>
              <filter id={`${id}-focus`} x="-20%" y="-50%" width="140%" height="200%">
                <motion.feGaussianBlur stdDeviation={focusBlur} />
              </filter>
              <clipPath id={`${id}-lens`}>
                <motion.path d={left} />
                <motion.path d={right} />
              </clipPath>
            </defs>

            {/* the line as the eye sees it without glasses */}
            <motion.g filter={`url(#${id}-blur)`} style={{ opacity: haze }}>
              <Words stage={stage} fill={PAPER} />
            </motion.g>

            {/* and through the lenses: sharp, and a shade darker behind a sun lens */}
            <g clipPath={`url(#${id}-lens)`}>
              <motion.rect x="0" y="0" width={stage.vw} height={stage.vh} fill={SHADE} style={{ opacity: useTransform([tint, drawSeen], ([t, d]: number[]) => t * 0.55 * d) }} />
              <motion.g filter={`url(#${id}-focus)`} style={{ opacity: focusIn }}>
                <Words stage={stage} fill={PAPER} />
              </motion.g>
            </g>

            {/* the frame, one flat colour */}
            <g fill="none" stroke={GOLD} strokeLinecap="round" strokeLinejoin="round">
              <motion.path d={left} strokeWidth={rim} style={{ pathLength: draw, opacity: drawSeen }} />
              <motion.path d={right} strokeWidth={rim} style={{ pathLength: draw, opacity: drawSeen }} />
              <motion.path d={bridge} strokeWidth={useTransform(rim, (r) => Math.max(4, r * 0.7))} style={{ pathLength: draw, opacity: drawSeen }} />
              <motion.path d={browBar} strokeWidth={3.5} style={{ opacity: useTransform([brow, draw], ([b, d]: number[]) => b * d) }} />
              <motion.path d={hinges} strokeWidth={useTransform(rim, (r) => Math.max(6, r * 0.9))} style={{ pathLength: draw, opacity: drawSeen }} />
            </g>
          </svg>

          <motion.div className="absolute top-0 right-0 p-5 sm:p-8" {...arrive(still, 1.7)}>
            <OpenNow tone="dark" />
          </motion.div>

          {/* which frame this is, like the caption under a line on the chart */}
          <motion.p className="absolute inset-x-0 bottom-32 text-center text-[15px] text-paper/55 sm:bottom-[16%]" aria-hidden="true" {...arrive(still, 1.9)}>
            {SHAPES[index].label}
          </motion.p>

          {/* bottom row: what the shop is, and the two ways in */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-8">
            <motion.p className="hidden max-w-sm text-[15px] leading-relaxed text-paper/65 md:block" {...arrive(still, 1.8)}>
              Szemvizsgálat, szemüveg, napszemüveg és kontaktlencse egy helyen. Havonta szemész szakorvos is rendel nálunk.
            </motion.p>
            <motion.div className="flex gap-3" {...arrive(still, 1.95)}>
              <a href={SITE.phones[0].href} className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-gold px-6 text-[15px] font-semibold text-emerald-deep transition-colors hover:bg-gold-soft sm:flex-none">
                Időpontfoglalás
              </a>
              <a href="#szolgaltatasok" className="inline-flex h-12 flex-1 items-center justify-center rounded-full border border-paper/25 px-6 text-[15px] font-semibold transition-colors hover:bg-paper/10 sm:flex-none">
                Szolgáltatások
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
