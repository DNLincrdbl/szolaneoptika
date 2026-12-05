"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useMotionTemplate, type MotionValue } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Arrives out of focus and settles sharp when it enters the view. */
export default function Focus({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(12px)", y: 12 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.2, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Word({ word, i, n, progress }: { word: string; i: number; n: number; progress: MotionValue<number> }) {
  const start = (i / n) * 0.7;
  const blur = useTransform(progress, [start, start + 0.3], [8, 0]);
  const opacity = useTransform(progress, [start, start + 0.3], [0.18, 1]);
  const filter = useMotionTemplate`blur(${blur}px)`;
  return (
    <motion.span style={{ filter, opacity }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  );
}

/** A paragraph whose words come into focus one after another as it scrolls through the view. */
export function FocusWords({ text, className = "", as: Tag = "p" }: { text: string; className?: string; as?: "p" | "h2" }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <div ref={ref}>
      <Tag className={className} aria-label={text}>
        <span aria-hidden="true">
          {words.map((w, i) => (
            <Word key={i} word={w} i={i} n={words.length} progress={scrollYProgress} />
          ))}
        </span>
      </Tag>
    </div>
  );
}
