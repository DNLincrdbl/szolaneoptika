"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/* ---------- What each lens does, drawn ---------- */

const GOLD = "#c5a25b";
const LINE = "rgba(255,255,255,0.75)";
const FAINT = "rgba(255,255,255,0.22)";
const LABEL = {
  fontSize: 15,
  fill: "rgba(255,255,255,0.6)",
  fontFamily: "var(--font-sans-face), sans-serif",
} as const;

/** The spectacle lens every drawing shares: a soft rectangle, as it sits in a frame. */
const LENS =
  "M150 70 H450 Q510 70 510 130 V330 Q510 410 430 410 H170 Q90 410 90 330 V130 Q90 70 150 70Z";

/** Lines of text, as on a reading card; `blur` softens the ones a zone does not cover. */
function Lines({ y, blurId }: { y: number[]; blurId?: string }) {
  return (
    <g filter={blurId ? `url(#${blurId})` : undefined}>
      {y.map((v, i) => (
        <rect
          key={v}
          x={150 + (i % 2) * 20}
          y={v}
          width={300 - (i % 3) * 40}
          height="10"
          rx="5"
          fill={LINE}
        />
      ))}
    </g>
  );
}

function SingleVision() {
  return (
    <>
      <Lines y={[130, 160, 190, 220, 250, 280, 310, 340]} />
    </>
  );
}

function Progressive({ id }: { id: string }) {
  // a wide zone for distance at the top, a narrow corridor, a reading zone at the bottom
  const zone =
    "M92 110 Q92 72 150 72 H450 Q508 72 508 110 V196 Q380 206 336 248 V292 Q380 318 420 360 Q420 404 380 408 H220 Q180 404 180 360 Q220 318 264 292 V248 Q220 206 92 196Z";
  return (
    <>
      <defs>
        <filter id={`${id}-soft`}>
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <clipPath id={`${id}-zone`}>
          <path d={zone} />
        </clipPath>
      </defs>
      <Lines
        y={[110, 150, 190, 230, 270, 310, 350, 380]}
        blurId={`${id}-soft`}
      />
      <g clipPath={`url(#${id}-zone)`}>
        <rect x="0" y="0" width="600" height="480" fill="#0a271f" />
        <Lines y={[110, 150, 190, 230, 270, 310, 350, 380]} />
      </g>
      <path d={zone} stroke={LINE} strokeWidth="1.5" strokeDasharray="4 6" />
    </>
  );
}

function Photochromic({ still }: { still: boolean }) {
  const loop = still
    ? undefined
    : {
        duration: 2.6,
        repeat: Infinity,
        repeatType: "mirror" as const,
        ease: "easeInOut" as const,
        repeatDelay: 0.8,
      };
  return (
    <>
      <Lines y={[130, 160, 190, 220, 250, 280, 310, 340]} />
      <motion.path
        d={LENS}
        fill="#04130e"
        initial={{ opacity: 0.05 }}
        animate={still ? { opacity: 0.6 } : { opacity: [0.05, 0.72] }}
        transition={loop}
      />
    </>
  );
}

