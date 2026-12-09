import { LICENCES } from "@/lib/site";
import { Head, Wrap } from "./home/ui";

type Licence = (typeof LICENCES)[number];

/** One licensed specialty: what it is, who does it, then the registry numbers in one quiet table. */
export function LicenceCard({ l, className = "" }: { l: Licence; className?: string }) {
  const rows = [
    ["Szakmakód", l.code],
    ["Nyilvántartási szám", l.register],
    ["Szervezeti egység", l.unit],
  ];
  return (
    <article className={`flex flex-col focus-in rounded-[28px] bg-paper-2 p-7 sm:p-10 ${className}`}>
      <h3 className="h-card text-ink">{l.field}</h3>
      <p className="mt-6 text-lg font-semibold tracking-[-0.01em] text-ink">{l.person}</p>
      <p className="text-[15px] text-ink/60">{l.role}</p>
      <dl className="mt-auto pt-10 text-[15px]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-t border-ink/10 py-3">
            <dt className="text-ink/60">{k}</dt>
            <dd className="font-semibold tabular-nums text-ink">{v}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

/** The licensed specialties and the people behind them, from the shop's official notice. */
export default function Licences({ className = "py-24 sm:py-32" }: { className?: string }) {
  return (
    <section className={className}>
      <Wrap>
        <Head title={<>Engedélyezett szakmák.</>} lead="Járóbeteg-szakellátó intézmény, nem NEAK-finanszírozott." className="mb-12" />
        <div className="grid gap-3 md:grid-cols-2">
          {LICENCES.map((l) => (
            <LicenceCard key={l.code} l={l} />
          ))}
        </div>
      </Wrap>
    </section>
  );
}
