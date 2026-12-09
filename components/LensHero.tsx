"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { SITE } from "@/lib/site";

/** The shop, in turn: frame walls, the sunglasses stand, the examination room. */
const SLIDES = [
  "/media/bolt-falak.webp",
  "/media/keretfal-1.webp",
  "/media/bolt-vizsgalo.webp",
  "/media/keretfal-3.webp",
  "/media/bolt-napszemuveg-allvany.webp",
  "/media/keretfal-4.webp",
];
const SLIDE_MS = 6000;

/** The hero's picture and words. Drawn twice: soft everywhere, and sharper inside the lenses. */
function Scene({ text, h1, still, slide, prev }: { text?: boolean; h1?: boolean; still?: boolean; slide: number; prev: number }) {
  const H = h1 ? "h1" : "p";
  return (
    <div className="absolute inset-0 isolate">
      {SLIDES.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={i === 0 && !text && !still}
          sizes="100vw"
          // the new photo fades in on top of the one before, which stays put underneath, so the
          // light never dips; both keep drifting slowly closer. The rest wait, a little zoomed in.
          // the soft copies hold still, so their blur is drawn once per photo, not on every frame
          className={`object-cover transition-[opacity,scale] ${
            still
              ? i === slide
                ? "z-[2] scale-[1.03] opacity-100 duration-[2400ms] ease-[cubic-bezier(0.45,0,0.55,1)]"
                : i === prev
                  ? "z-[1] scale-[1.03] opacity-100 duration-0"
                  : "z-0 scale-[1.03] opacity-0 duration-0"
              : i === slide
                ? "z-[2] scale-100 opacity-100 duration-[2400ms,9000ms] ease-[cubic-bezier(0.45,0,0.55,1),linear]"
                : i === prev
                  ? "z-[1] scale-100 opacity-100 duration-[0ms,9000ms] ease-linear"
                  : "z-0 scale-[1.06] opacity-0 duration-0"
          }`}
        />
      ))}
      {/* the photos sit under the green; one dim layer keeps every crossfade the same brightness */}
      <div className="absolute inset-0 z-[3] bg-emerald-deep/60" />
      <div className="absolute inset-0 z-[3] bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--emerald-deep)_85%)]" />
      {text && <div aria-hidden={h1 ? undefined : true} className="relative z-[4] flex h-full flex-col items-center justify-center px-4 pb-[6vh] text-center">
        <H className="font-display text-paper">
          <span className="sr-only">Szolane Optika – </span>
          <span className="block text-[18vw] leading-[0.9] tracking-[-0.045em] sm:text-[9vw] lg:text-[7.6vw]">
            Mert
            <br className="sm:hidden" /> nálunk
          </span>
          <span className="block text-[18vw] leading-[0.9] tracking-[-0.045em] sm:text-[9vw] lg:text-[7.6vw]">
            a látása
            <br className="sm:hidden" />{" "}
            <span className="text-gold-soft">számít.</span>
          </span>
        </H>
      </div>}
    </div>
  );
}

const r2 = (v: number) => Math.round(v * 100) / 100;
/** A point on a circle at a TABO angle: 0° on the right, 90° at the top, counter-clockwise. */
const pt = (a: number, r: number) =>
  `${r2(Math.cos((a * Math.PI) / 180) * r)} ${r2(-Math.sin((a * Math.PI) / 180) * r)}`;
const arc = (r: number, from: number, to: number) =>
  `M${pt(from, r)} A${r} ${r} 0 0 0 ${pt(to, r)}`;

const RING_IN = 177; // clear aperture
const RING_OUT = 205;
const RING_MID = (RING_IN + RING_OUT) / 2;

/** Gradients and the shadow the frame drawing shares. */
function Defs() {
  return (
    <defs>
      <linearGradient id="lh-metal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#434a46" />
        <stop offset="0.35" stopColor="#222825" />
        <stop offset="1" stopColor="#0b0e0c" />
      </linearGradient>
      <radialGradient id="lh-glass">
        <stop offset="0.8" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.45" />
      </radialGradient>
      <linearGradient id="lh-sheen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <filter id="lh-shadow" x="-10%" y="-20%" width="120%" height="150%">
        <feDropShadow
          dx="0"
          dy="16"
          stdDeviation="16"
          floodColor="#000"
          floodOpacity="0.5"
        />
      </filter>
    </defs>
  );
}

/** The trial lens itself: darker towards the rim where the glass is thick, with a reflection. */
function Glass({ cx }: { cx: number }) {
  return (
    <g transform={`translate(${cx} 0)`}>
      <circle r={RING_IN} fill="url(#lh-glass)" />
      <path
        d={arc(RING_IN - 16, 112, 162)}
        fill="none"
        stroke="url(#lh-sheen)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d={arc(RING_IN - 16, 300, 322)}
        fill="none"
        stroke="#fff"
        strokeOpacity="0.1"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>
  );
}

