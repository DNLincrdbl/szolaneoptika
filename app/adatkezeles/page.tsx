import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = { ...pageMeta("/adatkezeles", "Adatkezelési tájékoztató", "A Szolane Optika weboldalának adatkezelési tájékoztatója a kapcsolatfelvételi űrlaphoz."), robots: { index: false } };

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-36 pb-24 sm:px-8 sm:pt-44">
      <h1 className="font-display text-6xl leading-none">Adatkezelési tájékoztató</h1>
      <div className="prose-szol mt-10 space-y-8 leading-relaxed text-ink/80 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:text-ink">
        <section>
          <h2>Adatkezelő</h2>
          <p>
            {SITE.company} ({SITE.name}), {SITE.address.full}. E-mail: {SITE.email}. Telefon: {SITE.phones[0].label}.
          </p>
        </section>
        <section>
          <h2>Milyen adatokat kezelünk?</h2>
          <p>A kapcsolatfelvételi űrlapon megadott nevet, e-mail címet, telefonszámot (ha megadja), az üzenet tárgyát és szövegét.</p>
        </section>
        <section>
          <h2>Mi célból és milyen jogalapon?</h2>
          <p>Kizárólag megkeresésének megválaszolása és az időpont egyeztetése céljából, az Ön hozzájárulása alapján (GDPR 6. cikk (1) a)). A hozzájárulás bármikor visszavonható.</p>
        </section>
        <section>
          <h2>Meddig őrizzük?</h2>
          <p>A megkeresés lezárásáig, legfeljebb egy évig, ezt követően töröljük, kivéve, ha jogszabály hosszabb megőrzést ír elő.</p>
        </section>
        <section>
          <h2>Kinek adjuk át?</h2>
          <p>Adatait harmadik félnek nem adjuk át. Az üzenet e-mailben jut el hozzánk, a levelezést e-mail szolgáltatónk kezeli.</p>
        </section>
        <section>
          <h2>Az Ön jogai</h2>
          <p>
            Kérhet tájékoztatást, helyesbítést, törlést, az adatkezelés korlátozását, és tiltakozhat az adatkezelés ellen a {SITE.email} címen. Panaszával a Nemzeti
            Adatvédelmi és Információszabadság Hatósághoz (1055 Budapest, Falk Miksa utca 9–11., www.naih.hu) fordulhat.
          </p>
        </section>
        <section>
          <h2>Sütik és térkép</h2>
          <p>A weboldal nem használ követő vagy hirdetési sütiket. A Kapcsolat oldalon beágyazott Google Térkép a Google saját adatkezelési szabályai szerint működik.</p>
        </section>
      </div>
    </article>
  );
}
