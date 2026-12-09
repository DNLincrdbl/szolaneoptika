"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";

const r2 = (v: number) => Math.round(v * 100) / 100;

/**
 * A photo inside a trial-lens cell: round, ringed in gold with the axis scale, which turns
 * as the page scrolls while the photo settles into focus.
 */
export default function LensFrame({ src, alt, priority, className = "" }: { src: string; alt: string; priority?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-60, 120]);
  const blur = useTransform(scrollYProgress, [0.1, 0.45], [6, 0]);
  const filter = useMotionTemplate`blur(${blur}px)`;
  return (
    <div ref={ref} className={`relative aspect-square ${className}`}>
      <motion.svg style={{ rotate }} viewBox="-110 -110 220 220" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle r="108" fill="none" stroke="var(--gold)" strokeWidth="0.6" />
        {Array.from({ length: 90 }).map((_, i) => {
          const a = (i / 90) * Math.PI * 2;
          const long = i % 5 === 0;
          return (
            <line
              key={i}
              x1={r2(Math.cos(a) * 100)}
              y1={r2(Math.sin(a) * 100)}
              x2={r2(Math.cos(a) * (long ? 106 : 103))}
              y2={r2(Math.sin(a) * (long ? 106 : 103))}
              stroke="var(--gold)"
              strokeOpacity={long ? 0.9 : 0.45}
              strokeWidth="0.5"
            />
          );
        })}
      </motion.svg>
      <div className="absolute inset-[7%] overflow-hidden rounded-full bg-paper-2 ring-[6px] ring-emerald-deep sm:ring-[14px]">
        <motion.div style={{ filter }} className="absolute inset-0">
          <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 1024px) 40vw, 80vw" className="object-cover" />
        </motion.div>
      </div>
    </div>
  );
}
