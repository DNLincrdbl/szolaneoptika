"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LOGOS } from "./Sections";
import { Wrap } from "./ui";

/*
 * The brands, dealt like cards on top of a line of type: one in hand, the next one under it.
 * Arrows, the dots, a swipe or the arrow keys turn the deck. Nothing turns on its own.
 */

const BRANDS = [
  { name: "Ralph Lauren", logo: "62%", white: "/brand/logos/white/ralph-lauren.png", kind: "Szemüvegkeretek", src: "/media/ralph-lauren.webp", pos: "origin-top scale-[1.2] object-[50%_8%]", href: "/szemuvegek" },
  { name: "Armani Exchange", logo: "36%", white: "/brand/logos/white/armani-exchange.png", kind: "Szemüvegkeretek", src: "/media/armani-exchange-portre.webp", pos: "object-[50%_30%]", href: "/szemuvegek" },
  { name: "Vogue Eyewear", logo: "62%", white: "/brand/logos/white/vogue-eyewear.png", kind: "Szemüvegkeretek", href: "/szemuvegek" },
  { name: "Varilux", logo: "46%", white: "/brand/logos/white/varilux.png", kind: "Multifokális lencsék", src: "/media/varilux-zold.webp", pos: "object-center", href: "/lencsek" },
];

const TILT = [-7, 5, -2];
const EASE = [0.22, 1, 0.36, 1] as const;

/** The campaign picture with the brand's mark laid on its middle, in white, over a soft shade so it always reads. */
function Face({ b }: { b: (typeof BRANDS)[number] }) {
  const l = LOGOS.find((x) => x.name === b.name)!;
  if (b.src)
    return (
      <>
        <Image src={b.src} alt={`${b.name} – ${b.kind.toLowerCase()}`} fill sizes="(min-width: 1024px) 26vw, 70vw" className={`object-cover ${b.pos}`} draggable={false} />
        <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_34%_at_50%_50%,rgba(10,39,31,0.42),transparent)]" />
        <span className="absolute inset-0 grid place-items-center">
          <Image src={b.white} alt={b.name} width={1200} height={Math.round((1200 * l.h) / l.w)} sizes="20vw" draggable={false} className="h-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]" style={{ width: b.logo }} />
        </span>
      </>
    );
  // no campaign picture yet: the brand's own mark, large, on the shop's light green
  const mask = `url(${l.src}) center / contain no-repeat`;
  return (
    <div className="grid h-full w-full place-items-center bg-paper-2">
      <span role="img" aria-label={b.name} className="block bg-emerald-deep" style={{ width: b.logo, aspectRatio: `${l.w} / ${l.h}`, mask, WebkitMask: mask }} />
    </div>
  );
}

export function BrandDeck() {
  const [[i, dir], set] = useState<[number, number]>([0, 1]);
  const reduce = useReducedMotion();
  const n = BRANDS.length;
  const go = (d: number) => set(([k]) => [(k + d + n) % n, d]);
  const to = (k: number) => set(([cur]) => [k, k >= cur ? 1 : -1]);
  const end = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 80 || Math.abs(info.velocity.x) > 400) go(info.offset.x < 0 ? 1 : -1);
  };

  const b = BRANDS[i];
  const under = [1, 2].map((k) => BRANDS[(i + k) % n]);

  return (
    <section aria-roledescription="kártyapakli" aria-label="Márkáink" className="overflow-hidden bg-paper py-24 sm:py-32">
      <Wrap>
        <div className="relative px-3 pt-2 pb-[min(72vw,29rem)] sm:px-5 lg:py-[5.5vw]">
          {/* the line of type the cards lie on */}
          <h2 aria-hidden="true" className="font-display text-[clamp(3.25rem,12.4vw,12.5rem)] leading-[0.88] font-bold tracking-[-0.055em] select-none">
            <span className="block text-ink/12">Világmárkák,</span>
            <span className="block text-right text-emerald-deep">Tápiószelén.</span>
          </h2>
          <h2 className="sr-only">Világmárkák Tápiószelén</h2>

          <div
            className="absolute bottom-0 left-1/2 aspect-[4/5] w-[min(60vw,22rem)] -translate-x-1/2 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2 lg:w-[21vw] lg:max-w-[22rem]"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(1);
              if (e.key === "ArrowLeft") go(-1);
            }}
          >
            {/* the cards waiting under the top one */}
            {under
              .slice()
              .reverse()
              .map((u, k) => (
                <motion.div
                  key={u.name}
                  aria-hidden="true"
                  className="absolute inset-0 overflow-hidden rounded-[28px] shadow-[0_24px_50px_-24px_rgba(10,39,31,0.45)]"
                  initial={false}
                  animate={{ rotate: TILT[2 - k], scale: 0.94 - (1 - k) * 0.04, y: 10 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <Face b={u} />
                </motion.div>
              ))}

            <AnimatePresence initial={false} custom={dir}>
              <motion.div
                key={b.name}
                custom={dir}
                className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
                drag="x"
                dragSnapToOrigin
                dragElastic={0.6}
                onDragEnd={end}
                variants={{
                  enter: reduce ? { opacity: 0 } : { rotate: TILT[1], scale: 0.94, y: 10 },
                  center: { rotate: TILT[0], scale: 1, y: 0, x: 0, opacity: 1 },
                  exit: (d: number) =>
                    reduce ? { opacity: 0 } : { x: d > 0 ? "-70%" : "70%", rotate: d > 0 ? -22 : 16, opacity: 0, transition: { duration: 0.55, ease: EASE } },
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.65, ease: EASE }}
                style={{ zIndex: 2 }}
              >
                <Link href={b.href} draggable={false} aria-label={`${b.name}, ${b.kind.toLowerCase()}`} className="group relative block h-full w-full overflow-hidden rounded-[28px] shadow-[0_40px_80px_-30px_rgba(10,39,31,0.55)] outline-offset-4">
                  <Face b={b} />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="relative z-10 mt-6 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Előző márka"
            className="grid h-14 w-14 place-items-center rounded-full border border-ink/20 text-ink transition-colors duration-200 hover:border-emerald hover:text-emerald"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center gap-1">
            {BRANDS.map((x, k) => (
              <button key={x.name} type="button" onClick={() => to(k)} aria-label={x.name} aria-current={k === i ? "true" : undefined} className="grid h-8 w-8 place-items-center">
                <span className={`block h-2 rounded-full transition-all duration-300 ${k === i ? "w-6 bg-emerald" : "w-2 bg-ink/20"}`} />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Következő márka"
            className="grid h-14 w-14 place-items-center rounded-full bg-emerald-deep text-paper transition-colors duration-200 hover:bg-emerald"
          >
            <ArrowRight size={18} />
          </button>
        </div>
        <p aria-live="polite" className="sr-only">
          {b.name}, {b.kind.toLowerCase()}
        </p>
      </Wrap>
    </section>
  );
}
