"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SUN } from "@/lib/content";

/** Face outline and the frame that suits it, for each face shape in the guide. */
const SHAPES: Record<string, { face: string; frame: string }> = {
  kerek: {
    face: "M100 30 C 150 30, 170 75, 170 125 C 170 180, 140 215, 100 215 C 60 215, 30 180, 30 125 C 30 75, 50 30, 100 30 Z",
    frame: "M38 108 H92 V140 H38 Z M108 108 H162 V140 H108 Z M92 118 C 96 112, 104 112, 108 118",
  },
  szogletes: {
    face: "M45 40 H155 C 162 40, 166 46, 166 54 V170 C 166 196, 140 215, 100 215 C 60 215, 34 196, 34 170 V54 C 34 46, 38 40, 45 40 Z",
    frame: "M66 124 m-26 0 a26 21 0 1 0 52 0 a26 21 0 1 0 -52 0 M134 124 m-26 0 a26 21 0 1 0 52 0 a26 21 0 1 0 -52 0 M92 120 C 96 114, 104 114, 108 120",
  },
  ovalis: {
    face: "M100 22 C 145 22, 164 70, 164 120 C 164 178, 135 222, 100 222 C 65 222, 36 178, 36 120 C 36 70, 55 22, 100 22 Z",
    frame: "M42 110 C 42 104, 46 102, 52 102 H88 C 92 102, 93 106, 92 112 L 88 136 C 86 142, 82 144, 76 144 H58 C 50 144, 44 138, 42 130 Z M158 110 C 158 104, 154 102, 148 102 H112 C 108 102, 107 106, 108 112 L 112 136 C 114 142, 118 144, 124 144 H142 C 150 144, 156 138, 158 130 Z M92 112 C 96 106, 104 106, 108 112",
  },
  sziv: {
    face: "M100 50 C 120 22, 168 28, 168 80 C 168 140, 130 190, 100 220 C 70 190, 32 140, 32 80 C 32 28, 80 22, 100 50 Z",
    frame: "M40 112 C 40 106, 44 104, 50 104 H86 C 92 104, 93 108, 92 114 L 86 140 C 84 146, 78 148, 66 148 C 52 148, 42 138, 40 126 Z M160 112 C 160 106, 156 104, 150 104 H114 C 108 104, 107 108, 108 114 L 114 140 C 116 146, 122 148, 134 148 C 148 148, 158 138, 160 126 Z M92 114 C 96 108, 104 108, 108 114",
  },
};

/** Pick a face shape and see which frame suits it, with the guide's own advice. */
export default function FaceShapes() {
  const [id, setId] = useState(SUN.faces[0].id);
  const face = SUN.faces.find((f) => f.id === id)!;
  const shape = SHAPES[id];
  return (
    <div className="grid items-center gap-10 rounded-[2rem] bg-paper-2 p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr]">
      <div className="relative mx-auto aspect-[200/240] w-full max-w-[22rem]">
        <svg viewBox="0 0 200 240" className="h-full w-full" role="img" aria-label={`${face.name} ajánlott kerettel`}>
          <AnimatePresence mode="wait">
            <motion.g key={id} initial={{ opacity: 0, filter: "blur(6px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(6px)" }} transition={{ duration: 0.45 }}>
              <path d={shape.face} fill="#ffffff" stroke="var(--ink)" strokeOpacity="0.5" strokeWidth="1.2" />
              <motion.path
                d={shape.frame}
                fill="rgba(15,58,45,0.82)"
                stroke="var(--gold)"
                strokeWidth="1.4"
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.g>
          </AnimatePresence>
        </svg>
      </div>
      <div>
        <h3 className="font-display text-4xl leading-none sm:text-5xl">{SUN.faceTitle}</h3>
        <div role="radiogroup" aria-label="Arcforma" className="mt-8 flex flex-wrap gap-2">
          {SUN.faces.map((f) => (
            <button
              key={f.id}
              type="button"
              role="radio"
              aria-checked={id === f.id}
              onClick={() => setId(f.id)}
              className={`rounded-full px-5 py-2.5 text-[15px] transition-colors duration-300 ${id === f.id ? "bg-emerald text-paper" : "bg-paper text-ink/75 hover:text-ink"}`}
            >
              {f.name}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={id}
            initial={{ opacity: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.35 }}
            className="mt-8 font-display text-3xl leading-[1.2] text-emerald"
          >
            {face.tip}
          </motion.p>
        </AnimatePresence>
        <p className="mt-8 leading-relaxed text-ink/70">{SUN.face}</p>
      </div>
    </div>
  );
}
