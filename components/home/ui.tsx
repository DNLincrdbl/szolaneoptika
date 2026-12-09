import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

/** The page column: wide, with the same gutters as the hero card. */
export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[90rem] px-2 sm:px-3 ${className}`}>{children}</div>;
}

/** Headline and an optional link to the whole topic, on one line on wide screens. */
export function Head({ title, lead, link, className = "" }: { title: ReactNode; lead?: ReactNode; link?: { href: string; label: string }; className?: string }) {
  return (
    <div className={`focus-in flex flex-col gap-6 px-3 sm:px-5 lg:flex-row lg:items-end lg:justify-between ${className}`}>
      <div className="max-w-3xl">
        <h2 className="h-section text-ink">{title}</h2>
        {lead && <p className="lead mt-5 max-w-xl">{lead}</p>}
      </div>
      {link && (
        <Link href={link.href} className="group inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-emerald">
          {link.label}
          <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

/** A pill button; the round arrow on the right is the dentoplant touch. */
export function Pill({ href, children, tone = "gold", className = "" }: { href: string; children: ReactNode; tone?: "gold" | "white" | "emerald" | "line"; className?: string }) {
  const tones = {
    gold: "bg-gold text-emerald-deep hover:bg-gold-soft",
    white: "bg-paper text-emerald-deep hover:bg-paper-2",
    emerald: "bg-emerald text-paper hover:bg-emerald-2",
    line: "border border-current/25 hover:bg-current/5",
  };
  const dot = tone === "emerald" ? "bg-gold text-emerald-deep" : tone === "line" ? "bg-current/10" : "bg-emerald text-paper";
  const cls = `group inline-flex h-12 items-center gap-3 rounded-full pr-1.5 pl-6 text-[15px] font-semibold transition-colors duration-200 ${tones[tone]} ${className}`;
  const inner = (
    <>
      {children}
      <span className={`grid h-9 w-9 place-items-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${dot}`}>
        <ArrowRight size={16} />
      </span>
    </>
  );
  return href.startsWith("/") || href.startsWith("#") ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={cls}>
      {inner}
    </a>
  );
}

/** The shop's mark in one line: a pair of round frames. */
export function Frames({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="9" cy="8" r="6.5" />
      <circle cx="31" cy="8" r="6.5" />
      <path d="M15.5 7c1.5-1.6 7.5-1.6 9 0" />
    </svg>
  );
}

/** A ring of words turning round the frames mark, like a stamp on a photo. */
export function Badge({ text, className = "", tone = "emerald" }: { text: string; className?: string; tone?: "emerald" | "gold" }) {
  const bg = tone === "emerald" ? "bg-emerald-deep text-paper" : "bg-gold text-emerald-deep";
  return (
    <div className={`relative grid aspect-square place-items-center rounded-full ${bg} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id={`ring-${tone}`} d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
        </defs>
        <text fontSize="14" fontWeight="600" fill="currentColor">
          <textPath href={`#ring-${tone}`} textLength="458" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <Frames className={`w-[28%] ${tone === "emerald" ? "text-gold" : "text-emerald-deep"}`} />
    </div>
  );
}
