import LensFrame from "../LensFrame";

type Lens = { src: string; alt: string; title: string; text: string };

/** Two photos in trial-lens cells, joined by a bridge: a pair of glasses that tells two halves of one story. */
export default function Glasses({ left, right }: { left: Lens; right: Lens }) {
  return (
    <div className="grid grid-cols-[1fr_12%_1fr] items-start overflow-clip">
      <Side lens={left} />
      <svg viewBox="0 0 100 40" className="mt-[34%] w-full overflow-visible text-emerald-deep" fill="none" aria-hidden="true">
        <path d="M-6 26 C 25 2, 75 2, 106 26" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
      </svg>
      <Side lens={right} />
    </div>
  );
}

function Side({ lens }: { lens: Lens }) {
  return (
    <figure className="focus-in">
      <LensFrame src={lens.src} alt={lens.alt} className="w-full" />
      <figcaption className="mx-auto mt-6 max-w-xs text-center sm:mt-10">
        <span className="h-card block text-ink">{lens.title}</span>
        <span className="mt-2 block text-[15px] leading-relaxed text-ink/60">{lens.text}</span>
      </figcaption>
    </figure>
  );
}
