import Image from "next/image";
import PageHero from "@/components/PageHero";
import CallBand from "@/components/CallBand";
import Focus from "@/components/Focus";
import { OFFERS } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/akciok",
  "Akciók – Varilux 1+1, −20% lencse, komplett szemüveg",
  "Varilux multifokális lencsék 1+1 akcióban, −20% minden egyfókuszú szemüveglencsére, komplett szemüveg már 24 999 Ft-tól a Szolane Optikában.",
);

export default function OffersPage() {
  return (
    <>
      <PageHero kicker="Szolane Optika" title="Akciók" image="/media/akcio-varilux.webp" alt="Varilux 1+1 akció" />

      <div className="mx-auto max-w-[90rem] space-y-4 px-5 pb-24 sm:px-8 lg:px-12">
        {OFFERS.items.map((o, i) => (
          <section
            key={o.id}
            id={o.id}
            className={`grid scroll-mt-28 overflow-hidden rounded-[2.5rem] lg:grid-cols-[1.2fr_1fr] ${i === 1 ? "bg-emerald text-paper" : "bg-paper-2"}`}
          >
            <div className="flex flex-col justify-between gap-10 p-8 sm:p-12">
              <Focus>
                <p className={`font-display text-[15vw] leading-[0.85] tracking-[-0.05em] sm:text-[7rem] lg:text-[8.5rem] ${i === 1 ? "text-gold-soft" : "text-emerald"}`}>{o.big}</p>
              </Focus>
              <div>
                <h2 className="max-w-xl text-2xl leading-snug font-medium sm:text-3xl">{o.title}</h2>
                <div className={`mt-5 max-w-xl space-y-3 text-lg leading-relaxed ${i === 1 ? "text-paper/80" : "text-ink/75"}`}>
                  {o.text.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
                {"includes" in o && o.includes && (
                  <>
                    <h3 className="mt-8 font-medium">Az akciós ár tartalmazza:</h3>
                    <ul className="mt-3 space-y-2">
                      {o.includes.map((x) => (
                        <li key={x} className="flex gap-3 text-ink/80">
                          <svg viewBox="0 0 20 20" className="mt-1 h-4 w-4 shrink-0 text-emerald" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                            <circle cx="10" cy="10" r="8.5" />
                            <path d="M6 10.5l2.6 2.4L14 7.5" />
                          </svg>
                          {x}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
            <div className="relative min-h-[26rem]">
              <Image src={o.image} alt={o.title} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </section>
        ))}
      </div>

      <CallBand text="Minden további részlet az üzletben." />
    </>
  );
}
