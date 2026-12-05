import Lightbox from "@/components/Lightbox";
import Focus from "@/components/Focus";
import CallBand from "@/components/CallBand";
import { GALLERY, HOME } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/galeria", "Galéria", "Pillanatok a Szolane Optikából: keretfalak, vizsgálóhelyiség, napszemüvegek és márkáink.");

export default function GalleryPage() {
  return (
    <>
      <section className="mx-auto max-w-[90rem] px-5 pt-32 pb-14 sm:px-8 sm:pt-40 lg:px-12">
        <Focus>
          <h1 className="font-display text-[4rem] leading-[0.9] sm:text-8xl lg:text-[9rem]">Galéria</h1>
        </Focus>
        <Focus delay={0.1}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/75">{HOME.gallery.text}</p>
        </Focus>
      </section>
      <section className="mx-auto max-w-[90rem] px-5 pb-24 sm:px-8 lg:px-12">
        <Lightbox items={GALLERY} />
      </section>
      <CallBand text="Lépjen most: foglaljon időpontot vagy látogasson el üzletünkbe!" />
    </>
  );
}
