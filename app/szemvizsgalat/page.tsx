import Image from "next/image";
import PageHero from "@/components/PageHero";
import { Call, Doctor } from "@/components/home/Sections";
import { Pill, Wrap } from "@/components/home/ui";
import { Steps, TypeBand } from "@/components/system/Kit";
import { SITE } from "@/lib/site";
import Licences from "@/components/Licences";
import { EXAM } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/szemvizsgalat",
  "Szemvizsgálat Tápiószelén",
  "Teljes körű szemvizsgálat modern műszerekkel: dioptria-meghatározás, szemnyomásmérés, szemészeti szakorvosi rendelés. Foglaljon időpontot a Szolane Optikában.",
);

/* the four steps, told in full this time: from the shop's own description, tightened */
const STEPS = [
  { title: "Kikérdezés", text: "Átbeszéljük a panaszait, a korábbi szemüvegét, a munkakörülményeit és a szokásait, például hogy mennyi időt tölt monitor előtt. Így a vizsgálatot az Ön igényeire szabjuk." },
  { title: "Gépi mérések", text: "Számítógépes dioptria-meghatározás, szaruhártya-görbület és pupillaátmérő. Fájdalommentes, csak néhány másodperc, és pontos kiindulást ad." },
  { title: "Látásélesség", text: "Próbalencsékkel és olvasótáblával, távolra és közelre. Ön csak annyit mond, melyik kép élesebb. Szükség esetén érintésmentes szemnyomásmérést is végzünk." },
  { title: "Eredmény", text: "Részletesen megbeszéljük, mit találtunk, és személyre szabott szemüveg- vagy kontaktlencse-ajánlást adunk. Ha indokolt, szemfenékvizsgálatot is javaslunk." },
];

const AGES = [
  { title: "Gyerekeknek.", text: "A rejtett látásprobléma tanulási nehézséget okozhat. Iskolakezdés előtt érdemes megnézni.", src: "/media/vizsgalat-gyerek.webp", alt: "Gyermek szemvizsgálata" },
  { title: "Felnőtteknek.", text: "A rendszeres ellenőrzés a zöld- és szürkehályog korai felismerésében is segít.", src: "/media/probalencse-kez.webp", alt: "Próbalencse a vizsgálaton" },
];

/** The eye test: what happens, when not to wait, for whom, the eye doctor, the licences. */
export default function ExamPage() {
  return (
    <>
      <PageHero
        title="Szemvizsgálat."
        lead="Nem csak dioptriát mérünk: képet kapunk a szeme egészségéről is. Modern műszerekkel, gyorsan, fájdalommentesen, és minden lépést elmagyarázunk."
        image="/media/foropter.webp"
        alt="Szemvizsgálat foropterrel"
        imgClass="object-[50%_35%]"
      >
        <Pill href={SITE.phones[0].href} tone="emerald">
          Időpontot kérek
        </Pill>
        <Pill href="#szemesz" tone="line" className="text-emerald-deep">
          Szemészeti rendelés
        </Pill>
      </PageHero>

      <TypeBand
        lines={["Pontosan mérünk,", "érthetően mondjuk."]}
        cards={[
          { src: "/media/probalencse-kez.webp", alt: "Próbalencse kézben" },
          { src: "/media/vizsgalat-gyerek.webp", alt: "Gyermek a vizsgálaton", pos: "object-[40%_40%]" },
        ]}
      >
        <p>A rendszeres kontroll segít időben felismerni a látásromlást, mielőtt fejfájást, szemfáradtságot vagy homályos látást okozna. A pontos dioptria kényelmesebb munkát, biztonságosabb vezetést és nyugodtabb pihenést jelent.</p>
        <p>Ha bizonytalan, szüksége van-e vizsgálatra, már ez is jó ok arra, hogy bejelentkezzen. A kapott eredmények alapján szemüveget, kontaktlencsét vagy speciális munkaszemüveget javaslunk.</p>
      </TypeBand>

      <Steps title="Így zajlik a vizsgálat." lead="Négy lépés, sietség nélkül. Végig elmondjuk, mi történik." items={STEPS} />

      {/* when not to wait */}
      <section className="pb-24 sm:pb-32">
        <Wrap>
          <div className="grid gap-10 focus-in rounded-[28px] bg-emerald-deep p-8 text-paper sm:p-12 lg:grid-cols-[1fr_1.4fr] lg:p-16">
            <div>
              <h2 className="h-section">Mikor ne várjon?</h2>
              <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-paper/65">Ezeknél a panaszoknál, ütés után vagy családi szembetegség esetén jöjjön mielőbb.</p>
            </div>
            <ul className="flex flex-wrap content-start gap-2 lg:pt-2">
              {EXAM.symptoms.map((s) => (
                <li key={s} className="rounded-full border border-paper/20 px-5 py-2.5 text-[16px] font-semibold first-letter:uppercase">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Wrap>
      </section>

      {/* for whom */}
      <section className="pb-24 sm:pb-32">
        <Wrap className="grid gap-3 lg:grid-cols-2">
          {AGES.map((a) => (
            <article key={a.title} className="relative flex min-h-[30rem] flex-col justify-end overflow-hidden focus-in rounded-[28px] bg-emerald-deep sm:min-h-[36rem]">
              <Image src={a.src} alt={a.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/90 via-emerald-deep/25 to-transparent" />
              <div className="relative max-w-md p-7 text-paper sm:p-10">
                <h2 className="h-card">{a.title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-paper/75">{a.text}</p>
              </div>
            </article>
          ))}
        </Wrap>
      </section>

      <Doctor />
      <Licences className="pb-24 sm:pb-32" />
      <Call title="Foglaljon szemvizsgálatot." />
    </>
  );
}
