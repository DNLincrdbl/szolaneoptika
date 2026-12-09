import Image from "next/image";
import PageHero from "@/components/PageHero";
import FaceShapes from "@/components/FaceShapes";
import { Call } from "@/components/home/Sections";
import { Wrap } from "@/components/home/ui";
import { Rows, TypeBand } from "@/components/system/Kit";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/napszemuvegek",
  "Napszemüvegek UV400 védelemmel",
  "Dioptriás és dioptria nélküli napszemüvegek, polarizált lencsék, vezetéshez és sporthoz ajánlott modellek. Arcforma szerinti tanácsadás a Szolane Optikában.",
);

/** Photo cards: the photo fills the card, the words sit on its empty, light part. */
const CARDS: { title: string; text: string; src: string; alt: string; pos: string; span: string; bg?: string; bottom?: boolean }[] = [
  { title: "Sporthoz.", text: "Ívelt, könnyű, ütésálló keret, ami nem csúszik le.", src: "/media/stock/napszemuveg-sport.jpg", alt: "Fekete sport napszemüveg", pos: "object-[60%_70%]", span: "" },
  { title: "Dioptriával is.", text: "Saját dioptriájával készítjük el, így napszemüvegben is élesen lát.", src: "/media/stock/szemuveg-kezben-tenger.jpg", alt: "Kézben tartott szemüveg, a lencsén át élesen látszik a tenger", pos: "object-[50%_40%]", span: "", bottom: true },
  { title: "Polarizált lencse.", text: "Vezetéshez és vízpartra: kiszűri az útról és a vízről visszaverődő csillogást.", src: "/media/stock/napszemuveg-kave.jpg", alt: "Aranykeretes kerek napszemüveg az asztalon, kávé mellett", pos: "object-[50%_75%]", span: "" },
];

/** The light spectrum from 200 to 700 nm: the UV wave stops at the 400 nm line, visible light passes. */
function UvScale() {
  const x = (nm: number) => 20 + ((nm - 200) * 560) / 500;
  const wave = (from: number, to: number, amp: number, len: number) => {
    let d = "";
    for (let nm = from; nm <= to; nm += 2) {
      const px = x(nm);
      const py = 60 + Math.sin(((nm - from) / len) * Math.PI * 2) * amp;
      d += `${d ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`;
    }
    return d;
  };
  return (
    <svg viewBox="0 0 600 150" className="w-full" role="img" aria-label="A 400 nanométer alatti UV-sugárzást a lencse kiszűri, a látható fény átjut.">
      <defs>
        <pattern id="uv-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--gold)" strokeWidth="1.5" strokeOpacity="0.45" />
        </pattern>
      </defs>
      <rect x={x(200)} y="14" width={x(400) - x(200)} height="92" fill="url(#uv-hatch)" />
      <path d={wave(200, 400, 26, 22)} fill="none" stroke="var(--gold)" strokeWidth="2" strokeOpacity="0.6" />
      <path d={wave(400, 700, 26, 60)} fill="none" stroke="var(--paper)" strokeWidth="2.5" />
      <line x1={x(400)} y1="4" x2={x(400)} y2="112" stroke="var(--gold)" strokeWidth="2.5" />
      <line x1={x(200)} y1="120" x2={x(700)} y2="120" stroke="var(--paper)" strokeOpacity="0.3" />
      {[200, 300, 400, 500, 600, 700].map((nm) => (
        <g key={nm}>
          <line x1={x(nm)} y1="116" x2={x(nm)} y2="124" stroke="var(--paper)" strokeOpacity="0.5" />
          <text x={x(nm)} y="142" textAnchor="middle" fontSize="12" fill="var(--paper)" fillOpacity={nm === 400 ? 1 : 0.5} fontWeight={nm === 400 ? 700 : 400}>
            {nm}
          </text>
        </g>
      ))}
      <text x={x(300)} y="10" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--gold)">UV · kiszűrve</text>
      <text x={x(550)} y="10" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--paper)">látható fény · átjut</text>
    </svg>
  );
}

/* the shop's longer advice, told to the visitor as Ön */
const TOPICS = [
  { title: "Polarizált lencse", text: "Kiszűri a vízszintesen érkező, vakító visszaverődést vízparton, havon, városi forgalomban és vezetés közben. Tisztább, kontrasztosabb képet ad, és csökkenti a szemfáradtságot. Egyes kijelzők, például a műszerfal vagy a telefon, nehezebben olvashatók rajta, ezért érdemes kipróbálni." },
  { title: "Vezetéshez", text: "Jó kontraszt, torzításmentes kép és megbízható UV-védelem kell. A túl sötét lencse alagútban és árnyékos szakaszon zavaró, ezért közepes sötétségű, szürke vagy barna lencsét javaslunk. A keret ne takarja a perifériás látást, és ne csússzon le fékezéskor." },
  { title: "Sporthoz", text: "Ívelt, az arcot körülölelő forma, amely oldalról is véd a naptól, a széltől és a portól. Könnyű, rugalmas keret csúszásgátló orr- és szárbetéttel, ütésálló, karcálló lencsével. Változó fényben a cserélhető vagy a fényre sötétedő lencse praktikus." },
  { title: "Hosszú távra", text: "Egy jó napszemüveg egészségügyi befektetés is: a minőségi lencse kevésbé fárasztja a szemet. Próbáláskor mozgassa a fejét, nézzen fel, le és oldalra, és figyelje, mennyire stabil a keret az orrnyergen." },
];

