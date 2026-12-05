import { LICENCES, SITE } from "@/lib/site";
import Focus from "./Focus";

/** The licensed specialties and the people behind them, from the shop's official notice. */
export default function Licences() {
  return (
    <section className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:px-12">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <Focus>
          <h2 className="font-display text-[2.4rem] leading-none sm:text-6xl">Engedélyezett szakmák</h2>
          <p className="mt-5 text-mist">
            {SITE.company} · Szolgáltató azonosító: {SITE.providerId}
            <br />
            Járóbeteg-szakellátó intézmény. Nem NEAK-finanszírozott szolgáltató.
          </p>
        </Focus>
        <div className="grid gap-4 md:grid-cols-2">
          {LICENCES.map((l, i) => (
            <Focus key={l.code} delay={i * 0.1}>
              <article className="h-full rounded-[2rem] bg-paper-2 p-7 sm:p-9">
                <p className="text-sm text-mist">Szakmakód: {l.code}</p>
                <h3 className="mt-1 font-display text-4xl">{l.field}</h3>
                <p className="mt-8 text-xl font-medium">{l.person}</p>
                <p className="text-ink/70">{l.role}</p>
                <dl className="mt-6 space-y-1 text-sm text-ink/70">
                  <div className="flex gap-2">
                    <dt>Nyilvántartási szám:</dt>
                    <dd className="tabular-nums">{l.register}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt>Szervezeti egység azonosítója:</dt>
                    <dd className="tabular-nums">{l.unit}</dd>
                  </div>
                </dl>
                {l.note && <p className="mt-6 font-medium text-emerald">{l.note}</p>}
              </article>
            </Focus>
          ))}
        </div>
      </div>
    </section>
  );
}
