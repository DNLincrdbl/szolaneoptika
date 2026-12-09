import Image from "next/image";
import type { ReactNode } from "react";
import { Head, Wrap } from "../home/ui";
import FitLines from "./FitLines";

/*
 * The blocks every subpage is built from, in the home page's manner:
 * - TypeBand: two lines of giant type with a photo dealt across them, then the longer text in two columns
 * - Steps: a hairline with a gold dot per step, big figures, the step in full
 * - Rows: a spec sheet, one hairline row per topic, title left and text right
 */

type Card = { src: string; alt: string; pos?: string };

/**
 * Two lines of type, the first pale and the second in the shop's green, set on a diagonal; the photos lie in
 * the two corners the lines leave free, tilted like dealt cards. The longer text follows in two columns.
 */
export function TypeBand({ lines, cards = [], children }: { lines: [string, string]; cards?: Card[]; children?: ReactNode }) {
  const spot = ["lg:right-[4%] lg:bottom-[54%] lg:rotate-[5deg]", "lg:left-[4%] lg:top-[54%] lg:-rotate-[6deg]"];
  return (
    <section className={`overflow-x-clip pb-24 sm:pb-32 ${cards.length ? "pt-24 sm:pt-32 lg:pt-56" : "pt-24 sm:pt-32"}`}>
      <Wrap>
        <div className="relative px-3 sm:px-5">
          <FitLines lines={lines} />
          {cards.length > 0 && (
            <div className="mt-10 flex justify-center gap-4 lg:mt-0 lg:block">
              {cards.slice(0, 2).map((c, i) => (
                <div
                  key={c.src}
                  className={`focus-in relative aspect-[4/5] w-[min(42vw,14rem)] overflow-hidden rounded-[24px] shadow-[0_40px_80px_-30px_rgba(10,39,31,0.55)] lg:absolute lg:w-[clamp(9rem,13vw,13.5rem)] ${i ? "-rotate-3" : "rotate-3"} ${spot[i]}`}
                >
                  <Image src={c.src} alt={c.alt} fill sizes="(min-width: 1024px) 14vw, 42vw" className={`object-cover ${c.pos ?? ""}`} />
                </div>
              ))}
            </div>
          )}
        </div>
        {children && (
          <div className="mt-16 grid gap-8 px-3 sm:mt-28 sm:px-5 lg:grid-cols-2 lg:gap-16">
            <div className="hidden lg:block" />
            <div className="grid gap-6 text-[17px] leading-relaxed text-ink/70 sm:grid-cols-2 sm:gap-10">{children}</div>
          </div>
        )}
      </Wrap>
    </section>
  );
}

/** Steps on one hairline: a gold dot for each, a big figure, the title and the step told in full. */
export function Steps({ title, lead, items, className = "pb-24 sm:pb-32" }: { title: ReactNode; lead?: ReactNode; items: { title: string; text: string }[]; className?: string }) {
  return (
    <section className={className}>
      <Wrap>
        <Head title={title} lead={lead} className="mb-14 sm:mb-20" />
        <ol className="relative grid gap-12 px-3 sm:px-5 lg:grid-cols-4 lg:gap-10">
          <span aria-hidden="true" className="absolute top-[7px] right-5 left-5 hidden h-px bg-ink/15 lg:block" />
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[calc(0.75rem+6px)] w-px bg-ink/15 sm:left-[calc(1.25rem+6px)] lg:hidden" />
          {items.map((s, i) => (
            <li key={s.title} className="focus-in relative pl-10 lg:pl-0">
              <span aria-hidden="true" className="absolute top-0 left-0 grid h-[15px] w-[15px] place-items-center rounded-full bg-gold/25">
                <span className="h-[7px] w-[7px] rounded-full bg-gold" />
              </span>
              <p className="fig text-[clamp(3.5rem,5vw,5rem)] text-emerald lg:mt-10" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-ink">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{s.text}</p>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}

/** A spec sheet: one hairline row per topic. On green when `dark`. */
export function Rows({ title, lead, items, dark = false, className = "pb-24 sm:pb-32" }: { title?: ReactNode; lead?: ReactNode; items: { title: string; text: ReactNode }[]; dark?: boolean; className?: string }) {
  const line = dark ? "border-paper/15" : "border-ink/10";
  const body = (
    <Wrap>
      {title && (
        <div className={`focus-in mb-12 max-w-3xl px-3 sm:mb-16 sm:px-5 ${dark ? "text-paper" : ""}`}>
          <h2 className={`h-section ${dark ? "text-paper" : "text-ink"}`}>{title}</h2>
          {lead && <p className={`lead mt-5 max-w-xl ${dark ? "text-paper/70" : ""}`}>{lead}</p>}
        </div>
      )}
      <dl className={`mx-3 border-t sm:mx-5 ${line}`}>
        {items.map((r) => (
          <div key={r.title} className={`focus-in grid gap-3 border-b py-8 sm:py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 ${line}`}>
            <dt className={`flex items-baseline gap-4 text-[clamp(1.375rem,2.2vw,2rem)] leading-tight font-bold tracking-[-0.03em] ${dark ? "text-paper" : "text-ink"}`}>
              <span aria-hidden="true" className="relative -top-[0.2em] h-2 w-2 shrink-0 rounded-full bg-gold" />
              {r.title}
            </dt>
            <dd className={`max-w-[62ch] pl-6 text-[16px] leading-relaxed lg:pl-0 ${dark ? "text-paper/70" : "text-ink/65"}`}>{r.text}</dd>
          </div>
        ))}
      </dl>
    </Wrap>
  );
  return dark ? <section className={`bg-emerald-deep py-24 sm:py-32 ${className}`}>{body}</section> : <section className={className}>{body}</section>;
}
