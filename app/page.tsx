import Link from "next/link";
import LensHero from "@/components/LensHero";
import EyeChart from "@/components/EyeChart";
import Aperture from "@/components/Aperture";
import GalleryStrip from "@/components/GalleryStrip";
import Focus, { FocusWords } from "@/components/Focus";
import { BrandRun, DoctorBand, OfferCards, VisitPanel } from "@/components/Blocks";
import { HOME } from "@/lib/content";

export default function Home() {
  return (
    <>
      <LensHero />

      {/* who we are */}
      <section className="mx-auto grid max-w-[90rem] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-20 lg:px-12 lg:py-36">
        <div>
          <p className="mb-14 text-lg leading-relaxed text-ink/80 sm:hidden">{HOME.lead}</p>
          <Focus>
            <h2 className="text-mist">{HOME.about.title}</h2>
          </Focus>
          <FocusWords text={HOME.about.text} className="mt-6 font-display text-[2.1rem] leading-[1.12] sm:text-5xl lg:text-[3.6rem]" />
          <Link href="/rolunk" className="mt-10 inline-flex items-center gap-3 rounded-full border border-ink/20 px-6 py-3.5 text-sm transition-colors duration-500 hover:bg-ink hover:text-paper">
            Ismerjen meg minket
          </Link>
        </div>
        <Aperture src="/media/try-on.webp" alt="Szemüvegpróba tükör előtt" className="aspect-[4/5] rounded-[2rem]" />
      </section>

      {/* services as an eye chart */}
      <section className="bg-paper pb-24 lg:pb-36">
        <div className="mx-auto grid max-w-[90rem] gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:px-12">
          <Focus>
            <h2 className="font-display text-[2.2rem] leading-[1.02] sm:text-6xl">{HOME.services.title}</h2>
          </Focus>
          <div>
            <p className="text-lg leading-relaxed text-ink/75">{HOME.services.text}</p>
            <ul className="mt-8 border-t border-line">
              {HOME.services.list.map((s) => (
                <li key={s} className="flex items-center justify-between border-b border-line py-3.5 text-lg">
                  {s}
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold" />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <EyeChart />
        </div>
      </section>

      <DoctorBand />

      {/* offers */}
      <section className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Focus>
            <h2 className="font-display text-[2.6rem] leading-none sm:text-7xl">
              Aktuális <span className="text-emerald-2">akciók</span>
            </h2>
          </Focus>
          <Link href="/akciok" className="link-draw text-sm">
            Minden akció
          </Link>
        </div>
        <OfferCards />
      </section>

      <BrandRun />

      {/* moments */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-[90rem] gap-6 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-end lg:px-12">
          <Focus>
            <h2 className="font-display text-[2.6rem] leading-none sm:text-7xl">{HOME.gallery.title}</h2>
          </Focus>
          <div>
            <p className="text-lg leading-relaxed text-ink/75">{HOME.gallery.text}</p>
            <Link href="/galeria" className="link-draw mt-4 inline-block text-sm">
              A galéria megnyitása
            </Link>
          </div>
        </div>
        <div className="mt-14">
          <GalleryStrip />
        </div>
      </section>

      {/* visit */}
      <section className="mx-auto max-w-[90rem] px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
        <Focus>
          <h2 className="font-display text-[2.6rem] leading-none sm:text-7xl">{HOME.contact.title}</h2>
          <p className="mt-4 mb-10 text-lg text-ink/70">{HOME.contact.text}</p>
        </Focus>
        <VisitPanel />
      </section>
    </>
  );
}
