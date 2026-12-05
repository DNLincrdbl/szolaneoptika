"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { HOME } from "@/lib/content";
import { SITE } from "@/lib/site";
import OpenNow from "./OpenNow";

/** The hero's picture and words. Drawn twice: soft everywhere, and sharper inside the lenses. */
function Scene({ heading }: { heading?: boolean }) {
  const H = heading ? "h1" : "p";
  return (
    <div className="absolute inset-0">
      <Image src="/media/bolt-falak.webp" alt="" fill priority={!heading} sizes="100vw" className="object-cover opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--emerald-deep)_85%)]" />
      <div className="relative flex h-full flex-col items-center justify-center px-4 pb-[6vh] text-center">
        <H className="font-display text-paper">
          <span className="block font-sans text-sm font-medium text-gold-soft sm:text-base">Szolane Optika</span>
          <span className="sr-only"> – </span>
          <span className="mt-3 block text-[19vw] leading-[0.9] tracking-[-0.045em] sm:text-[9vw] lg:text-[7.6vw]">
            Éles<br className="sm:hidden" /> látás,
          </span>
          <span className="block text-[19vw] leading-[0.9] tracking-[-0.045em] sm:text-[9vw] lg:text-[7.6vw]">
            <span className="text-gold-soft">biztos</span>
            <br className="sm:hidden" /> választás.
          </span>
        </H>
      </div>
    </div>
  );
}

const r2 = (v: number) => Math.round(v * 100) / 100;

/** One eye of the trial frame: a ring with the 0–180° axis scale that turns as you scroll. */
function Eye({ cx, turn }: { cx: number; turn: MotionValue<number> }) {
  const marks = Array.from({ length: 37 });
  return (
    <g transform={`translate(${cx} 0)`}>
      {/* the cell body */}
      <circle r="190" fill="none" stroke="#1b1f1d" strokeWidth="26" />
      <circle r="203" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
      <circle r="177" fill="none" stroke="var(--gold)" strokeOpacity="0.5" strokeWidth="1" />
      {/* the turning scale */}
      <motion.g style={{ rotate: turn }}>
        {/* invisible full ring keeps the turning centre on the lens axis */}
        <circle r="200" fill="none" />
        {marks.map((_, i) => {
          const a = Math.PI + (i / 36) * Math.PI; // upper half, 0…180°
          const long = i % 3 === 0;
          return (
            <line
              key={i}
              x1={r2(Math.cos(a) * 180)}
              y1={r2(Math.sin(a) * 180)}
              x2={r2(Math.cos(a) * (long ? 196 : 190))}
              y2={r2(Math.sin(a) * (long ? 196 : 190))}
              stroke="var(--gold-soft)"
              strokeWidth={long ? 1.6 : 0.9}
            />
          );
        })}
        {[0, 30, 60, 90, 120, 150, 180].map((deg) => {
          const a = Math.PI + (deg / 180) * Math.PI;
          return (
            <text
              key={deg}
              x={r2(Math.cos(a) * 166)}
              y={r2(Math.sin(a) * 166)}
              fill="var(--gold-soft)"
              fontSize="13"
              textAnchor="middle"
              dominantBaseline="central"
              style={{ fontFamily: "var(--font-geist-mono)" }}
            >
              {deg}
            </text>
          );
        })}
      </motion.g>
      {/* the knob that turns the cell */}
      <rect x="-14" y="198" width="28" height="30" rx="5" fill="#1b1f1d" stroke="var(--gold)" strokeWidth="1" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={-9 + i * 4.5} y1="204" x2={-9 + i * 4.5} y2="222" stroke="var(--gold)" strokeOpacity="0.6" />
      ))}
    </g>
  );
}

const FRAME_W = 1240; // viewBox width of the frame drawing
const EYE_X = 300; // eye centres from the middle, in viewBox units
const EYE_R = 177; // clear aperture

/**
 * Homepage opening, built on the trial frame an optometrist puts on you. The shop and
 * the slogan sit out of focus. Scrolling turns the scales on both cells and the view
 * through the lenses sharpens while the dioptre counts down; then the frame comes
 * towards you, lifts away, and the whole page is in focus.
 */
