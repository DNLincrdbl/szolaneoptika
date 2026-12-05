import Image from "next/image";
import Link from "next/link";
import { HOURS, NAV, SITE, fmtTime } from "@/lib/site";
import Focus from "./Focus";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-emerald-deep text-paper">
      <div className="mx-auto max-w-[90rem] px-5 pt-20 pb-8 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          <div>
            <Focus>
              <p className="font-display text-5xl leading-[0.95] sm:text-6xl">
                Lásson <span className="text-gold-soft">élesen.</span>
              </p>
            </Focus>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-paper/65">{SITE.description}</p>
          </div>

          <div>
            <h2 className="text-sm text-gold-soft">Látogass meg</h2>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-draw mt-4 inline-block text-lg leading-snug">
              {SITE.address.zip} {SITE.address.city},
              <br />
              {SITE.address.street}
            </a>
            <h2 className="mt-8 text-sm text-gold-soft">Hívj bennünket</h2>
            <ul className="mt-4 space-y-1 text-lg">
              {SITE.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="link-draw">
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={`mailto:${SITE.email}`} className="link-draw mt-3 inline-block text-paper/80">
              {SITE.email}
            </a>
            <br />
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="link-draw mt-3 inline-flex items-center gap-2 text-paper/80">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z"/></svg>
              Facebook
            </a>
          </div>

          <div>
            <h2 className="text-sm text-gold-soft">Nyitvatartás</h2>
            <dl className="mt-4 space-y-1.5 text-[15px]">
              {HOURS.map((h) => (
                <div key={h.day} className="flex justify-between gap-6 border-b border-paper/10 pb-1.5">
                  <dt className="text-paper/70">{h.day}</dt>
                  <dd className="tabular-nums">{h.open ? `${fmtTime(h.open[0])}–${fmtTime(h.open[1])}` : "Zárva"}</dd>
                </div>
              ))}
            </dl>
          </div>

          <nav aria-label="Lábléc">
            <h2 className="text-sm text-gold-soft">Oldalak</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-[15px] lg:grid-cols-1">
              {NAV.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-draw text-paper/80 hover:text-paper">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/kapcsolat#tajekoztatok" className="link-draw text-paper/80 hover:text-paper">
                  Betegtájékoztatók
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <Image
          src="/brand/logo-gold.png"
          alt=""
          aria-hidden="true"
          width={1023}
          height={616}
          className="mx-auto mt-20 w-full max-w-[56rem] opacity-90"
        />

        <div className="mt-12 flex flex-col gap-3 border-t border-paper/10 pt-6 text-xs text-paper/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.company} · Szolgáltató azonosító: {SITE.providerId} · Nem NEAK-finanszírozott szolgáltató
          </p>
          <p className="flex items-center gap-4">
            <span>A képeket biztosította: Pexels</span>
            <span>
              Készítette{" "}
              <a href="https://noctra.hu" target="_blank" rel="noopener" className="text-paper/80 hover:text-paper">
                NOCTRA
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
