import PageHero from "@/components/PageHero";
import Glasses from "@/components/system/Glasses";
import { Call } from "@/components/home/Sections";
import { Wrap } from "@/components/home/ui";
import { Rows, TypeBand } from "@/components/system/Kit";
import Licences from "@/components/Licences";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/rolunk",
  "Rólunk",
  "A Szolane Optika családi vállalkozás Tápiószelén: szakértelem, gondos odafigyelés és ezermester precizitás a tiszta, kényelmes látásért.",
);

const VALUES = [
  { title: "Pontos vizsgálat", text: "Modern műszerekkel és a szemészeti szakorvossal együtt. Nemcsak dioptriát mérünk, hanem képet kapunk a szeme egészségéről is." },
  { title: "Személyes tanácsadás", text: "Segítünk megtalálni az egyéniségéhez és igényeihez illő szemüveget vagy kontaktlencsét. Nyugodtan, türelmesen, minden kérdésére válaszolva." },
  { title: "Ezermester precizitás", text: "Finom beállítások, apró részletek, gondos kézimunka. A pontos méréstől a kész szemüveg átadásáig végigkísérjük a folyamatot." },
];

/** Who we are: one sentence, the story, the photos, what we stand for, the licences. */
export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Rólunk."
        lead="Családi vállalkozás Tápiószelén. Barátságos, szakértői kiszolgálással várunk mindenkit, aki élesebb látásra és kényelmes szemüvegre vágyik."
        image="/media/bolt-falak.webp"
        alt="A Szolane Optika keretfalai"
        imgClass="object-[50%_40%]"
      />

      <TypeBand
        lines={["Ahol a szakértelem", "és a figyelem találkozik."]}
        cards={[
          { src: "/media/bolt-vizsgalo.webp", alt: "A vizsgálóhelyiség" },
          { src: "/media/keretfal-2.webp", alt: "Keretfal az üzletben" },
        ]}
      >
        <p>A Szolane Optika egy kis, családi vállalkozás álmaként indult, ahol a szemüveg soha nem csupán használati tárgy, hanem mindennapi társ.</p>
        <p>Ezermester múltunk miatt mindig vonzott a precíz munka, a finom beállítások és az apró részletek világa. Ezt a szemléletet vittük át a látásjavításba.</p>
      </TypeBand>

      {/* the moment: the shop as a pair of glasses, one lens each for the two ends of the job */}
      <section className="pb-24 sm:pb-36">
        <Wrap className="px-3 sm:px-10 lg:px-24">
          <Glasses
            left={{ src: "/media/bolt-vizsgalo.webp", alt: "A vizsgálóhelyiség", title: "A vizsgálótól", text: "a pontos méréssel kezdünk," }}
            right={{ src: "/media/keretvalasztas-gyerek.webp", alt: "Keretválasztás", title: "az átadásig.", text: "és végigkísérjük, amíg kész a szemüvege." }}
          />
        </Wrap>
      </section>

      <Rows title="Amiben hiszünk." items={VALUES} className="pb-12" />

      <Licences />
      <Call />
    </>
  );
}
