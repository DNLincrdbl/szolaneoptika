import Image from "next/image";
import PageHero from "@/components/PageHero";
import { Call } from "@/components/home/Sections";
import { Head, Wrap } from "@/components/home/ui";
import { Converging, Diverging } from "@/components/lenses/Diagrams";
import LensTypes from "@/components/lenses/LensTypes";
import { Rows, TypeBand } from "@/components/system/Kit";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/lencsek",
  "Lencsék – szemüveg- és kontaktlencse típusok",
  "Egyfókuszú, progresszív, fényre sötétedő és kékfényszűrős szemüveglencsék, napi, havi és éves kontaktlencsék. Segítünk kiválasztani az Önnek valót.",
);

const CONTACTS = [
  { fig: "1", unit: "nap", name: "Napi kontaktlencse", text: "Reggel beteszi, este kidobja. Sporthoz és utazáshoz ideális." },
  { fig: "1", unit: "hónap", name: "Havi kontaktlencse", text: "Mindennapi viselésre a legkedvezőbb. Esténként tisztítani és tokban tárolni kell." },
  { fig: "1", unit: "év", name: "Éves kontaktlencse", text: "Különleges dioptriákra és egyedi igényekre. Gondos ápolást kíván." },
];

const PICKS = [
  ["Egész nap monitort néz", "Kékfényszűrős lencse"],
  ["Közelre és távolra is rosszabbul lát", "Progresszív lencse"],
  ["Sokat jár ki-be a szabadba", "Fényre sötétedő lencse"],
  ["Sportol, vagy nem szeretne szemüveget", "Napi kontaktlencse"],
  ["Csak olvasáshoz vagy csak vezetéshez kell", "Egyfókuszú lencse"],
];

/* what to weigh up, from the shop's own advice, told as Ön */
const CHOOSE = [
  { title: "Az életmódja", text: "Más lencse ideális irodai munkához, más az éjszakai vezetéshez, és megint más, ha aktív, sportos életet él vagy főleg beltérben van." },
  { title: "A bevonatok", text: "Éjszakai vezetéshez a tükröződéscsökkentő réteg óriási különbség. Monitor előtt a kékfényszűrő csökkentheti a szemfáradtságot, a karcálló réteg pedig tovább tartja szépen a lencsét." },
  { title: "A vastagság", text: "Erősebb dioptriánál a vékonyított lencse esztétikusabb és kényelmesebb. A költségvetése szerint segítünk megtalálni a jó ár–érték arányt." },
  { title: "A friss vizsgálat", text: "A rosszul beállított dioptria fejfájást, fáradtságot és homályos látást okozhat. A pontos vizsgálat feltárja a dioptriát, a cilinderértéket és a rejtett problémákat is." },
];

