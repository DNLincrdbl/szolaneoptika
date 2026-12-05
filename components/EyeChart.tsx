"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";

const ROWS = [
  { href: "/szemvizsgalat", label: "Szemvizsgálat", img: "/media/foropter.webp", size: "text-[9.4vw] lg:text-[7.4rem]" },
  { href: "/szemuvegek", label: "Szemüvegek", img: "/media/keretfal-2.webp", size: "text-[7.8vw] lg:text-[5.9rem]" },
  { href: "/napszemuvegek", label: "Napszemüvegek", img: "/media/napszemuveg-sziv.webp", size: "text-[6.2vw] lg:text-[4.6rem]" },
  { href: "/lencsek", label: "Lencsék", img: "/media/kontaktlencse.webp", size: "text-[5vw] lg:text-[3.5rem]" },
  { href: "/akciok", label: "Akciók", img: "/media/akcio-varilux.webp", size: "text-[4vw] lg:text-[2.6rem]" },
  { href: "/galeria", label: "Galéria", img: "/media/bolt-vizsgalo.webp", size: "text-[3.3vw] lg:text-[2rem]" },
];

function Row({ row, i, progress, onEnter }: { row: (typeof ROWS)[number]; i: number; progress: MotionValue<number>; onEnter: () => void }) {
  // smaller lines start blurrier and need more of the scroll to read, like on the real chart
  const blur = useTransform(progress, [0, 0.25 + i * 0.09], [2 + i * 1.6, 0]);
  const filter = useMotionTemplate`blur(${blur}px)`;
  return (
    <li className="border-b border-line">
      <Link
        href={row.href}
        onMouseEnter={onEnter}
        onFocus={onEnter}
        className="group flex items-center justify-center py-[0.6vw] lg:py-2"
      >
        <motion.span
          style={{ filter }}
          className={`font-display leading-[1.08] tracking-[0.02em] text-ink uppercase transition-colors duration-500 group-hover:text-emerald-2 ${row.size}`}
        >
          {row.label}
        </motion.span>
      </Link>
    </li>
  );
}

/**
 * The services as a Snellen chart: each line smaller than the one above, the small ones
 * still blurred until you scroll down to them. Hovering a line shows its photo beside the pointer.
 */
export default function EyeChart() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const [active, setActive] = useState<number | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 200, damping: 26 });
  const y = useSpring(my, { stiffness: 200, damping: 26 });

  return (
    <div
      ref={ref}
      className="relative"
      onMouseMove={(e) => {
        const b = ref.current!.getBoundingClientRect();
        mx.set(e.clientX - b.left);
        my.set(e.clientY - b.top);
      }}
      onMouseLeave={() => setActive(null)}
    >
      <ul className="border-t border-line">
        {ROWS.map((row, i) => (
          <Row key={row.href} row={row} i={i} progress={scrollYProgress} onEnter={() => setActive(i)} />
        ))}
      </ul>

      <motion.div
        aria-hidden="true"
        style={{ x, y }}
        className="pointer-events-none absolute top-0 left-0 z-10 hidden lg:block"
      >
        <motion.div
          animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.6 : 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative -mt-32 ml-8 h-64 w-64 overflow-hidden rounded-full border border-gold shadow-2xl"
        >
          {ROWS.map((row, i) => (
            <Image
              key={row.img}
              src={row.img}
              alt=""
              fill
              sizes="256px"
              className={`object-cover transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
