import LensFrame from "./LensFrame";
import Focus from "./Focus";

/** Subpage opening: the title comes into focus beside a photo held in a trial-lens cell. */
export default function PageHero({ kicker, title, lead, image, alt }: { kicker: string; title: string; lead?: string; image: string; alt: string }) {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[90rem] items-center gap-10 px-5 pt-32 pb-16 sm:px-8 sm:pt-40 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:px-12 lg:pb-24">
        <div>
          <Focus>
            <p className="text-mist">{kicker}</p>
          </Focus>
          <Focus delay={0.1}>
            <h1 className="mt-4 font-display text-[2.45rem] leading-[1] tracking-[-0.02em] sm:text-7xl lg:text-[6.2rem]">{title}</h1>
          </Focus>
          {lead && (
            <Focus delay={0.2}>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/75">{lead}</p>
            </Focus>
          )}
        </div>
        <LensFrame src={image} alt={alt} priority className="mx-auto w-full max-w-[34rem]" />
      </div>
    </section>
  );
}
