import PageHero from "@/components/PageHero";
import Lightbox from "@/components/Lightbox";
import { Call } from "@/components/home/Sections";
import { Wrap } from "@/components/home/ui";
import { GALLERY } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/galeria", "Galéria", "Pillanatok a Szolane Optikából: keretfalak, vizsgálóhelyiség, napszemüvegek és márkáink.");

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Galéria." lead="Pillanatok az üzletből: keretfalak, vizsgáló, márkáink." image="/media/keretfal-1.webp" alt="Szemüvegkeretek a falon" imgClass="object-[50%_40%]" />
      <section className="pt-24 pb-24 sm:pt-32 sm:pb-32">
        <Wrap>
          <Lightbox items={GALLERY} />
        </Wrap>
      </section>
      <Call />
    </>
  );
}
