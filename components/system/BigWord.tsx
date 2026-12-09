"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";

/**
 * A word set as large as its column allows, on one line, coming up letter by letter the way the home page's
 * "Szolane" does. The full stop, if there is one, is picked out in gold.
 */
export default function BigWord({ text, as: Tag = "h1", className = "", max = 0.36 }: { text: string; as?: "h1" | "p"; className?: string; max?: number }) {
  const el = useRef<HTMLHeadingElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const box = el.current;
    const word = inner.current;
    if (!box || !word) return;
    const fit = () => {
      box.style.fontSize = "100px";
      const natural = word.getBoundingClientRect().width;
      const fs = `${Math.floor(Math.min((box.clientWidth / natural) * 100 * 0.985, Math.max(window.innerHeight, 640) * max, 320))}px`;
      box.style.fontSize = fs;
    };
    fit();
    // refit when the column changes, and when the display face arrives and changes the word's width
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    ro.observe(word);
    const onFont = () => fit();
    document.fonts?.addEventListener("loadingdone", onFont);
    document.fonts?.ready.then(fit);
    return () => {
      ro.disconnect();
      document.fonts?.removeEventListener("loadingdone", onFont);
    };
  }, [text, max]);

  const dot = text.endsWith(".");
  const letters = (dot ? text.slice(0, -1) : text).split("");
  return (
    <Tag ref={el} className={`font-display transition-none [&_*]:transition-none text-(length:--guess) leading-[0.82] font-bold tracking-[-0.055em] text-emerald-deep ${className}`} aria-label={text} style={{ "--guess": `${Math.min(170 / text.length, 30)}vw` } as CSSProperties}>
      {/* no transitions in here: the reduced-motion rule gives every property a tiny one, which would hand the
          measure the old size. A first guess from the letter count, so the server render is close before the measure */}
      <span ref={inner} aria-hidden="true" className="inline-block whitespace-nowrap">
        {letters.map((c, i) => (
          <span key={i} className="letter-rise inline-block" style={{ "--i": i } as CSSProperties}>
            {c === " " ? " " : c}
          </span>
        ))}
        {dot && (
          <span className="letter-rise inline-block text-gold" style={{ "--i": letters.length } as CSSProperties}>
            .
          </span>
        )}
      </span>
    </Tag>
  );
}
