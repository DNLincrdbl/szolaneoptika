"use client";

import { useState } from "react";
import { motion } from "motion/react";

const RAYS = [-60, -36, -12, 12, 36, 60];

/**
 * Light through a lens. Toggle between a converging and a diverging lens and watch the
 * parallel rays meet at the focal point or spread apart, as the text below explains.
 */
export default function RayDiagram() {
  const [kind, setKind] = useState<"gyujto" | "szoro">("gyujto");
  const conv = kind === "gyujto";
  const lens = conv
    ? "M300 -95 C 340 -50, 340 50, 300 95 C 260 50, 260 -50, 300 -95 Z"
    : "M282 -95 L318 -95 C 296 -40, 296 40, 318 95 L282 95 C 304 40, 304 -40, 282 -95 Z";
  return (
    <figure className="rounded-[2rem] bg-emerald-deep p-5 text-paper sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <figcaption className="text-paper/70">{conv ? "Gyűjtőlencse: a sugarak egy pontba futnak" : "Szórólencse: a sugarak szétterülnek"}</figcaption>
        <div role="radiogroup" aria-label="Lencsetípus" className="flex rounded-full bg-paper/10 p-1 text-sm">
          {(
            [
              ["gyujto", "Gyűjtőlencse"],
              ["szoro", "Szórólencse"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={kind === k}
              onClick={() => setKind(k)}
              className={`rounded-full px-4 py-2 transition-colors duration-300 ${kind === k ? "bg-gold text-emerald-deep" : "text-paper/75 hover:text-paper"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <svg viewBox="0 -120 640 240" className="mt-6 h-auto w-full" role="img" aria-label={conv ? "Gyűjtőlencse sugármenete" : "Szórólencse sugármenete"}>
        <line x1="0" y1="0" x2="640" y2="0" stroke="var(--paper)" strokeOpacity="0.2" strokeDasharray="6 6" />
        {RAYS.map((y, i) => {
          const end = conv ? `L 470 0 L 640 ${-y * 0.85}` : `L 640 ${y * 2.1}`;
          return (
            <motion.path
              key={`${kind}-${i}`}
              d={`M 0 ${y} L 300 ${y} ${end}`}
              fill="none"
              stroke="var(--gold-soft)"
              strokeWidth="1.4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            />
          );
        })}
        {!conv &&
          RAYS.map((y) => (
            <line key={`v${y}`} x1="300" y1={y} x2="170" y2="0" stroke="var(--gold-soft)" strokeOpacity="0.35" strokeDasharray="3 5" />
          ))}
        <motion.path key={kind} d={lens} fill="rgba(224,201,147,0.12)" stroke="var(--gold)" strokeWidth="1.2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
        <circle cx={conv ? 470 : 170} cy="0" r="4" fill="var(--gold)" />
        <text x={conv ? 470 : 170} y="22" textAnchor="middle" fill="var(--paper)" fillOpacity="0.7" fontSize="12">
          {conv ? "fókuszpont" : "látszólagos fókusz"}
        </text>
      </svg>
    </figure>
  );
}
