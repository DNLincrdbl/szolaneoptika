import PageHero from "@/components/PageHero";
import Aperture from "@/components/Aperture";
import CallBand from "@/components/CallBand";
import Licences from "@/components/Licences";
import Focus, { FocusWords } from "@/components/Focus";
import { ABOUT } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/rolunk",
  "Rólunk",
  "A Szolane Optika családi vállalkozás Tápiószelén: szakértelem, gondos odafigyelés és ezermester precizitás a tiszta, kényelmes látásért.",
);

export default function AboutPage() {
  const [first, second] = ABOUT.sections;
  return (
    <>
      <PageHero kicker={ABOUT.title} title={first.title} lead={first.text[0]} image="/media/bolt-vizsgalo.webp" alt="A Szolane Optika vizsgálóhelyisége" />

      <section className="mx-auto max-w-[90rem] px-5 pb-24 sm:px-8 lg:px-12">
        <FocusWords text={first.text[1]} className="max-w-6xl font-display text-3xl leading-[1.15] sm:text-5xl lg:text-[3.4rem]" />
      </section>

      <section className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:px-12 lg:pb-32">
        <Aperture src="/media/keretvalasztas-gyerek.webp" alt="Keretválasztás gyermekkel" className="aspect-[4/5] rounded-[2rem]" />
        <div>
          <Focus>
            <p className="text-mist">A kezdetek</p>
          </Focus>
          <Focus delay={0.1}>
            <p className="mt-5 font-display text-3xl leading-[1.2] sm:text-[2.6rem]">{second.text[0]}</p>
          </Focus>
        </div>
      </section>

      <Licences />
      <CallBand text="Lépjen most: foglaljon időpontot vagy látogasson el üzletünkbe!" />
    </>
  );
}