function BlueLight({ still }: { still: boolean }) {
  const ys = [140, 190, 240, 290, 340];
  return (
    <>
      {/* a screen on the left, sending light at the lens */}
      <rect
        x="40"
        y="110"
        width="56"
        height="260"
        rx="10"
        stroke={LINE}
        strokeWidth="2"
      />
      {ys.map((y, i) => {
        const blue = i % 2 === 1;
        return (
          <g key={y} strokeLinecap="round">
            <path
              d={`M110 ${y} L330 ${y}`}
              stroke={blue ? GOLD : LINE}
              strokeWidth="2"
              strokeDasharray={blue ? "6 7" : undefined}
            />
            {blue ? (
              <motion.path
                d={`M330 ${y} L250 ${y - 34}`}
                stroke={GOLD}
                strokeWidth="2"
                strokeDasharray="6 7"
                initial={{ pathLength: still ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
              />
            ) : (
              <path d={`M330 ${y} L560 ${y}`} stroke={LINE} strokeWidth="2" />
            )}
          </g>
        );
      })}
      <path
        d="M330 90 Q370 240 330 390 Q290 240 330 90Z"
        stroke={GOLD}
        strokeWidth="3"
      />
      <g {...LABEL}>
        <text x="110" y="440">
          kék fény: egy részét visszaveri
        </text>
        <text x="560" y="440" textAnchor="end">
          a többit átengedi
        </text>
      </g>
    </>
  );
}

/* ---------- The picker ---------- */

const TYPES = [
  {
    id: "egyfokuszu",
    name: "Egyfókuszú",
    text: "Egy távolságra ad éles képet: távolra vagy közelre. Könnyű megszokni, és ez a legkedvezőbb árú megoldás.",
    fit: "főleg egy távolságra van szüksége éles látásra.",
  },
  {
    id: "progressziv",
    name: "Progresszív",
    text: "Fent távolra, középen köztes távolságra, lent közelre lát élesen, egyetlen szemüvegben. Néhány nap alatt megszokható.",
    fit: "közelre és távolra is rosszabbul lát.",
    offer: {
      href: "/akciok#varilux",
      label: "Varilux lencsére most 1+1 akció",
    },
  },
  {
    id: "fotokromatikus",
    name: "Fényre sötétedő",
    text: "Kint besötétedik, bent kivilágosodik, és közben véd az UV-sugárzás ellen. Autóban, a szélvédő mögött kevésbé sötétedik.",
    fit: "gyakran jár ki-be, és nem szeretne külön napszemüveget.",
  },
  {
    id: "kekfeny",
    name: "Kékfényszűrős",
    text: "Kiszűri a kijelzők kék fényének egy részét, így estére kevésbé fárad el a szeme.",
    fit: "sokat dolgozik monitor előtt, vagy sokat használja a telefonját.",
  },
] as const;

/** Four spectacle lenses on one stage: pick one, see what it does to the light or to a page of text. */
export default function LensTypes() {
  const [active, setActive] = useState(0);
  const still = !!useReducedMotion();
  const id = useId().replace(/:/g, "");
  const t = TYPES[active];

  return (
    <div className="overflow-hidden focus-in rounded-[28px] bg-emerald-deep text-paper">
      <div
        role="tablist"
        aria-label="Szemüveglencse-típusok"
        className="flex flex-wrap gap-2 px-8 pt-8 sm:px-12 sm:pt-12 lg:px-16 lg:pt-14"
      >
        {TYPES.map((x, i) => (
          <button
            key={x.id}
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            onClick={() => setActive(i)}
            className={`h-11 shrink-0 rounded-full px-5 text-[15px] font-semibold transition-colors duration-200 ${
              i === active
                ? "bg-paper text-emerald-deep"
                : "border border-paper/20 text-paper/70 hover:bg-paper/10"
            }`}
          >
            {x.name}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_1.25fr]">
        <div className="flex flex-col px-8 pt-8 sm:p-12 lg:p-16">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={t.id}
              id={`${id}-panel`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${active}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="flex flex-1 flex-col justify-end"
            >
              <h3 className="h-section">{t.name} lencse</h3>
              <p className="mt-5 max-w-md text-[17px] leading-relaxed text-paper/75">
                {t.text}
              </p>
              <p className="mt-6 max-w-md text-[15px] text-paper/55">
                Jó választás, ha <span className="text-paper">{t.fit}</span>
              </p>
              {"offer" in t && (
                <Link
                  href={t.offer.href}
                  className="mt-6 self-start text-[15px] font-semibold text-paper underline underline-offset-4"
                >
                  {t.offer.label}
                </Link>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div>
          <div className="relative grid h-full place-items-center overflow-hidden pb-4 sm:min-h-[30rem] sm:pb-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.svg
                key={t.id}
                viewBox="0 0 600 480"
                className="h-auto w-full max-w-[36rem] p-6"
                fill="none"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                {t.id === "kekfeny" ? (
                  <BlueLight still={still} />
                ) : (
                  <>
                    <defs>
                      <clipPath id={`${id}-lens`}>
                        <path d={LENS} />
                      </clipPath>
                    </defs>
                    <g clipPath={`url(#${id}-lens)`}>
                      {t.id === "egyfokuszu" && <SingleVision />}
                      {t.id === "progressziv" && <Progressive id={id} />}
                      {t.id === "fotokromatikus" && (
                        <Photochromic still={still} />
                      )}
                    </g>
                    <path d={LENS} stroke={GOLD} strokeWidth="6" />
                    {t.id === "egyfokuszu" && (
                      <text x="300" y="455" textAnchor="middle" {...LABEL}>
                        Egy távolságra éles, a teljes lencsén
                      </text>
                    )}
                    {t.id === "progressziv" && (
                      <g {...LABEL} fill={LINE} textAnchor="end">
                        <text x="80" y="140">
                          távol
                        </text>
                        <text x="80" y="275">
                          köztes
                        </text>
                        <text x="80" y="385">
                          közel
                        </text>
                      </g>
                    )}
                    {t.id === "fotokromatikus" && (
                      <PhotochromicScale still={still} />
                    )}
                  </>
                )}
              </motion.svg>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The inside/outside scale under the photochromic lens, kept outside the lens clip. */
function PhotochromicScale({ still }: { still: boolean }) {
  const loop = still
    ? undefined
    : {
        duration: 2.6,
        repeat: Infinity,
        repeatType: "mirror" as const,
        ease: "easeInOut" as const,
        repeatDelay: 0.8,
      };
  return (
    <g transform="translate(190 452)">
      <text x="-14" y="5" textAnchor="end" {...LABEL}>
        bent
      </text>
      <rect x="0" y="-2" width="220" height="4" rx="2" fill={FAINT} />
      <motion.circle
        cy="0"
        r="9"
        fill={GOLD}
        initial={{ cx: 0 }}
        animate={still ? { cx: 220 } : { cx: [0, 220] }}
        transition={loop}
      />
      <text x="234" y="5" {...LABEL}>
        kint
      </text>
    </g>
  );
}
