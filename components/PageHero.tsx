import Image from "next/image";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { Frames, Pill, Wrap } from "./home/ui";
import BigWord from "./system/BigWord";

/**
 * Every subpage opens the way the home page does, on plain white: the page name across the full width,
 * coming up letter by letter, with the page's photo dealt over its end like the top card of the brand deck
 * (a green card with the shop's mark lies under it). Under a hairline, what the page is about, and the call.
 */
export default function PageHero({
  title,
  lead,
  image,
  alt = "",
  imgClass = "object-center",
  children,
}: {
  title: string;
  lead?: ReactNode;
  image?: string;
  alt?: string;
  imgClass?: string;
  children?: ReactNode;
}) {
  return (
    <section className="overflow-x-clip bg-paper pt-[104px] pb-6 sm:pt-[136px]">
      <Wrap>
        <div className="px-3 sm:px-5">
          <BigWord text={title} />

          <div className="mt-[clamp(1.5rem,3.5vw,3.5rem)] grid gap-10 border-t border-ink/10 pt-8 lg:grid-cols-[minmax(0,1fr)_clamp(12rem,24vw,23rem)] lg:gap-16">
            <div className="rise-in-late">
              {lead && <p className="max-w-[46ch] text-[clamp(1.125rem,1.5vw,1.4rem)] leading-relaxed text-ink/70">{lead}</p>}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {children ?? (
                  <Pill href={SITE.phones[0].href} tone="emerald">
                    Hívjon minket
                  </Pill>
                )}
              </div>
            </div>

            {/* the cards hang from the word on wide screens; on phones they sit after the words */}
            {image && (
              <div className="relative mx-auto aspect-[4/5] w-[min(62vw,17rem)] lg:-mt-[clamp(2rem,4vw,4.5rem)] lg:w-full lg:max-w-none">
                <div aria-hidden="true" className="focus-pull absolute inset-0 grid rotate-[7deg] place-items-center rounded-[28px] bg-emerald-deep shadow-[0_24px_50px_-24px_rgba(10,39,31,0.45)]">
                  <Frames className="w-[34%] text-gold" />
                </div>
                <div className="focus-pull absolute inset-0 -rotate-[5deg] overflow-hidden rounded-[28px] shadow-[0_40px_80px_-30px_rgba(10,39,31,0.55)]">
                  <Image src={image} alt={alt} fill preload sizes="(min-width: 1024px) 24vw, 62vw" className={`object-cover ${imgClass}`} />
                </div>
              </div>
            )}
          </div>
        </div>
      </Wrap>
    </section>
  );
}
