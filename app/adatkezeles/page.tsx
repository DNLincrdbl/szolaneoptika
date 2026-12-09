import PageHero from "@/components/PageHero";
import { Wrap } from "@/components/home/ui";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = { ...pageMeta("/adatkezeles", "Adatkezelési tájékoztató", "A Szolane Optika weboldalának adatkezelési tájékoztatója a kapcsolatfelvételi űrlaphoz."), robots: { index: false } };

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Adatkezelés." lead="A kapcsolatfelvételi űrlaphoz tartozó tájékoztató." />
      <section className="pt-24 pb-24 sm:pt-32 sm:pb-32">
        <Wrap className="px-5 sm:px-8">
          <div className="grid gap-3 border-t border-ink/10 py-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-ink">Adatkezelő</h2>
            <p className="text-[16px] leading-relaxed text-ink/70">{SITE.company} ({SITE.name}), {SITE.address.full}. E-mail: {SITE.email}. Telefon: {SITE.phones[0].label}.</p>
          </div>
          <div className="grid gap-3 border-t border-ink/10 py-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-ink">Milyen adatokat kezelünk?</h2>
            <p className="text-[16px] leading-relaxed text-ink/70">A kapcsolatfelvételi űrlapon megadott nevet, e-mail címet, telefonszámot (ha megadja), az üzenet tárgyát és szövegét.</p>
          </div>
          <div className="grid gap-3 border-t border-ink/10 py-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-ink">Mi célból és milyen jogalapon?</h2>
            <p className="text-[16px] leading-relaxed text-ink/70">Kizárólag megkeresésének megválaszolása és az időpont egyeztetése céljából, az Ön hozzájárulása alapján (GDPR 6. cikk (1) a)). A hozzájárulás bármikor visszavonható.</p>
          </div>
          <div className="grid gap-3 border-t border-ink/10 py-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-ink">Meddig őrizzük?</h2>
            <p className="text-[16px] leading-relaxed text-ink/70">A megkeresés lezárásáig, legfeljebb egy évig, ezt követően töröljük, kivéve, ha jogszabály hosszabb megőrzést ír elő.</p>
          </div>
          <div className="grid gap-3 border-t border-ink/10 py-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-ink">Kinek adjuk át?</h2>
            <p className="text-[16px] leading-relaxed text-ink/70">Adatait harmadik félnek nem adjuk át. Az üzenet e-mailben jut el hozzánk, a levelezést e-mail szolgáltatónk kezeli.</p>
          </div>
          <div className="grid gap-3 border-t border-ink/10 py-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-ink">Az Ön jogai</h2>
            <p className="text-[16px] leading-relaxed text-ink/70">Kérhet tájékoztatást, helyesbítést, törlést, az adatkezelés korlátozását, és tiltakozhat az adatkezelés ellen a {SITE.email} címen. Panaszával a Nemzeti Adatvédelmi és Információszabadság Hatósághoz (1055 Budapest, Falk Miksa utca 9–11., www.naih.hu) fordulhat.</p>
          </div>
          <div className="grid gap-3 border-t border-ink/10 py-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-ink">Sütik és térkép</h2>
            <p className="text-[16px] leading-relaxed text-ink/70">A weboldal nem használ követő vagy hirdetési sütiket. A Kapcsolat oldalon beágyazott Google Térkép a Google saját adatkezelési szabályai szerint működik.</p>
          </div>
        </Wrap>
      </section>
    </>
  );
}
