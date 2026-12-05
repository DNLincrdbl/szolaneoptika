import Image from "next/image";
import PageHero from "@/components/PageHero";
import Aperture from "@/components/Aperture";
import CallBand from "@/components/CallBand";
import Focus, { FocusWords } from "@/components/Focus";
import { BrandRun } from "@/components/Blocks";
import { GLASSES } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/szemuvegek",
  "Szemüvegek az egész családnak",
  "Női, férfi és gyerek szemüvegek, dioptriás, kékfényszűrős és olvasószemüvegek prémium márkáktól. Ingyenes illesztés és utóállítás Tápiószelén.",
);

export default function GlassesPage() {
  return (
    <>
      <PageHero kicker="Szemüvegek" title={GLASSES.title} lead={GLASSES.intro[0]} image="/media/keretfal-1.webp" alt="Szemüvegkeretek a falon" />

      <section className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:px-12">
        <div className="relative aspect-[1355/1920] overflow-hidden rounded-[2rem] lg:max-w-[30rem]">
          <Image src="/media/ralph-lauren.webp" alt="Ralph Lauren Eyewear kampány" fill sizes="(min-width: 1024px) 30rem, 100vw" className="object-cover" />
        </div>
        <div className="prose-szol text-lg leading-relaxed text-ink/80">
          {GLASSES.intro.slice(1).map((t, i) => (
            <Focus key={i} delay={i * 0.08}>
              <p>{t}</p>
            </Focus>
          ))}
        </div>
      </section>

      <BrandRun />

      <section className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <Focus>
          <h2 className="max-w-4xl font-display text-[2.4rem] leading-none sm:text-6xl">{GLASSES.stepsTitle}</h2>
        </Focus>
        <ol className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {GLASSES.steps.map((s, i) => (
            <Focus key={s.name} delay={i * 0.1}>
              <li className="flex h-full flex-col rounded-[2rem] bg-paper-2 p-7">
                <svg viewBox="0 0 48 48" className="h-12 w-12 text-emerald" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <circle cx="24" cy="24" r="22" />
                  <circle cx="24" cy="24" r={6 + i * 4} strokeOpacity="0.5" />
                </svg>
                <h3 className="mt-8 font-display text-3xl">{s.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{s.text}</p>
              </li>
            </Focus>
          ))}
        </ol>
      </section>

      <section className="bg-emerald-deep text-paper">
        <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:px-12 lg:py-32">
          <div>
            <Focus>
              <h2 className="font-display text-[2.4rem] leading-none sm:text-6xl">{GLASSES.premiumTitle}</h2>
            </Focus>
            <FocusWords text={GLASSES.premium} className="mt-8 text-xl leading-relaxed text-paper/85" />
          </div>
          <Aperture src="/media/armani-exchange.webp" alt="Armani Exchange szemüveg" className="aspect-[16/9] rounded-[2rem]" />
        </div>
      </section>

      <CallBand text={GLASSES.cta} />
    </>
  );
}