/**
 * One cell of the trial frame. The 0–180° TABO scale is printed on the ring and stays put;
 * the lens with its axis marks turns inside it as you scroll, the way an optometrist sets a cylinder.
 */
function Cell({ cx }: { cx: number }) {
  const ticks = Array.from({ length: 37 }, (_, i) => i * 5);
  return (
    <g transform={`translate(${cx} 0)`}>
      <circle
        r={RING_MID}
        fill="none"
        stroke="url(#lh-metal)"
        strokeWidth={RING_OUT - RING_IN}
      />
      <circle
        r={RING_OUT - 0.5}
        fill="none"
        stroke="#fff"
        strokeOpacity="0.14"
      />
      <circle
        r={RING_IN + 0.5}
        fill="none"
        stroke="var(--gold)"
        strokeOpacity="0.6"
      />

      {/* the fixed scale on the upper half */}
      {ticks.map((a) => {
        const long = a % 15 === 0;
        return (
          <path
            key={a}
            d={`M${pt(a, RING_OUT - 3)} L${pt(a, RING_OUT - (long ? 10 : 6))}`}
            stroke="var(--gold-soft)"
            strokeOpacity={long ? 0.95 : 0.55}
            strokeWidth={long ? 1.4 : 0.8}
          />
        );
      })}
      {[0, 30, 60, 90, 120, 150, 180].map((a) => {
        // 0 and 180 sit just above the level tick so the figure does not read as a minus sign
        const [x, y] = pt(
          a === 0 ? 6 : a === 180 ? 174 : a,
          RING_IN + 10,
        ).split(" ");
        return (
          <text
            key={a}
            x={x}
            y={y}
            fill="var(--gold-soft)"
            fontSize="11"
            textAnchor="middle"
            dominantBaseline="central"
            style={{ fontFamily: "var(--font-geist-mono)" }}
          >
            {a}
          </text>
        );
      })}

      {/* screws holding the ring */}
      {[218, 322].map((a) => {
        const [x, y] = pt(a, RING_MID).split(" ");
        return (
          <g key={a} transform={`translate(${x} ${y})`}>
            <circle
              r="4"
              fill="#0b0e0c"
              stroke="var(--gold)"
              strokeOpacity="0.45"
            />
            <path d="M-2.4 0 H2.4" stroke="var(--gold)" strokeOpacity="0.6" />
          </g>
        );
      })}


      {/* the knurled wheel that turns the lens */}
      <g transform={`translate(0 ${RING_OUT - 4})`}>
        <rect
          x="-17"
          y="0"
          width="34"
          height="26"
          rx="7"
          fill="url(#lh-metal)"
          stroke="var(--gold)"
          strokeOpacity="0.5"
        />
        {Array.from({ length: 6 }).map((_, i) => (
          <path
            key={i}
            d={`M${-10 + i * 4} 6 V20`}
            stroke="var(--gold)"
            strokeOpacity="0.5"
          />
        ))}
      </g>
    </g>
  );
}

/** The turning lens: index marks at both ends of its axis. Kept outside the drop shadow, so turning it repaints little. */
function Marks({ cx, axis }: { cx: number; axis: MotionValue<number> }) {
  return (
    <g transform={`translate(${cx} 0)`}>
      <motion.g style={{ rotate: axis }}>
        <circle r={RING_IN} fill="none" />
        {[0, 180].map((a) => (
          <g key={a} transform={`rotate(${-a})`}>
            <path d={`M${RING_IN - 2} 0 l-11 -5 v10 z`} fill="var(--gold)" />
            <path
              d={`M${RING_IN - 18} 0 H${RING_IN - 60}`}
              stroke="var(--gold-soft)"
              strokeOpacity="0.45"
              strokeDasharray="2 5"
            />
          </g>
        ))}
      </motion.g>
    </g>
  );
}

