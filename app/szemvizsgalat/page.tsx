import PageHero from "@/components/PageHero";
import Phoropter from "@/components/Phoropter";
import Aperture from "@/components/Aperture";
import CallBand from "@/components/CallBand";
import Licences from "@/components/Licences";
import Focus, { FocusWords } from "@/components/Focus";
import { DoctorBand } from "@/components/Blocks";
import { EXAM } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/szemvizsgalat",
  "Szemvizsgálat Tápiószelén",
  "Teljes körű szemvizsgálat modern műszerekkel: dioptria-meghatározás, szemnyomásmérés, szemészeti szakorvosi rendelés. Foglaljon időpontot a Szolane Optikában.",
);

export default function ExamPage() {
  return (
    <>
      <PageHero kicker="Szemvizsgálat" title={EXAM.title} image="/media/foropter.webp" alt="Szemvizsgálat foropterrel" />

      <section className="mx-auto grid max-w-[90rem] gap-10 px-5 pb-24 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
        {EXAM.intro.map((t, i) => (
          <Focus key={i} delay={i * 0.1}>
            <p className={i === 0 ? "font-display text-2xl leading-[1.2] sm:text-4xl" : "text-lg leading-relaxed text-ink/75 lg:pt-3"}>{t}</p>
          </Focus>
        ))}
      </section>

      {/* when to come in now */}
      <section className="bg-paper-2">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:px-12">
          <div>
            <Focus>
              <h2 className="font-display text-[2.4rem] leading-none sm:text-6xl">
                Mikor ne <span className="text-emerald-2">várjon?</span>
              </h2>
            </Focus>
            <ul className="mt-10 grid border-t border-ink/15 sm:grid-cols-2 sm:gap-x-8">
              {EXAM.symptoms.map((s) => (
                <li key={s} className="flex items-center gap-3 border-b border-ink/15 py-3.5 text-lg">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <Focus>
            <p className="text-lg leading-relaxed text-ink/80">{EXAM.urgent}</p>
          </Focus>
        </div>
      </section>

      <section className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:px-12 lg:py-32">
        <Aperture src="/media/vizsgalat-gyerek.webp" alt="Gyermek szemvizsgálata" className="aspect-[4/5] rounded-[2rem]" />
        <div className="prose-szol">
          <FocusWords text={EXAM.more[0]} className="font-display text-3xl leading-[1.18] sm:text-[2.6rem]" />
          <p className="mt-8 text-lg leading-relaxed text-ink/75">{EXAM.more[1]}</p>
        </div>
      </section>

      <Phoropter title={EXAM.stepsTitle} steps={EXAM.steps} />
      <DoctorBand />
      <Licences />
      <CallBand text={EXAM.cta} />
    </>
  );
}
