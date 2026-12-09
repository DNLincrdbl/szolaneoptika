"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";

const r2 = (v: number) => Math.round(v * 100) / 100;

/** The page name with its full stop picked out. */
function Word({ title, gold }: { title: string; gold: string }) {
  const dot = title.endsWith(".");
  return (
    <>
      {dot ? title.slice(0, -1) : title}
      {dot && <span className={gold}>.</span>}
    </>
  );
}

/**
 * A subpage title as an eye test. The name runs the full width of the page, out of focus;
 * a trial lens drifts over it (and follows the pointer on a desktop), and through the lens
 * the word is sharp, white, with the page's photo behind it. Scrolling brings the whole
 * word into focus, the way the homepage opening does.
 */
export default function LensTitle({ title, image, alt = "", imgClass = "object-center" }: { title: string; image?: string; alt?: string; imgClass?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0, fs: 0 });

  // set the word as large as the column allows, on one line where it fits
  useLayoutEffect(() => {
    const el = stage.current;
    const w = word.current;
    if (!el || !w) return;
    const fit = () => {
      w.style.fontSize = "100px";
      w.style.whiteSpace = "nowrap";
      w.style.width = "max-content";
      const natural = w.getBoundingClientRect().width;
      w.style.width = "";
      const cw = el.clientWidth;
      let fs = (cw / natural) * 100 * 0.985;
      fs = Math.min(fs, window.innerHeight * 0.36, 300);
      const wrap = fs < 46;
      if (wrap) fs = 46;
      w.style.fontSize = "";
      w.style.whiteSpace = "";
      setBox({ w: cw, h: el.clientHeight, fs: Math.floor(fs) });
      el.dataset.wrap = wrap ? "1" : "";
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [title]);

  // re-read the stage height once the word has its size
  useEffect(() => {
    const el = stage.current;
    if (el && box.fs && el.clientHeight !== box.h) setBox((b) => ({ ...b, h: el.clientHeight }));
  }, [box.fs, box.h]);

  const R = Math.max(56, box.fs * 0.58);

  // the lens: drifts on its own, follows the pointer while it is over the title
  const x = useMotionValue(-999);
  const y = useMotionValue(-999);
  const sx = useSpring(x, { stiffness: 90, damping: 18, mass: 0.7 });
  const sy = useSpring(y, { stiffness: 90, damping: 18, mass: 0.7 });
  const hovering = useRef(false);

  useEffect(() => {
    if (!box.w) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (sx.get() < -900) {
      sx.jump(box.w * 0.72);
      sy.jump(box.h * 0.5);
    }
    if (reduce) {
      x.set(box.w * 0.72);
      y.set(box.h * 0.5);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      if (!hovering.current) {
        const s = (t - t0) / 1000;
        x.set(box.w * (0.5 + 0.38 * Math.sin(s * 0.42 + 1.2)));
        y.set(box.h * (0.5 + 0.16 * Math.sin(s * 0.9)));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [box.w, box.h, x, y, sx, sy]);

  const clip = useMotionTemplate`circle(${R}px at ${sx}px ${sy}px)`;
  const ringX = useTransform(sx, (v) => v - R);
  const ringY = useTransform(sy, (v) => v - R);

  // scrolling pulls the whole word into focus
  const { scrollY } = useScroll();
  const sharp = useTransform(scrollY, [0, 220], [0, 1]);

  const ticks = Array.from({ length: 72 }, (_, i) => i);
  const fontStyle = box.fs ? { fontSize: box.fs } : undefined;
  const wordClass = "font-display block font-bold leading-[1.02] tracking-[-0.055em] whitespace-nowrap [[data-wrap='1']_&]:whitespace-normal";

  return (
    <div
      ref={stage}
      className={`relative cursor-none py-[0.16em] transition-opacity duration-500 ${box.fs ? "opacity-100" : "opacity-0"}`}
      style={fontStyle}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        hovering.current = true;
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => (hovering.current = false)}
    >
      {/* the word as the page reads it: soft, then sharp once you scroll */}
      <div aria-hidden="true" style={{ filter: `blur(${Math.max(2.5, box.fs * 0.038).toFixed(1)}px)` }}>
        <span className={`${wordClass} text-emerald-deep/80`}>
          <Word title={title} gold="text-gold" />
        </span>
      </div>
      <motion.h1 style={{ opacity: sharp }} className="absolute inset-x-0 top-[0.16em] text-emerald-deep">
        <span ref={word} className={wordClass}>
          <Word title={title} gold="text-gold" />
        </span>
      </motion.h1>

      {/* through the lens: the photo, and the word sharp in white */}
      <motion.div aria-hidden="true" style={{ clipPath: clip }} className="absolute inset-0 bg-emerald-deep">
        {image && <Image src={image} alt={alt} fill priority sizes="100vw" className={`object-cover ${imgClass}`} />}
        <div className="absolute inset-0 bg-emerald-deep/45" />
        <span className={`${wordClass} absolute inset-x-0 top-[0.16em] text-paper`}>
          <Word title={title} gold="text-gold-soft" />
        </span>
      </motion.div>

      {/* the trial-lens rim, its scale turning slowly */}
      {box.fs > 0 && (
        <motion.div aria-hidden="true" style={{ x: ringX, y: ringY, width: R * 2, height: R * 2 }} className="pointer-events-none absolute top-0 left-0">
          <div className="absolute inset-0 rounded-full shadow-[0_24px_60px_-20px_rgba(10,39,31,0.55)] ring-[6px] ring-emerald-deep" />
          <svg viewBox="-110 -110 220 220" className="spin-slow absolute -inset-[9%] h-[118%] w-[118%]">
            <circle r="108" fill="none" stroke="var(--gold)" strokeWidth="0.7" />
            {ticks.map((i) => {
              const a = (i / ticks.length) * Math.PI * 2;
              const long = i % 6 === 0;
              return (
                <line
                  key={i}
                  x1={r2(Math.cos(a) * 99)}
                  y1={r2(Math.sin(a) * 99)}
                  x2={r2(Math.cos(a) * (long ? 106 : 103))}
                  y2={r2(Math.sin(a) * (long ? 106 : 103))}
                  stroke="var(--gold)"
                  strokeOpacity={long ? 0.95 : 0.5}
                  strokeWidth={long ? 1.1 : 0.6}
                />
              );
            })}
          </svg>
        </motion.div>
      )}
    </div>
  );
}
