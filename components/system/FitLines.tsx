"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * Two lines of display type sized together, so the longer one fills `fill` of the column: the first pale and
 * flush left, the second in the shop's green and flush right. The corners they leave free are where the
 * TypeBand's photos go.
 */
export default function FitLines({ lines, fill = 0.72, narrowFill = 1 }: { lines: [string, string]; fill?: number; narrowFill?: number }) {
  const el = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const box = el.current;
    if (!box) return;
    const spans = Array.from(box.querySelectorAll<HTMLSpanElement>("[data-line]"));
    const fit = () => {
      const share = window.matchMedia("(min-width: 1024px)").matches ? fill : narrowFill;
      box.style.fontSize = "100px";
      const natural = Math.max(...spans.map((s) => s.getBoundingClientRect().width));
      box.style.fontSize = `${Math.floor((box.clientWidth * share * 0.985 * 100) / natural)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    spans.forEach((s) => ro.observe(s));
    return () => ro.disconnect();
  }, [fill, narrowFill]);

  return (
    // no transitions in here: the reduced-motion rule gives every property a tiny one, which would spoil the measure
    <h2 ref={el} className="font-display text-[9vw] leading-[0.88] font-bold tracking-[-0.055em] transition-none [&_*]:transition-none">
      <span className="block">
        <span data-line className="inline-block whitespace-nowrap text-ink/12">
          {lines[0]}
        </span>
      </span>
      <span className="block text-right">
        <span data-line className="inline-block whitespace-nowrap text-emerald-deep">
          {lines[1]}
        </span>
      </span>
    </h2>
  );
}
