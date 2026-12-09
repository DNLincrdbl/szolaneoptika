"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { SITE } from "@/lib/site";
import { Pill, Wrap } from "./ui";

/*
 * The opening: the name set as large as the page allows, and a real pair of glasses lying in front of it (the client's own photo).
 * Each lens magnifies the letters behind it, the way a plus lens would, and the pair drifts a little
 * with the pointer, so the magnified part of the name moves as you look around.
 *
 * Geometry lives in container units (cqw) of the stage, so the type, the glasses and the lens copies
 * scale together and stay aligned at every width.
 */

const WORD = "Szolane";
const MAG = 1.24;

/** Where the glasses sit on the stage, in cqw, for the two layouts. Lens centres are fractions of the glasses box. */
const BOX = {
  wide: { left: 10, top: 9, width: 80 },
  narrow: { left: -3, top: 4.5, width: 106 },
};
const RATIO = 1920 / 665;
const LENSES = [
  { cx: 0.25, cy: 0.484, mask: "/media/szemuveg-hero-lencse-bal.png" },
  { cx: 0.749, cy: 0.484, mask: "/media/szemuveg-hero-lencse-jobb.png" },
];

function Word({ className = "" }: { className?: string }) {
  return (
    <span className={`block text-center font-display text-[28.9cqw] leading-[0.8] font-bold tracking-[-0.055em] whitespace-nowrap ${className}`}>
      {WORD.split("").map((c, i) => (
        <span key={i} className="letter-rise inline-block" style={{ "--i": i } as React.CSSProperties}>
          {c}
        </span>
      ))}
    </span>
  );
}

/** One lens: a window onto a magnified copy of the name, riding with the glasses. */
function Lens({ lens, box, x, y }: { lens: (typeof LENSES)[number]; box: (typeof BOX)["wide"]; x: ReturnType<typeof useSpring>; y: ReturnType<typeof useSpring> }) {
  const h = box.width / RATIO;
  // scale about the lens centre, which moves with the glasses: p → s·p + (1 − s)·centre − offset
  const px = box.left + lens.cx * box.width;
  const py = box.top + lens.cy * h;
  const tx = useTransform(x, (v) => (1 - MAG) * v);
  const ty = useTransform(y, (v) => (1 - MAG) * v);
  const inner = useMotionTemplate`translate(calc(${(1 - MAG) * px - box.left}cqw + ${tx}px - ${x}px), calc(${(1 - MAG) * py - box.top}cqw + ${ty}px - ${y}px)) scale(${MAG})`;
  // one mask per lens, so no straight cut runs through the letters between them
  const mask = `url(${lens.mask}) center / 100% 100% no-repeat`;
  return (
    <motion.div
      aria-hidden="true"
      className="absolute bg-paper"
      style={{ left: `${box.left}cqw`, top: `${box.top}cqw`, width: `${box.width}cqw`, height: `${h}cqw`, x, y, mask, WebkitMask: mask }}
    >
      <motion.div className="absolute top-0 left-0 w-[100cqw] origin-top-left text-emerald-deep" style={{ transform: inner }}>
        <Word />
      </motion.div>
    </motion.div>
  );
}

function Stage({ box, className }: { box: (typeof BOX)["wide"]; className: string }) {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 60, damping: 18, mass: 0.8 });
  const y = useSpring(rawY, { stiffness: 60, damping: 18, mass: 0.8 });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    let pointer = false;
    let raf = 0;
    const t0 = performance.now();
    // with no pointer (touch screens, or before the mouse moves) the pair drifts on its own
    const drift = (t: number) => {
      if (!pointer) {
        const s = (t - t0) / 1000;
        const w = el.clientWidth;
        rawX.set(w * 0.035 * Math.sin(s * 0.45));
        rawY.set(w * 0.012 * Math.sin(s * 0.8 + 1));
      }
      raf = requestAnimationFrame(drift);
    };
    raf = requestAnimationFrame(drift);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer = true;
      const r = el.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
      rawX.set(nx * r.width * 0.06);
      rawY.set(ny * r.width * 0.02);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, [reduce, rawX, rawY]);

  const h = box.width / RATIO;
  return (
    <div ref={ref} className={`relative @container ${className}`}>
      <div className="relative" style={{ height: `${box.top + h + 1}cqw` }}>
        <h1 className="relative text-emerald-deep">
          <Word />
          {/* the logo's own lockup: the trade, spaced out, beside the name */}
          <span className="letter-rise absolute top-[-3.4cqw] right-[1.4cqw] sm:top-[3.9cqw] text-[max(1.9cqw,9px)] leading-none font-semibold tracking-[0.62em] uppercase text-emerald" style={{ "--i": 8 } as React.CSSProperties}>
            <span className="sr-only"> </span>Optika
          </span>
        </h1>
        {LENSES.map((l) => (
          <Lens key={l.cx} lens={l} box={box} x={x} y={y} />
        ))}
        <motion.div className="pointer-events-none absolute" style={{ left: `${box.left}cqw`, top: `${box.top}cqw`, width: `${box.width}cqw`, x, y }}>
          <div className="focus-pull drop-shadow-[0_28px_30px_rgba(10,39,31,0.16)]">
            <Image
              src="/media/szemuveg-hero.webp"
              alt="Sötét teknőcmintás szemüvegkeret, szemből"
              width={1920}
              height={665}
              sizes="(min-width: 1024px) 80vw, 154vw"
              preload
              className="h-auto w-full select-none"
              draggable={false}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="flex min-h-[100svh] flex-col overflow-x-clip bg-paper pt-[100px] pb-10 sm:block sm:min-h-0 sm:pb-20">
      <Wrap className="flex flex-1 flex-col">
        <div className="flex flex-1 flex-col justify-center gap-12 px-3 sm:block sm:px-5">
          {/* the stage keeps the whole composition inside one screen on short laptops */}
          <div className="mx-auto w-full lg:w-[min(100%,calc((100svh-310px)/0.385))]">
            <Stage box={BOX.wide} className="hidden sm:block" />
            <Stage box={BOX.narrow} className="sm:hidden" />
          </div>

          <div className="rise-in-late grid items-end gap-8 sm:mt-2 lg:grid-cols-[1fr_auto] lg:gap-16">
            <div>
              <p className="max-w-[16ch] text-[clamp(2.25rem,4.4vw,4.25rem)] leading-[1] font-bold tracking-[-0.045em] text-ink font-display">
                Mert nálunk a látása <span className="text-emerald">számít.</span>
              </p>
              <p className="lead mt-4">{SITE.slogan}.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Pill href={SITE.phones[0].href} tone="emerald">
                Hívjon minket
              </Pill>
              <Pill href="/szemvizsgalat" tone="line" className="text-emerald-deep">
                Szemvizsgálat
              </Pill>
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
