"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";

/**
 * A photo seen through an opening iris: a small circle that widens to the full frame as
 * the picture scrolls in, while the image itself comes into focus.
 */
export default function Aperture({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 25%"] });
  const radius = useTransform(scrollYProgress, [0, 1], [12, 75]);
  const blur = useTransform(scrollYProgress, [0, 1], [10, 0]);
  const clip = useMotionTemplate`circle(${radius}% at 50% 50%)`;
  const filter = useMotionTemplate`blur(${blur}px)`;
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ clipPath: clip }} className="absolute inset-0">
        <motion.div style={{ filter, scale }} className="absolute inset-0">
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
        </motion.div>
      </motion.div>
    </div>
  );
}
