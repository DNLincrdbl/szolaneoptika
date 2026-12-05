"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const SHOTS = [
  { src: "/media/bolt-falak.webp", w: "w-[70vw] sm:w-[34rem]", ratio: "aspect-[5/4]" },
  { src: "/media/bolt-napszemuveg-allvany.webp", w: "w-[48vw] sm:w-[20rem]", ratio: "aspect-[3/4]" },
  { src: "/media/probalencse-keszlet.webp", w: "w-[70vw] sm:w-[30rem]", ratio: "aspect-[3/2]" },
  { src: "/media/bolt-napszemuveg-elotet.webp", w: "w-[48vw] sm:w-[20rem]", ratio: "aspect-[3/4]" },
  { src: "/media/probakeret.webp", w: "w-[70vw] sm:w-[32rem]", ratio: "aspect-[3/2]" },
  { src: "/media/bolt-falak-3.webp", w: "w-[48vw] sm:w-[20rem]", ratio: "aspect-[3/4]" },
];

/** Shop photos sliding sideways as the page scrolls, alternately high and low. */
export default function GalleryStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["4%", "-38%"]);
  return (
    <div ref={ref} className="overflow-hidden py-6">
      <motion.div style={{ x }} className="flex w-max items-center gap-4 pl-5 sm:gap-6 sm:pl-8">
        {SHOTS.map((s, i) => (
          <div key={s.src} className={`relative shrink-0 overflow-hidden rounded-[1.5rem] ${s.w} ${s.ratio} ${i % 2 ? "translate-y-10" : "-translate-y-4"}`}>
            <Image src={s.src} alt="Pillanat a Szolane Optikából" fill sizes="(min-width: 640px) 34rem, 70vw" className="object-cover" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
