"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";

const r2 = (v: number) => Math.round(v * 100) / 100;

/**
 * Steps on a phoropter wheel. The section pins while the wheel turns one lens per step;
 * the step's text comes into focus beside it. On small screens the steps simply stack.
 */
export default function Phoropter({ title, steps }: { title: string; steps: { name: string; text: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const n = steps.length;
  const rotate = useTransform(p, [0, 1], [0, -(360 / 8) * (n - 1)]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(n - 1, Math.floor(v * n * 0.999))));

  return (
    <section className="bg-emerald-deep text-paper">
      {/* stacked, for phones */}
      <div className="px-5 py-20 sm:px-8 lg:hidden">
        <h2 className="font-display text-4xl leading-[1.02] sm:text-5xl">{title}</h2>
        <ol className="mt-10 space-y-10">
          {steps.map((s) => (
            <li key={s.name} className="border-t border-paper/15 pt-6">
              <h3 className="font-display text-3xl text-gold-soft">{s.name}</h3>
              <p className="mt-3 leading-relaxed text-paper/80">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* pinned wheel, for large screens */}
      <div ref={ref} className="relative hidden lg:block" style={{ height: `${n * 90 + 40}vh` }}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="mx-auto grid w-full max-w-[90rem] grid-cols-[1fr_1.05fr] items-center gap-16 px-12">
            <div className="relative aspect-square w-full max-w-[38rem]">
              <motion.svg style={{ rotate }} viewBox="-200 -200 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <circle r="196" fill="#111614" stroke="var(--gold)" strokeWidth="0.8" />
                <circle r="150" fill="none" stroke="var(--gold)" strokeOpacity="0.25" />
                {Array.from({ length: 8 }).map((_, i) => {
                  const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
                  const on = i < n;
                  return (
                    <g key={i} transform={`translate(${r2(Math.cos(a) * 128)} ${r2(Math.sin(a) * 128)})`}>
                      <circle r="46" fill="#0d1210" stroke="var(--gold)" strokeOpacity={on ? 0.8 : 0.3} strokeWidth="1" />
                      <circle r="38" fill={on ? "rgba(224,201,147,0.08)" : "none"} stroke="var(--gold)" strokeOpacity="0.2" />
                      {on && (
                        <text textAnchor="middle" dominantBaseline="central" fill="var(--gold-soft)" fontSize="16" style={{ fontFamily: "var(--font-geist-mono)" }}>
                          {["±0", "+0,25", "−0,50", "+1,00"][i] ?? ""}
                        </text>
                      )}
                    </g>
                  );
                })}
                {Array.from({ length: 120 }).map((_, i) => {
                  const a = (i / 120) * Math.PI * 2;
                  return (
                    <line key={i} x1={r2(Math.cos(a) * 188)} y1={r2(Math.sin(a) * 188)} x2={r2(Math.cos(a) * (i % 10 ? 192 : 196))} y2={r2(Math.sin(a) * (i % 10 ? 192 : 196))} stroke="var(--gold)" strokeOpacity="0.5" strokeWidth="0.6" />
                  );
                })}
              </motion.svg>
              {/* the sight window stays at the top */}
              <div className="pointer-events-none absolute top-[2.5%] left-1/2 h-[29%] w-[29%] -translate-x-1/2 rounded-full border-2 border-gold shadow-[0_0_0_9999px_rgba(10,39,31,0.0)]" />
            </div>

            <div>
              <h2 className="font-display text-5xl leading-[1.02]">{title}</h2>
              <div className="relative mt-12 min-h-[22rem]">
                {steps.map((s, i) => (
                  <motion.div
                    key={s.name}
                    initial={false}
                    animate={{ opacity: active === i ? 1 : 0, filter: active === i ? "blur(0px)" : "blur(10px)", y: active === i ? 0 : active > i ? -20 : 20 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                    aria-hidden={active !== i}
                  >
                    <h3 className="font-display text-4xl text-gold-soft">{s.name}</h3>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/80">{s.text}</p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 flex gap-2" aria-hidden="true">
                {steps.map((s, i) => (
                  <span key={s.name} className={`h-1 rounded-full transition-all duration-500 ${active === i ? "w-12 bg-gold" : "w-4 bg-paper/20"}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
