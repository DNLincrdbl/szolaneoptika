import Image from "next/image";
import PageHero from "@/components/PageHero";
import { Call } from "@/components/home/Sections";
import { BrandDeck } from "@/components/home/BrandDeck";
import { ScrollSpec } from "@/components/home/Layers";
import { Pill, Wrap } from "@/components/home/ui";
import { Rows, Steps, TypeBand } from "@/components/system/Kit";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/szemuvegek",
  "Szemüvegek az egész családnak",
  "Női, férfi és gyerek szemüvegek, dioptriás, kékfényszűrős és olvasószemüvegek prémium márkáktól. Ingyenes illesztés és utóállítás Tápiószelén.",
);

/* what we adjust when the pair is handed over: the 3D walk on this page */
const FIT = [
  { title: "Orrtámasz", text: "Úgy állítjuk, hogy a súly egyenletesen üljön az orrnyergen, és semmi ne nyomja." },
  { title: "Szárhossz", text: "A szár vége a füle mögött simul, így a keret nem csúszik le, ha lehajol." },
  { title: "Dőlésszög", text: "A lencse a szeméhez képest a megfelelő szögben áll, hogy a lencse közepén át nézzen." },
  { title: "Utóállítás", text: "A csavarokat és a zsanérokat később is díjmentesen ellenőrizzük és utánahúzzuk." },
];

const STEPS = [
  { title: "Beszélgetés", text: "Röviden átbeszéljük a látásproblémáit, szokásait és munkakörülményeit, hogy pontos képet kapjunk az igényeiről." },
  { title: "Vizsgálat", text: "Tapasztalt szakembereink modern műszerekkel mérnek, majd szubjektív vizsgálattal finomítják az eredményt a legélesebb, legkényelmesebb látásért." },
  { title: "Keret és lencse", text: "Olyan formát, színt és méretet keresünk, amely illik az arcához és a mindennapjaihoz, és együtt választjuk ki a lencsetípust." },
  { title: "Illesztés és átadás", text: "Az arcára igazítjuk, megmutatjuk a helyes tisztítást és tárolást, és később is számíthat ránk." },
];

const PROMISES = [
  { title: "Garancia", text: "Minden termékünkre megbízható garanciát vállalunk, hogy hosszú távon is nyugodt lehessen." },
  { title: "Ingyenes illesztés", text: "Az új szemüveget pontosan az arcára igazítjuk: orrtámasz, szárhossz, dőlésszög." },
  { title: "Díjmentes utóállítás", text: "Ha később lazul vagy elmozdul, egyszerűen nézzen be, és ingyen beállítjuk." },
  { title: "Gyors elkészítés", text: "Gyors elkészítési idővel dolgozunk, sorban állás és felesleges várakozás nélkül." },
];

/** Frames: the range, the brands, how a pair is fitted, the way to it, and what comes with every pair. */
export default function GlassesPage() {
  return (
    <>
      <PageHero
        title="Szemüvegek."
        lead="Női, férfi és gyerek keretek prémium márkáktól, a visszafogott klasszikustól a merész, trendi darabokig. Dioptriás, kékfényszűrős és olvasószemüvegek egy helyen."
        image="/media/ralph-lauren.webp"
        alt="Ralph Lauren szemüveg"
        imgClass="object-[50%_32%]"
      >
        <Pill href={SITE.phones[0].href} tone="emerald">
          Hívjon minket
        </Pill>
        <Pill href="#marka" tone="line" className="text-emerald-deep">
          Márkáink
        </Pill>
      </PageHero>

      <TypeBand
        lines={["Klasszikus vagy merész,", "az Ön arcához igazítva."]}
        cards={[
          { src: "/media/stock/szemuveg-ezust.webp", alt: "Ezüst fémkeret" },
          { src: "/media/stock/szemuveg-portre.webp", alt: "Nő fekete keretes szemüvegben", pos: "object-[60%_35%]" },
        ]}
      >
        <p>Segítünk megtalálni azt a szemüveget, amely nemcsak jól áll, hanem illik az életstílusához és a szokásaihoz is. Dioptriás szemüvegeinkhez kizárólag minőségi, precízen csiszolt lencséket használunk.</p>
        <p>Szakértő kollégáink az arcformájához, színeihez és egyéniségéhez illő keretet keresik. Nyugodt, barátságos légkörben, türelmesen válaszolunk minden kérdésére.</p>
      </TypeBand>

      {/* an editorial picture, full width */}
      <section className="pb-24 sm:pb-32">
        <Wrap>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-emerald-deep focus-in sm:aspect-auto sm:h-[min(88svh,58rem)] sm:min-h-[26rem]">
            <Image src="/media/stock/szemuveg-par.webp" alt="Két fiatal divatos szemüvegben" fill sizes="100vw" className="object-cover object-[42%_30%] sm:object-[50%_30%]" />
          </div>
        </Wrap>
      </section>

      <ScrollSpec id="illesztes" title="Az arcára szabva." lead="Átadáskor négy dolgot állítunk be, hogy a szemüveg egész nap kényelmes legyen." parts={FIT} story="fit" />

      <div id="marka" className="scroll-mt-16">
        <BrandDeck />
      </div>

      <Steps title="Lépésről lépésre." lead="A vizsgálattól a kész szemüvegig, nyugodtan és átláthatóan." items={STEPS} />

      <Rows title="Minden szemüveg mellé." items={PROMISES} />

      <Call title="Próbálja fel nálunk." />
    </>
  );
}
