import { SITE } from "@/lib/site";
import Focus from "./Focus";

/** Closing call to action on emerald: the page's own invitation and the two phone lines. */
export default function CallBand({ text }: { text: string }) {
  return (
    <section className="bg-emerald text-paper">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-10 px-5 py-20 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-28">
        <Focus className="max-w-4xl">
          <p className="font-display text-5xl leading-[0.98] sm:text-7xl">{text}</p>
        </Focus>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          {SITE.phones.map((p, i) => (
            <a
              key={p.href}
              href={p.href}
              className={`rounded-full px-7 py-4 text-center transition-colors duration-500 ${
                i === 0 ? "bg-gold text-emerald-deep hover:bg-gold-soft" : "border border-paper/30 hover:bg-paper hover:text-emerald-deep"
              }`}
            >
              {p.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
