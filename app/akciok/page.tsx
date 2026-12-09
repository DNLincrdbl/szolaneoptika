import PageHero from "@/components/PageHero";
import { Check } from "lucide-react";
import { Call, Perf } from "@/components/home/Sections";
import { Wrap } from "@/components/home/ui";
import { OFFERS } from "@/lib/content";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/akciok",
  "Akciók – Varilux 1+1, −20% lencse, komplett szemüveg",
  "Varilux multifokális lencsék 1+1 akcióban, −20% minden egyfókuszú szemüveglencsére, komplett szemüveg már 24 999 Ft-tól a Szolane Optikában.",
);

/** The offers set as type: the figure says it, the text below gives the conditions. */
export default function OffersPage() {
  return (
    <>
      <PageHero title="Akciók." lead="Kedvezmények lencsére és komplett szemüvegre." image="/media/try-on.webp" alt="Keret felpróbálása az üzletben" imgClass="object-[60%_30%]" />

      <section className="py-24 sm:py-32">
        <Wrap className="grid gap-3">
          {OFFERS.items.map((o, i) => (
            <article key={o.id} id={o.id} className="focus-in grid scroll-mt-24 overflow-hidden rounded-[28px] bg-emerald-deep text-paper lg:grid-cols-[0.9fr_auto_1.3fr]">
              <div className="flex flex-col justify-between gap-10 p-7 sm:p-12 lg:p-16">
                <p className={`fig text-[clamp(3.75rem,6.6vw,7rem)] whitespace-nowrap ${i === 0 ? "text-gold-soft" : "text-paper"}`}>
                  {o.big.replace(" Ft", "")}
                  {o.big.endsWith("Ft") && <span className="ml-2 text-[0.3em] tracking-[-0.02em]">Ft-tól</span>}
                </p>
                <p className="text-[14px] text-paper/50">Érvényes 2026. december 31-ig vagy visszavonásig</p>
              </div>
              {/* the tear-off line: across on phones, down the middle on wide screens */}
              <Perf className="text-paper lg:hidden" />
              <span aria-hidden="true" className="hidden flex-col items-center text-paper lg:flex">
                <span className="-mt-4 h-8 w-8 shrink-0 rounded-full bg-paper" />
                <span className="my-3 flex-1 border-l-2 border-dashed border-current opacity-20" />
                <span className="-mb-4 h-8 w-8 shrink-0 rounded-full bg-paper" />
              </span>
              <div className="p-7 sm:p-12 lg:p-16">
                <h2 className="h-card">{o.title}</h2>
                <div className="mt-5 space-y-3 text-[16px] leading-relaxed text-paper/70">
                  {o.text.filter((t) => !t.includes("2026")).map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
                {"includes" in o && o.includes && (
                  <div className="mt-8 rounded-[22px] bg-paper/5 p-6 ring-1 ring-paper/10 sm:p-8">
                    <p className="text-[15px] font-bold">Az akciós ár tartalmazza</p>
                    <ul className="mt-4 space-y-3">
                      {o.includes.map((x) => (
                        <li key={x} className="flex gap-3 text-[15px] leading-relaxed text-paper/75">
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-emerald-deep">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <a href={SITE.phones[0].href} className="mt-8 inline-flex h-12 items-center rounded-full bg-paper px-6 text-[15px] font-bold text-emerald-deep transition-colors hover:bg-paper-2">
                  Érdeklődés: {SITE.phones[0].label}
                </a>
              </div>
            </article>
          ))}
        </Wrap>
      </section>

      <Call />
    </>
  );
}
