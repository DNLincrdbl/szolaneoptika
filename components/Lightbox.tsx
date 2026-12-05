"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export type Shot = { src: string; alt: string; w: number; h: number };

/**
 * A grid of pictures that open full screen. Arrow keys and swipes move between them,
 * Escape closes. Used for the gallery and for the shop's official notices.
 */
export default function Lightbox({ items, variant = "gallery" }: { items: Shot[]; variant?: "gallery" | "docs" }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", key);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.documentElement.style.overflow = "";
    };
  }, [open, close, step]);

  return (
    <>
      <ul className={variant === "docs" ? "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" : "columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4"}>
        {items.map((it, i) => (
          <motion.li
            key={it.src}
            initial={{ opacity: 0, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 1, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="break-inside-avoid"
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              className={`group relative block w-full overflow-hidden text-left ${variant === "docs" ? "rounded-xl border border-line bg-white" : "rounded-[1.5rem] bg-paper-2"}`}
            >
              <Image
                src={it.src}
                alt={it.alt}
                width={it.w}
                height={it.h}
                sizes={variant === "docs" ? "(min-width: 1024px) 16vw, 45vw" : "(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"}
                className="h-auto w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
              {variant === "docs" && <span className="block border-t border-line px-3 py-2.5 text-sm leading-snug">{it.alt}</span>}
              <span className="sr-only">Megnyitás nagyban</span>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={items[open].alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-emerald-deep/95 p-4 backdrop-blur-sm sm:p-10"
            onClick={close}
          >
            <motion.div
              key={open}
              initial={{ opacity: 0, filter: "blur(16px)", scale: 0.98 }}
              animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) step(1);
                if (info.offset.x > 60) step(-1);
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-full"
            >
              <Image src={items[open].src} alt={items[open].alt} fill sizes="100vw" className="object-contain" />
            </motion.div>
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm text-paper/70">{items[open].alt}</p>
            <button type="button" onClick={close} aria-label="Bezárás" className="absolute top-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-paper text-emerald-deep">
              ✕
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Előző" className="absolute top-1/2 left-4 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-paper/30 text-paper sm:grid">
              ←
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Következő" className="absolute top-1/2 right-4 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-paper/30 text-paper sm:grid">
              →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