/** Lenses explained with drawings instead of paragraphs: how light bends, what each lens does, which one suits whom. */
export default function LensesPage() {
  return (
    <>
      <PageHero
        title="Lencsék."
        lead="Szemüveg- és kontaktlencsék: egyfókuszú, multifokális, fényre sötétedő, kékfényszűrős, napi, havi és éves. Segítünk kiválasztani azt, amelyik a mindennapjaihoz illik."
        image="/media/probalencse-keszlet.webp"
        alt="Próbalencse-készlet"
        imgClass="object-[50%_45%]"
      />

      <TypeBand
        lines={["A keret a külső,", "a lencse a lényeg."]}
        cards={[
          { src: "/media/kontaktlencse.webp", alt: "Kontaktlencse ujjbegyen" },
          { src: "/media/probalencse-kez.webp", alt: "Próbalencse kézben" },
        ]}
      >
        <p>A lencse görbe felületei megváltoztatják a rajta áthaladó fény útját: egy pontba gyűjtik vagy szétterítik. Ezt nevezzük fénytörésnek, és ezen múlik, hogy élesen lát-e.</p>
        <p>A modern szemüveglencsék speciális bevonatot is kaphatnak: tükröződéscsökkentő, karcálló, kékfényszűrő vagy fényre sötétedő réteget, amely növeli a kényelmet és védi a szemet.</p>
      </TypeBand>

      {/* the two basic forms */}
      <section className="pb-24 sm:pb-32">
        <Wrap>
          <Head title={<>Két alapforma.</>} lead="Minden szemüveglencse e kettő egyike. A dioptria előjele mutatja, melyik." />
          <div className="mt-12 grid gap-3 md:grid-cols-2">
            {[
              { D: Converging, sign: "+", name: "Gyűjtőlencse", use: "Távollátásra", text: "Középen vastagabb, és egy pontba gyűjti a fényt." },
              { D: Diverging, sign: "−", name: "Szórólencse", use: "Rövidlátásra", text: "A szélén vastagabb, és szétteríti a fényt." },
            ].map(({ D, sign, name, use, text }) => (
              <article key={name} className="flex flex-col justify-between gap-8 focus-in rounded-[28px] bg-paper-2 p-7 sm:p-10">
                <D className="w-full" />
                <div className="flex items-end justify-between gap-6">
                  <div>
                    <h3 className="h-card text-ink">{name}</h3>
                    <p className="mt-2 max-w-xs text-[15px] text-ink/65">
                      {text} {use}.
                    </p>
                  </div>
                  <p className="fig text-[clamp(5rem,9vw,8rem)] text-emerald" aria-label={`${sign} dioptria`}>
                    {sign}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      {/* the four spectacle lenses, one stage */}
      <section className="pb-24 sm:pb-32">
        <Wrap>
          <Head title={<>Szemüveglencsék.</>} lead="Válasszon egy típust, és megmutatjuk, mit csinál." className="mb-12" />
          <LensTypes />
        </Wrap>
      </section>

      {/* contact lenses: the figure is how long one pair lasts */}
      <section className="pb-24 sm:pb-32">
        <Wrap>
          <Head title={<>Kontaktlencsék.</>} lead="A különbség az, hogy meddig hordható egy pár." className="mb-12" />
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <div className="relative min-h-[22rem] overflow-hidden focus-in rounded-[28px] md:col-span-2 lg:col-span-1">
              <Image src="/media/kontaktlencse.webp" alt="Kontaktlencse ujjbegyen" fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover" />
            </div>
            {CONTACTS.map((c) => (
              <article key={c.name} className="flex min-h-[22rem] flex-col justify-between focus-in rounded-[28px] bg-paper-2 p-7 text-ink sm:p-8">
                <p className="fig text-[clamp(5rem,8vw,7rem)] text-emerald">
                  {c.fig}
                  <span className="ml-2 text-[0.38em] tracking-[-0.03em]">{c.unit}</span>
                </p>
                <div>
                  <h3 className="text-xl font-bold tracking-[-0.02em]">{c.name}</h3>
                  <p className="mt-2 min-h-[3lh] text-[15px] leading-relaxed text-ink/60">{c.text}</p>
                </div>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      {/* which one: a life, and the lens for it */}
      <section className="pb-24 sm:pb-32">
        <Wrap>
          <Head title={<>Melyik illik Önhöz?</>} lead="Kiindulásnak. A pontos választ a vizsgálat adja meg." className="mb-10" />
          <dl className="mx-3 border-t border-line sm:mx-5">
            {PICKS.map(([life, lens]) => (
              <div key={life} className="grid gap-1 border-b border-line py-6 sm:grid-cols-2 sm:items-baseline sm:gap-8 sm:py-8">
                <dt className="text-[clamp(1.25rem,2.2vw,1.75rem)] font-semibold tracking-[-0.025em] text-ink/55">{life}</dt>
                <dd className="text-[clamp(1.25rem,2.2vw,1.75rem)] font-bold tracking-[-0.025em] text-emerald">{lens}</dd>
              </div>
            ))}
          </dl>
        </Wrap>
      </section>

      <Rows title="Mire figyeljen?" lead="Ne egyedül döntsön: kérdezzen bátran, a személyre szabott tanács a kulcs." items={CHOOSE} />

      <Call title="Válasszunk együtt." lead="Egy alapos vizsgálat után megmondjuk, melyik lencse illik Önhöz." />
    </>
  );
}
