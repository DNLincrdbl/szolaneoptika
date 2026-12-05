import PageHero from "@/components/PageHero";
import RayDiagram from "@/components/RayDiagram";
import Aperture from "@/components/Aperture";
import CallBand from "@/components/CallBand";
import Focus, { FocusWords } from "@/components/Focus";
import { LENSES } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/lencsek",
  "Lencsék – szemüveg- és kontaktlencse típusok",
  "Egyfókuszú, progresszív, fényre sötétedő és kékfényszűrős szemüveglencsék, napi, havi és éves kontaktlencsék. Segítünk kiválasztani az Önnek valót.",
);

export default function LensesPage() {
  const groups = ["Szemüveglencse", "Kontaktlencse"];
  return (
    <>
      <PageHero kicker="Lencsék" title={LENSES.title} image="/media/probalencse-kez.webp" alt="Próbalencse kézben" />

      <section className="mx-auto grid max-w-[90rem] gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:px-12">
        <div className="prose-szol text-lg leading-relaxed text-ink/80">
          {LENSES.basics.map((t, i) => (
            <Focus key={i} delay={i * 0.1}>
              <p>{t}</p>
            </Focus>
          ))}
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <RayDiagram />
        </div>
      </section>

      <section className="bg-paper-2">
        <div className="mx-auto grid max-w-[90rem] gap-px overflow-hidden px-5 py-24 sm:px-8 md:grid-cols-2 lg:px-12">
          {LENSES.kinds.map((k, i) => (
            <Focus key={k.title} delay={(i % 2) * 0.1} className="border-t border-line py-10 md:pr-12">
              <h2 className="font-display text-4xl">{k.title}</h2>
              <p className="mt-4 leading-relaxed text-ink/75">{k.text}</p>
            </Focus>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:px-12">
        <FocusWords text={LENSES.summary} className="max-w-5xl font-display text-3xl leading-[1.15] sm:text-5xl" />
      </section>

      <section className="mx-auto max-w-[90rem] px-5 pb-24 sm:px-8 lg:px-12">
        <Focus>
          <h2 className="max-w-4xl font-display text-[2.4rem] leading-none sm:text-6xl">{LENSES.typesTitle}</h2>
        </Focus>
        {groups.map((g) => (
          <div key={g} className="mt-14">
            <h3 className="text-mist">{g}</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {LENSES.types
                .filter((t) => t.group === g)
                .map((t, i) => (
                  <Focus key={t.name} delay={i * 0.08}>
                    <article className="h-full rounded-[2rem] border border-line bg-paper p-7 transition-colors duration-500 hover:bg-paper-2">
                      <h4 className="font-display text-2xl leading-tight sm:text-3xl">{t.name}</h4>
                      <p className="mt-4 text-[15px] leading-relaxed text-ink/75">{t.text.replace(`${t.name} `, "").replace(/^./, (c) => c.toUpperCase())}</p>
                    </article>
                  </Focus>
                ))}
            </div>
          </div>
        ))}
        <Focus>
          <p className="mt-14 max-w-3xl text-lg leading-relaxed text-ink/80">{LENSES.combine}</p>
        </Focus>
      </section>

      <section className="mx-auto grid max-w-[90rem] items-start gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:px-12">
        <div>
          <Focus>
            <h2 className="font-display text-[2.4rem] leading-none sm:text-6xl">{LENSES.chooseTitle}</h2>
          </Focus>
          <div className="prose-szol mt-10 text-lg leading-relaxed text-ink/80">
            {LENSES.choose.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
          </div>
          <p className="mt-8 font-display text-3xl text-emerald-2">{LENSES.cta1}</p>
        </div>
        <div className="grid gap-4 lg:sticky lg:top-28">
          <Aperture src="/media/probalencse-keszlet.webp" alt="Próbalencse-készlet" className="aspect-[4/3] rounded-[2rem]" />
          <Aperture src="/media/lencsetok.webp" alt="Kontaktlencse-tok és ápolószerek" className="aspect-[4/3] rounded-[2rem]" />
        </div>
      </section>

      <CallBand text={LENSES.cta2} />
    </>
  );
}
