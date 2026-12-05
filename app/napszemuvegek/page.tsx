import PageHero from "@/components/PageHero";
import Aperture from "@/components/Aperture";
import CallBand from "@/components/CallBand";
import FaceShapes from "@/components/FaceShapes";
import Focus from "@/components/Focus";
import { SUN } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/napszemuvegek",
  "Napszemüvegek UV400 védelemmel",
  "Dioptriás és dioptria nélküli napszemüvegek, polarizált lencsék, vezetéshez és sporthoz ajánlott modellek. Arcforma szerinti tanácsadás a Szolane Optikában.",
);

export default function SunPage() {
  return (
    <>
      <PageHero kicker="Napszemüvegek" title={SUN.title} lead={SUN.intro[0]} image="/media/napszemuveg-sziv.webp" alt="Nő szív alakú napszemüvegben" />

      <section className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:px-12">
        <Focus>
          <p className="font-display text-3xl leading-[1.2] sm:text-4xl">{SUN.intro[1]}</p>
        </Focus>
        <Aperture src="/media/napszemuveg-asztal.webp" alt="Napszemüvegek az asztalon" className="aspect-[3/2] rounded-[2rem]" />
      </section>

      <section className="mx-auto max-w-[90rem] px-5 pb-24 sm:px-8 lg:px-12">
        <Focus>
          <h2 className="mb-12 max-w-4xl font-display text-[2.4rem] leading-none sm:text-6xl">{SUN.guideTitle}</h2>
        </Focus>
        <FaceShapes />
      </section>

      <section className="mx-auto max-w-[90rem] px-5 pb-24 sm:px-8 lg:px-12">
        <div className="divide-y divide-line border-y border-line">
          {SUN.topics.map((t) => (
            <Focus key={t.title}>
              <article className="grid gap-4 py-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
                <h3 className="font-display text-4xl leading-tight">{t.title}</h3>
                <p className="text-lg leading-relaxed text-ink/75">{t.text}</p>
              </article>
            </Focus>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[90rem] gap-4 px-5 pb-24 sm:px-8 md:grid-cols-2 lg:px-12">
        <Aperture src="/media/napszemuveg-szabadban.webp" alt="Napszemüveg a szabadban" className="aspect-[4/3] rounded-[2rem]" />
        <Aperture src="/media/bolt-napszemuveg-allvany.webp" alt="Napszemüvegek az üzletben" className="aspect-[4/3] rounded-[2rem]" />
      </section>

      <CallBand text={SUN.cta} />
    </>
  );
}