/** Top bar with the pupil-distance ruler, the hanging nose rest, hinges and temples. */
function Chassis() {
  const ruler = Array.from({ length: 41 }, (_, i) => -80 + i * 4);
  return (
    <g>
      {/* temples, going back towards the ears */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`scale(${s} 1)`}>
          <rect
            x={EYE_X + RING_OUT + 10}
            y="-26"
            width={FRAME_W / 2 - EYE_X - RING_OUT - 16}
            height="13"
            rx="6.5"
            fill="url(#lh-metal)"
            stroke="#fff"
            strokeOpacity="0.1"
          />
          <rect
            x={EYE_X + RING_OUT - 6}
            y="-38"
            width="28"
            height="38"
            rx="6"
            fill="url(#lh-metal)"
            stroke="#fff"
            strokeOpacity="0.1"
          />
          <circle
            cx={EYE_X + RING_OUT + 8}
            cy="-19"
            r="3"
            fill="#0b0e0c"
            stroke="var(--gold)"
            strokeOpacity="0.45"
          />
        </g>
      ))}

      {/* posts from the bar down to each cell */}
      {[-EYE_X, EYE_X].map((x) => (
        <rect
          key={x}
          x={x - 7}
          y={-RING_OUT - 22}
          width="14"
          height="26"
          fill="url(#lh-metal)"
        />
      ))}

      {/* the pupil-distance bar */}
      <rect
        x={-EYE_X - 30}
        y={-RING_OUT - 38}
        width={EYE_X * 2 + 60}
        height="18"
        rx="9"
        fill="url(#lh-metal)"
        stroke="#fff"
        strokeOpacity="0.12"
      />
      {ruler.map((x) => (
        <path
          key={x}
          d={`M${x} ${-RING_OUT - 34} v${x % 20 === 0 ? 8 : 4}`}
          stroke="var(--gold-soft)"
          strokeOpacity={x % 20 === 0 ? 0.9 : 0.5}
          strokeWidth={x % 20 === 0 ? 1.2 : 0.8}
        />
      ))}

      {/* nose rest, hanging from the middle of the bar */}
      <rect
        x="-5"
        y={-RING_OUT - 22}
        width="10"
        height={RING_OUT + 36}
        rx="3"
        fill="url(#lh-metal)"
      />
      <path
        d="M-50 74 C -50 -4, 50 -4, 50 74"
        fill="none"
        stroke="url(#lh-metal)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M-50 74 C -50 -4, 50 -4, 50 74"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.12"
        strokeWidth="1"
        transform="translate(0 -5)"
      />
      {[-1, 1].map((s) => (
        <ellipse
          key={s}
          cx={s * 50}
          cy="78"
          rx="8"
          ry="13"
          fill="#2a302d"
          stroke="#fff"
          strokeOpacity="0.1"
        />
      ))}
    </g>
  );
}

const FRAME_W = 1240; // viewBox width of the frame drawing
const EYE_X = 300; // eye centres from the middle, in viewBox units
const EYE_R = RING_IN;

/**
 * Homepage opening, built on the trial frame an optometrist puts on you. The shop and
 * the slogan sit out of focus. Scrolling turns the scales on both cells and the view
 * through the lenses sharpens while the dioptre counts down; then the frame comes
 * towards you, lifts away, and the whole page is in focus.
 */