export default function LensHero() {
  const section = useRef<HTMLElement>(null);
  const [box, setBox] = useState({ w: 1440, h: 900 });

  useEffect(() => {
    const measure = () => setBox({ w: window.innerWidth, h: window.innerHeight });
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  // the whole lens sequence plays in the first 65% of the pinned scroll; the rest holds the
  // finished, sharp hero on screen for a moment before the page moves on
  const p = useTransform(smooth, [0, 0.65], [0, 1]);

  // on phones the frame is wider than the screen (temples run off the edges) so the lenses are big enough to read through
  const frameW = Math.min(box.w * (box.w < 768 ? 1.22 : 0.62), 1100);
  const unit = frameW / FRAME_W;
  const cy = box.h * 0.46;

  const turn = useTransform(p, [0, 0.6], [0, 180]);
  const turnBack = useTransform(turn, (t) => -t);
  const insideBlur = useTransform(p, [0, 0.55], [9, 0]);
  const outsideBlur = useTransform(p, [0.55, 0.85], [16, 0]);
  const scale = useTransform(p, [0.55, 0.9], [1, 3.2]);
  const frameOpacity = useTransform(p, [0.72, 0.9], [1, 0]);
  const hintOpacity = useTransform(p, [0, 0.08], [1, 0]);
  const endOpacity = useTransform(p, [0.82, 0.95], [0, 1]);
  const endY = useTransform(p, [0.82, 0.95], [24, 0]);

  const r = useTransform(scale, (s) => EYE_R * unit * s);
  const lx = useTransform(scale, (s) => box.w / 2 - EYE_X * unit * s);
  const rx = useTransform(scale, (s) => box.w / 2 + EYE_X * unit * s);
  const mask = useMotionTemplate`radial-gradient(circle ${r}px at ${lx}px ${cy}px, #000 98%, transparent 100%), radial-gradient(circle ${r}px at ${rx}px ${cy}px, #000 98%, transparent 100%)`;
  const inFilter = useMotionTemplate`blur(${insideBlur}px)`;
  const outFilter = useMotionTemplate`blur(${outsideBlur}px)`;

  const [dioptre, setDioptre] = useState("−2,50");
  useMotionValueEvent(p, "change", (v) => {
    const d = -2.5 * (1 - Math.min(v / 0.55, 1));
    const q = Math.round(d * 4) / 4;
    setDioptre(q === 0 ? "0,00" : `−${Math.abs(q).toFixed(2).replace(".", ",")}`);
  });

  return (
    <section ref={section} className="relative h-[360svh] bg-emerald-deep">
      <div className="sticky top-0 h-[100svh] min-h-[36rem] overflow-hidden">
        {/* out of focus, everywhere */}
        <motion.div aria-hidden="true" style={{ filter: outFilter }} className="absolute -inset-4">
          <Scene />
        </motion.div>

        {/* through the lenses */}
        <motion.div style={{ maskImage: mask, WebkitMaskImage: mask }} className="absolute inset-0">
          <motion.div style={{ filter: inFilter }} className="absolute inset-0">
            <Scene heading />
          </motion.div>
        </motion.div>

        {/* the trial frame */}
        <motion.svg
          aria-hidden="true"
          viewBox={`${-FRAME_W / 2} -260 ${FRAME_W} 520`}
          style={{ width: frameW, scale, opacity: frameOpacity, left: box.w / 2 - frameW / 2, top: cy - (frameW * 520) / FRAME_W / 2 }}
          className="pointer-events-none absolute h-auto overflow-visible"
        >
          {/* bridge and nose rest */}
          <path d="M-110 -40 C -60 -80, 60 -80, 110 -40" fill="none" stroke="#1b1f1d" strokeWidth="18" strokeLinecap="round" />
          <path d="M-110 -40 C -60 -80, 60 -80, 110 -40" fill="none" stroke="var(--gold)" strokeOpacity="0.5" strokeWidth="1" />
          <path d="M-46 40 C -30 120, 30 120, 46 40" fill="none" stroke="#1b1f1d" strokeWidth="10" strokeLinecap="round" />
          {/* temples */}
          <path d={`M${-EYE_X - 200} -10 H${-FRAME_W / 2 + 10}`} stroke="#1b1f1d" strokeWidth="14" strokeLinecap="round" />
          <path d={`M${EYE_X + 200} -10 H${FRAME_W / 2 - 10}`} stroke="#1b1f1d" strokeWidth="14" strokeLinecap="round" />
          <Eye cx={-EYE_X} turn={turn} />
          <Eye cx={EYE_X} turn={turnBack} />
        </motion.svg>

        {/* the reading, under the bridge */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: frameOpacity, top: cy + (EYE_R + 70) * unit }}
          className="absolute inset-x-0 text-center font-mono text-xs text-gold-soft tabular-nums sm:text-sm"
        >
          {dioptre} D
        </motion.div>

        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-3 text-sm text-paper/70"
        >
          <span>Görgessen, és élesre állítjuk</span>
          <span className="h-10 w-px origin-top animate-pulse bg-gold/70" />
        </motion.div>

        <motion.div style={{ opacity: endOpacity, y: endY }} className="absolute inset-x-0 bottom-0">
          <Lead />
        </motion.div>
      </div>
    </section>
  );
}

function Lead() {
  return (
    <div className="absolute inset-x-0 bottom-0 z-10">
      <div className="mx-auto grid max-w-[90rem] gap-6 px-5 pb-8 sm:px-8 md:grid-cols-[minmax(0,34rem)_1fr] md:items-end md:pb-12 lg:px-12">
        <p className="hidden max-w-xl text-base leading-relaxed text-paper/85 sm:block">{HOME.lead}</p>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:justify-end">
          <OpenNow tone="dark" />
          <a
            href={SITE.phones[0].href}
            className="rounded-full bg-gold px-6 py-3.5 text-sm font-medium text-emerald-deep transition-colors duration-500 hover:bg-gold-soft"
          >
            Időpontot foglalok
          </a>
          <Link
            href="/szemvizsgalat"
            className="rounded-full border border-paper/30 px-6 py-3.5 text-sm text-paper transition-colors duration-500 hover:border-paper hover:bg-paper hover:text-emerald-deep"
          >
            A szemvizsgálatról
          </Link>
        </div>
      </div>
    </div>
  );
}
