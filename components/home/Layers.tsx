"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Wrap } from "./ui";
import { LAST, MODEL, STORIES, type Frame, type Stage, type StoryName } from "./glasses-stage";

/*
 * What a pair of glasses is made of. The section is tall and its picture stays pinned: as the visitor scrolls,
 * the camera glides from the whole pair to each part in turn, and a hairline runs from the part to what we do
 * about it, as on a spec sheet. At the end the camera steps back and all four hairlines are drawn at once.
 *
 * Reduced motion, or a browser without WebGL, gets the still drawing of the client's own tortoiseshell pair.
 */

const PARTS = [
  { title: "Keret", text: "Az arcához igazítjuk, és később is díjmentesen utánaállítjuk." },
  { title: "Mérés", text: "Pupillatávolság és illesztési magasság, milliméterre." },
  { title: "Lencse", text: "Egyfókuszú, multifokális vagy irodai, az Ön szeméhez választva." },
  { title: "Bevonat", text: "Kékfényszűrős vagy fényre sötétedő, ha a napja kívánja." },
];

const HEAD = "Minden rétegben pontosság.";
const LEAD = "Egy jó szemüveg négy dolgon múlik. Mindegyikről itt, nálunk gondoskodunk.";

/* where each label sits on wide screens: top left, top right, bottom left, bottom right */
const SLOT = [
  "md:left-0 md:top-[7%]",
  "md:right-0 md:top-[7%] md:text-right",
  "md:left-0 md:bottom-[7%]",
  "md:right-0 md:bottom-[7%] md:text-right",
];

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (cb: () => void) => {
  const m = matchMedia(REDUCE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

type Part = { title: string; text: string };
type Spec = { id: string; title: string; lead: string; parts: Part[]; story: StoryName };

/** The home page's walk round a pair. */
export function Layers() {
  return <ScrollSpec id="retegek" title={HEAD} lead={LEAD} parts={PARTS} story="layers" still={<LayersStill />} />;
}

/**
 * Any pinned 3D walk: the same section with its own four parts and camera story. Without motion or WebGL it
 * shows `still`, or else the parts as a plain list on the same green.
 */
export function ScrollSpec({ still, ...spec }: Spec & { still?: React.ReactNode }) {
  // read after hydration, so the server's render (the moving version) and the first client render agree
  const reduce = useSyncExternalStore(subscribeReduce, () => matchMedia(REDUCE).matches, () => false);
  const [failed, setFailed] = useState(false);
  if (reduce || failed) return still ?? <SpecList {...spec} />;
  return <LayersScroll {...spec} onFail={setFailed} />;
}

function SpecList({ id, title, lead, parts }: Spec) {
  return (
    <section aria-labelledby={id} className="bg-emerald-deep py-24 text-paper sm:py-32">
      <Wrap>
        <div className="mx-auto max-w-3xl px-3 text-center sm:px-5">
          <h2 id={id} className="h-section text-paper">
            {title}
          </h2>
          <p className="lead mx-auto mt-5 max-w-xl text-paper/70">{lead}</p>
        </div>
        <ul className="mt-14 grid gap-x-10 gap-y-8 px-3 sm:grid-cols-2 sm:px-5 lg:grid-cols-4">
          {parts.map((p) => (
            <li key={p.title} className="border-t border-paper/15 pt-4">
              <h3 className="flex items-center gap-3 text-lg font-semibold tracking-[-0.02em]">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold-soft" />
                {p.title}
              </h3>
              <p className="mt-1 text-[15px] text-paper/65">{p.text}</p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function LayersScroll({ id, title, lead, parts, story, onFail }: Spec & { onFail: (failed: boolean) => void }) {
  const section = useRef<HTMLElement>(null);
  const stageEl = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const texts = useRef<(HTMLDivElement | null)[]>([]);
  const lines = useRef<(SVGPathElement | null)[]>([]);
  const halos = useRef<(SVGCircleElement | null)[]>([]);
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const dim = useRef<SVGGElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sec = section.current;
    const box = stageEl.current;
    const cv = canvas.current;
    if (!sec || !box || !cv) return;

    let stage: Stage | null = null;
    let raf = 0;
    let visible = false;
    let cancelled = false;
    let eased = -1;
    let last = 0;
    let wide = true;
    let rects: DOMRect[] = [];
    let boxRect = box.getBoundingClientRect();

    const measure = () => {
      boxRect = box.getBoundingClientRect();
      wide = window.matchMedia("(min-width: 768px)").matches;
      rects = labels.current.map((el) => el?.getBoundingClientRect() ?? new DOMRect());
      stage?.resize(boxRect.width, boxRect.height, !wide);
    };

    const progress = () => {
      const r = sec.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      return clamp(-r.top / Math.max(1, run)) * LAST;
    };

    const paint = (f: Frame) => {
      const s = f.s;
      if (head.current) {
        const v = 1 - clamp(s / 0.4);
        head.current.style.opacity = String(v);
        head.current.style.transform = `translateY(${(1 - v) * -16}px)`;
        head.current.style.visibility = v < 0.01 ? "hidden" : "visible";
      }
      parts.forEach((_, k) => {
        const zoom = 1 - clamp((Math.abs(s - (k + 1)) - 0.14) / 0.3);
        const end = wide ? clamp((s - (LAST - 0.5)) / 0.3) : 0;
        const v = Math.max(zoom, end);
        const p = f.anchors[k];
        const r = rects[k];
        const line = lines.current[k];
        const label = texts.current[k];
        if (label) {
          label.style.opacity = String(clamp((v - 0.25) / 0.75));
          label.style.transform = `translateY(${(1 - v) * (wide && k < 2 ? -10 : 10)}px)`;
        }
        if (!p || !r || !line) return;
        const ox = boxRect.left;
        const oy = boxRect.top;
        let d: string;
        if (wide) {
          // top labels have the hairline under them, bottom ones over them, running out to the outer edge
          const y = (k < 2 ? r.bottom : r.top) - oy;
          const right = k % 2 === 1;
          const inner = (right ? r.left : r.right) - ox;
          const outer = (right ? r.right : r.left) - ox;
          d = `M${p.x} ${p.y} L${inner} ${y} L${outer} ${y}`;
        } else {
          // one label at a time under the pair: straight down from the part, then along the top of the label
          const y = r.top - oy;
          const x = clamp(p.x, r.left - ox, r.right - ox);
          d = `M${p.x} ${p.y} L${x} ${y} L${r.left - ox} ${y}`;
        }
        line.setAttribute("d", d);
        line.style.strokeDashoffset = String(1 - v);
        line.style.opacity = String(Math.min(1, v * 2));
        for (const c of [halos.current[k], dots.current[k]]) {
          if (!c) continue;
          c.setAttribute("cx", String(p.x));
          c.setAttribute("cy", String(p.y));
          c.style.opacity = String(clamp(v * 1.6));
        }
      });
      // the pupil distance, drawn between the optical centres while the bridge is in view
      const [a, b] = f.centres;
      const g = dim.current;
      if (g && a && b) {
        const v = 1 - clamp((Math.abs(s - STORIES[story].dimAt) - 0.12) / 0.28);
        const [l, t1, t2] = Array.from(g.children) as SVGPathElement[];
        const dy = 26;
        l.setAttribute("d", `M${a.x} ${a.y + dy} L${b.x} ${b.y + dy}`);
        t1.setAttribute("d", `M${a.x} ${a.y + dy - 7} L${a.x} ${a.y + dy + 7}`);
        t2.setAttribute("d", `M${b.x} ${b.y + dy - 7} L${b.x} ${b.y + dy + 7}`);
        l.style.strokeDashoffset = String(1 - v);
        g.style.opacity = String(Math.min(1, v * 2));
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!stage || !visible) return;
      const target = progress();
      // ease the scroll position, not the camera: everything on screen is read from the same eased number
      const dt = Math.min(0.1, (now - (last || now)) / 1000);
      last = now;
      eased = eased < 0 ? target : eased + (target - eased) * (1 - Math.exp(-dt * 4.2));
      if (Math.abs(target - eased) < 0.0005) eased = target;
      paint(stage.frame(eased, now));
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible && stage) raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(box);
    labels.current.forEach((el) => el && ro.observe(el));
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, { passive: true });

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      stage?.pointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let loading = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !stage && !loading) {
          loading = true;
          import("./glasses-stage")
            .then(({ createStage }) => createStage(cv, { story, onReady: () => {} }))
            .then((s) => {
              if (cancelled) return s.dispose();
              stage = s;
              measure();
              setReady(true);
              start();
            })
            .catch(() => !cancelled && onFail(true));
        }
        if (visible) start();
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(sec);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("pointermove", onPointer);
      stage?.dispose();
    };
  }, [onFail, parts, story]);

  return (
    <section ref={section} aria-labelledby={id} className="relative h-[560svh] bg-emerald-deep text-paper">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* a soft pool of lighter green where the pair floats, the way a lamp would catch it */}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(48%_42%_at_50%_52%,var(--emerald-2),transparent)] opacity-80" />
        <div ref={stageEl} className="absolute inset-0">
          <canvas
            ref={canvas}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full transition-[opacity,filter] duration-1000 ${ready ? "opacity-100 blur-0" : "opacity-0 blur-md"}`}
          />
          <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden="true">
            {parts.map((p, k) => (
              <g key={p.title}>
                <path
                  ref={(el) => {
                    lines.current[k] = el;
                  }}
                  pathLength={1}
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="1"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                  style={{ opacity: 0 }}
                />
                <circle
                  ref={(el) => {
                    halos.current[k] = el;
                  }}
                  r="10"
                  fill="var(--gold)"
                  fillOpacity="0.28"
                  style={{ opacity: 0 }}
                />
                <circle
                  ref={(el) => {
                    dots.current[k] = el;
                  }}
                  r="4"
                  fill="var(--gold-soft)"
                  style={{ opacity: 0 }}
                />
              </g>
            ))}
            <g ref={dim} stroke="var(--gold-soft)" strokeWidth="1" style={{ opacity: 0 }}>
              <path pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
              <path />
              <path />
            </g>
          </svg>
        </div>

        <div ref={head} className="absolute inset-x-0 top-[calc(68px+6svh)] px-5 text-center">
          <h2 id={id} className="h-section text-paper">
            {title}
          </h2>
          <p className="lead mx-auto mt-5 max-w-xl text-paper/70">{lead}</p>
        </div>

        {/* labels: one corner each on wide screens, one at a time under the pair on narrow ones */}
        <div className="pointer-events-none absolute inset-x-0 top-[68px] bottom-12 mx-auto max-w-[84rem] px-6 sm:px-10 lg:px-14">
          <div className="relative h-full">
            {parts.map((p, k) => (
              <div
                key={p.title}
                ref={(el) => {
                  labels.current[k] = el;
                }}
                className={`absolute inset-x-0 bottom-0 md:inset-x-auto md:w-[clamp(15rem,24vw,21rem)] ${k < 2 ? "md:bottom-auto md:pb-3.5" : ""} pt-3.5 ${k < 2 ? "md:pt-0" : ""} ${SLOT[k]}`}
              >
                <div
                  ref={(el) => {
                    texts.current[k] = el;
                  }}
                  style={{ opacity: 0 }}
                >
                  <h3 className="text-[clamp(1.25rem,1.8vw,1.625rem)] font-semibold tracking-[-0.025em]">{p.title}</h3>
                  <p className={`mt-1.5 max-w-[34ch] text-[15px] leading-snug text-paper/65 ${k % 2 === 1 ? "md:ml-auto" : ""}`}>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <a
          href={MODEL.credit.href}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-4 bottom-3 text-[11px] text-paper/35 transition-colors hover:text-paper/70 sm:right-6"
        >
          3D modell: {MODEL.credit.author}, CC BY 4.0
        </a>
      </div>
    </section>
  );
}

/* The still version: the client's tortoiseshell pair as a drawing, hairlines drawn once on view. */

const GX = 190;
const GY = 150;
const GW = 620;
const GH = GW / (2429 / 905);
const at = (fx: number, fy: number) => [GX + fx * GW, GY + fy * GH] as const;

const STILL = [
  { point: at(0.043, 0.28), path: "L150 96 L40 96", label: { left: 40, top: 96, align: "left" } },
  { point: at(0.5, 0.259), path: "L600 96 L960 96", label: { left: 960, top: 96, align: "right" } },
  { point: at(0.309, 0.635), path: "L250 480 L40 480", label: { left: 40, top: 480, align: "left" } },
  { point: at(0.701, 0.635), path: "L750 480 L960 480", label: { left: 960, top: 480, align: "right" } },
] as const;

function LayersStill() {
  return (
    <section aria-labelledby="retegek" className="overflow-hidden bg-emerald-deep py-24 text-paper sm:py-32">
      <Wrap>
        <div className="mx-auto max-w-3xl px-3 text-center sm:px-5">
          <h2 id="retegek" className="h-section text-paper">
            {HEAD}
          </h2>
          <p className="lead mx-auto mt-5 max-w-xl text-paper/70">{LEAD}</p>
        </div>

        <div className="relative mx-auto mt-10 hidden aspect-[1000/560] max-w-[78rem] md:block">
          <div className="absolute" style={{ left: `${(GX / 1000) * 100}%`, top: `${(GY / 560) * 100}%`, width: `${(GW / 1000) * 100}%` }}>
            <div aria-hidden="true" className="absolute -inset-x-[12%] -inset-y-[30%] bg-[radial-gradient(closest-side,var(--emerald-2),transparent)] opacity-70" />
            <Image src="/media/szemuveg-reszek.webp" alt="Barna teknőcmintás szemüvegkeret, a részei megjelölve" width={2429} height={905} sizes="50vw" className="relative h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]" />
          </div>
          <svg viewBox="0 0 1000 560" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
            {STILL.map((p, i) => (
              <g key={i}>
                <path d={`M${p.point[0]} ${p.point[1]} ${p.path}`} stroke="rgba(255,255,255,0.4)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <circle cx={p.point[0]} cy={p.point[1]} r="9" fill="var(--gold)" opacity="0.25" />
                <circle cx={p.point[0]} cy={p.point[1]} r="4" fill="var(--gold-soft)" />
              </g>
            ))}
          </svg>
          {STILL.map((p, i) => (
            <div
              key={i}
              className={`absolute w-[24%] ${p.label.align === "right" ? "-translate-x-full text-right" : ""} ${p.label.top > 280 ? "pt-3" : "-translate-y-full pb-3"}`}
              style={{ left: `${(p.label.left / 1000) * 100}%`, top: `${(p.label.top / 560) * 100}%` }}
            >
              <h3 className="text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold tracking-[-0.02em]">{PARTS[i].title}</h3>
              <p className="mt-1 text-[15px] leading-snug text-paper/65">{PARTS[i].text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 px-3 md:hidden">
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-x-[10%] -inset-y-[30%] bg-[radial-gradient(closest-side,var(--emerald-2),transparent)] opacity-70" />
            <Image src="/media/szemuveg-reszek.webp" alt="Barna teknőcmintás szemüvegkeret" width={2429} height={905} sizes="100vw" className="relative h-auto w-full drop-shadow-[0_24px_30px_rgba(0,0,0,0.45)]" />
          </div>
          <ul className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2">
            {PARTS.map((p) => (
              <li key={p.title} className="border-t border-paper/15 pt-4">
                <h3 className="flex items-center gap-3 text-lg font-semibold tracking-[-0.02em]">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold-soft" />
                  {p.title}
                </h3>
                <p className="mt-1 text-[15px] text-paper/65">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Wrap>
    </section>
  );
}