export default function LensHero() {
  const section = useRef<HTMLElement>(null);
  const [box, setBox] = useState({ w: 1440, h: 900 });

  // the scene is drawn in the rounded card's own coordinates, so measure the card
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  // a soft, heavy spring: the frame glides after the scroll instead of following every tick of the wheel
  const smooth = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 20,
    mass: 0.9,
    restDelta: 0.0005,
  });
  // the whole lens sequence plays in the first 65% of the pinned scroll; the rest holds the
  // finished, sharp hero on screen for a moment before the page moves on
  const p = useTransform(smooth, [0, 0.65], [0, 1]);

  // on phones the frame is wider than the screen (temples run off the edges) so the lenses are big enough to read through
  const frameW = Math.min(box.w * (box.w < 768 ? 1.22 : 0.62), 1100);
  const unit = frameW / FRAME_W;
  const cy = box.h * 0.46;

  // the two lenses start with their axes off and turn until they sit level
  const axisL = useTransform(p, [0, 0.6], [-70, 0]);
  const axisR = useTransform(p, [0, 0.6], [70, 0]);
  // focus is a crossfade from a soft copy to the sharp one: only opacity moves, which the GPU does for free
  const insideSoft = useTransform(p, [0, 0.55], [1, 0]);
  const outsideSoft = useTransform(p, [0.55, 0.85], [1, 0]);
  const scale = useTransform(p, [0.55, 0.9], [1, 3.2]);
  const frameOpacity = useTransform(p, [0.72, 0.9], [1, 0]);
  const hintOpacity = useTransform(p, [0, 0.08], [1, 0]);
  const endOpacity = useTransform(p, [0.82, 0.95], [0, 1]);
  const endY = useTransform(p, [0.82, 0.95], [24, 0]);

  // the lens openings are drawn once at rest size and grow with the frame by transform; the picture
  // inside is scaled back by the same amount, so it stays put while the openings widen
  const R = EYE_R * unit;
  const mask = `radial-gradient(circle ${R}px at ${box.w / 2 - EYE_X * unit}px ${cy}px, #000 98%, transparent 100%), radial-gradient(circle ${R}px at ${box.w / 2 + EYE_X * unit}px ${cy}px, #000 98%, transparent 100%)`;
  const origin = `${box.w / 2}px ${cy}px`;
  const unscale = useTransform(scale, (s) => 1 / s);

  // the background photo changes on its own, unless the visitor prefers less motion
  const [{ slide, prev }, setSlides] = useState({ slide: 0, prev: -1 });
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setSlides(({ slide }) => ({ slide: (slide + 1) % SLIDES.length, prev: slide })), SLIDE_MS);
    return () => clearInterval(t);
  }, []);

  // the reading is written straight into the page, so the counter never re-renders the hero
  const dioptre = useTransform(p, (v) => {
    const q = Math.round(-2.5 * (1 - Math.min(v / 0.55, 1)) * 4) / 4;
    return q === 0 ? "0,00" : `−${Math.abs(q).toFixed(2).replace(".", ",")}`;
  });

  return (
    <section ref={section} className="relative h-[360svh]">
      <div className="sticky top-[68px] h-[calc(100svh-68px)] min-h-[34rem] p-2 sm:p-3">
        <div
          ref={card}
          className="relative h-full overflow-hidden rounded-[28px] bg-emerald-deep"
        >
          {/* the shop, everywhere: sharp underneath, a soft copy on top that fades as the frame lifts */}
          <div aria-hidden="true" className="absolute inset-0">
            <Scene text slide={slide} prev={prev} />
          </div>
          <motion.div aria-hidden="true" style={{ opacity: outsideSoft }} className="absolute -inset-4 blur-[16px] will-change-[opacity]">
            <div className="absolute inset-4">
              <Scene text still slide={slide} prev={prev} />
            </div>
          </motion.div>

          {/* through the lenses: the slogan, soft at first, then sharp */}
          <motion.div style={{ scale, transformOrigin: origin, maskImage: mask, WebkitMaskImage: mask }} className="absolute inset-0 will-change-transform">
            <motion.div style={{ scale: unscale, transformOrigin: origin }} className="absolute inset-0 will-change-transform">
              <Scene text h1 slide={slide} prev={prev} />
              <motion.div style={{ opacity: insideSoft }} className="absolute -inset-4 blur-[9px] will-change-[opacity]">
                <div className="absolute inset-4">
                  <Scene text still slide={slide} prev={prev} />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* the trial frame */}
          <motion.svg
            aria-hidden="true"
            viewBox={`${-FRAME_W / 2} -260 ${FRAME_W} 520`}
            style={{
              width: frameW,
              scale,
              opacity: frameOpacity,
              left: box.w / 2 - frameW / 2,
              top: cy - (frameW * 520) / FRAME_W / 2,
            }}
            className="pointer-events-none absolute h-auto overflow-visible will-change-transform"
          >
            <Defs />
            <Glass cx={-EYE_X} />
            <Glass cx={EYE_X} />
            <g filter="url(#lh-shadow)">
              <Chassis />
              <Cell cx={-EYE_X} />
              <Cell cx={EYE_X} />
            </g>
            <Marks cx={-EYE_X} axis={axisL} />
            <Marks cx={EYE_X} axis={axisR} />
          </motion.svg>

          {/* the reading, under the bridge */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: frameOpacity, top: cy + (RING_OUT + 50) * unit }}
            className="absolute inset-x-0 flex justify-center"
          >
            <span className="flex items-baseline gap-2 rounded-full border border-gold/30 bg-emerald-deep/70 px-3.5 py-1.5 font-mono text-xs text-gold-soft tabular-nums backdrop-blur-sm sm:text-sm">
              <span className="text-[10px] text-paper/50 sm:text-xs">SPH</span>
              <motion.span>{dioptre}</motion.span> D
            </span>
          </motion.div>

          <motion.div
            style={{ opacity: hintOpacity }}
            className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-3 text-sm text-paper/70"
          >
            <span>Görgessen, és élesre állítjuk</span>
            <span className="h-10 w-px origin-top animate-pulse bg-gold/70" />
          </motion.div>

          <motion.div
            style={{ opacity: endOpacity, y: endY }}
            className="absolute inset-x-0 bottom-0"
          >
            <Lead />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** Two buttons and nothing else, centred under the line. */
function Lead() {
  const btn = "inline-flex h-12 items-center justify-center rounded-full px-7 text-[15px] font-bold tracking-[-0.01em] transition-colors duration-200";
  return (
    <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center gap-3 px-5 pb-6 sm:pb-10">
      <a href={SITE.phones[0].href} className={`${btn} flex-1 bg-gold text-emerald-deep hover:bg-gold-soft sm:flex-none`}>
        Időpontfoglalás
      </a>
      <Link href="/szemvizsgalat" className={`${btn} flex-1 bg-paper text-emerald-deep hover:bg-paper-2 sm:flex-none`}>
        Szemvizsgálat
      </Link>
    </div>
  );
}