/** Sunglasses: what protects, what suits which day, and which shape suits which face. */
export default function SunPage() {
  return (
    <>
      <PageHero
        title="Napszemüvegek."
        lead="UV400 védelemmel, dioptriával is. Időtlen pilóta és wayfarer fazonok, könnyű sportmodellek, női, férfi és uniszex keretek."
        image="/media/napszemuveg-sziv.webp"
        alt="Nő szív alakú napszemüvegben"
        imgClass="object-[50%_30%]"
      />

      <TypeBand
        lines={["Napfényben is", "élesen és védetten."]}
        cards={[
          { src: "/media/stock/napszemuveg-kave.jpg", alt: "Aranykeretes kerek napszemüveg az asztalon", pos: "object-[50%_75%]" },
          { src: "/media/stock/napszemuveg-ovalis.jpg", alt: "Nő ovális napszemüvegben" },
        ]}
      >
        <p>Prémium UV-szűrésű lencséink nemcsak a szemét védik, hanem tisztább, kontrasztosabb látást is adnak. Dioptriás és dioptria nélküli kivitelben is elkészítjük.</p>
        <p>Kollekciónk követi a szezonális trendeket: letisztult keretek, karakteres formák és tartós, minőségi anyagok egy helyen, hosszú távon is kényelmesen.</p>
      </TypeBand>

      {/* the moment: where the lens draws the line */}
      <section className="pb-3">
        <Wrap>
          <div className="focus-in grid gap-12 overflow-hidden rounded-[28px] bg-emerald-deep p-8 text-paper sm:p-12 lg:grid-cols-[1fr_1.4fr] lg:items-end lg:p-16">
            <div>
              <p className="fig text-[clamp(5.5rem,13vw,12rem)] text-gold-soft">
                400<span className="ml-2 text-[0.3em] tracking-[-0.02em] text-paper">nm</span>
              </p>
              <h2 className="h-card mt-8">Eddig véd a lencse.</h2>
              <p className="mt-3 max-w-sm text-[16px] leading-relaxed text-paper/70">Az UV400 lencse a 400 nanométer alatti UV-sugárzás közel 100%-át kiszűri. A sötét lencse önmagában nem véd.</p>
            </div>
            <UvScale />
          </div>
        </Wrap>
      </section>

      {/* what a good pair does, one photo each */}
      <section className="pb-24 sm:pb-32">
        <Wrap className="grid gap-3 lg:grid-cols-3">
          {CARDS.map((c) => (
            <article key={c.title} className={`relative flex min-h-[24rem] flex-col overflow-hidden focus-in rounded-[28px] sm:min-h-[28rem] ${c.bg ?? "bg-paper-2"} ${c.bottom ? "justify-end" : ""} ${c.span}`}>
              <Image src={c.src} alt={c.alt} fill sizes="(min-width: 1024px) 66vw, 100vw" className={c.pos.includes("object-contain") ? c.pos : `object-cover ${c.pos}`} />
              {!c.bg && <div className={`absolute inset-x-0 h-2/3 from-white/85 via-white/40 to-transparent ${c.bottom ? "bottom-0 bg-gradient-to-t" : "top-0 bg-gradient-to-b"}`} />}
              <div className="relative max-w-sm p-7 sm:p-10">
                <h2 className="h-card text-ink">{c.title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{c.text}</p>
              </div>
            </article>
          ))}
        </Wrap>
      </section>

      <Rows title="Melyik napra melyik?" lead="Amit a választás előtt érdemes tudni." items={TOPICS} />

      {/* which shape for which face */}
      <section className="pb-24 sm:pb-32">
        <Wrap>
          <FaceShapes />
        </Wrap>
      </section>

      {/* the shop's own sunglasses */}
      <section className="pb-3">
        <Wrap className="grid gap-3 md:grid-cols-2">
          {[
            { src: "/media/napszemuveg-szabadban.webp", alt: "Napszemüveg a szabadban" },
            { src: "/media/bolt-napszemuveg-allvany.webp", alt: "Napszemüvegek az üzletben" },
          ].map((p) => (
            <div key={p.src} className="relative aspect-[4/3] overflow-hidden focus-in rounded-[28px]">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          ))}
        </Wrap>
      </section>

      <Call title="Próbálja fel nálunk." lead="Nézzen be, és segítünk kiválasztani az Önhöz illőt." />
    </>
  );
}
