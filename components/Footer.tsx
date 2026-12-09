import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { NAV, SITE } from "@/lib/site";
import NoctraLogo from "./NoctraLogo";

const LEGAL = [
  { href: "/betegtajekoztatok#betegjogi-kepviselo", label: "Betegjogi képviselő" },
  { href: "/betegtajekoztatok#hazirend", label: "Házirend" },
  { href: "/betegtajekoztatok#telemedicina", label: "Telemedicina" },
  { href: "/adatkezeles", label: "Adatkezelés" },
];

function Col({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-[19px] font-bold tracking-[-0.02em] text-paper">{title}</h2>
      <ul className="mt-5 space-y-3 text-[15px]">{children}</ul>
    </div>
  );
}

function Item({ children, href, external }: { children: ReactNode; href: string; external?: boolean }) {
  const cls = "text-paper/85 transition-colors hover:text-gold-soft";
  return (
    <li>
      {href.startsWith("/") ? (
        <Link href={href} className={cls}>
          {children}
        </Link>
      ) : (
        <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {children}
        </a>
      )}
    </li>
  );
}

/** A plain emerald footer across the whole width: the facts in columns and a line of legal text. */
export default function Footer() {
  return (
    <footer className="bg-emerald-deep text-paper">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Szolane Optika, főoldal" className="inline-block">
              <Image src="/brand/logo-white.png" alt="Szolane Optika" width={1023} height={616} className="h-20 w-auto" />
            </Link>
          </div>

          <Col title="Elérhetőség">
            <li className="text-paper/85">{SITE.address.full}</li>
            {SITE.phones.map((p) => (
              <Item key={p.href} href={p.href}>
                <span className="tabular-nums">{p.label}</span>
              </Item>
            ))}
            <Item href={`mailto:${SITE.email}`}>{SITE.email}</Item>
            <Item href={SITE.facebook} external>
              Facebook
            </Item>
          </Col>

          <nav aria-label="Oldalak">
            <Col title="Oldalak">
              {NAV.filter((l) => l.href !== "/betegtajekoztatok").map((l) => (
                <Item key={l.href} href={l.href}>
                  {l.label}
                </Item>
              ))}
            </Col>
          </nav>

          <nav aria-label="Betegtájékoztatók">
            <Col title="Betegtájékoztatók">
              {LEGAL.map((l) => (
                <Item key={l.href} href={l.href}>
                  {l.label}
                </Item>
              ))}
            </Col>
          </nav>
        </div>

        {/* the name, huge and faint, above the bottom line */}
        <p aria-hidden="true" className="pointer-events-none text-center text-[clamp(5rem,20vw,19rem)] leading-[0.8] font-bold tracking-[-0.06em] text-paper/[0.06] select-none">
          Szolane
        </p>

        <div className="flex flex-col gap-3 border-t border-paper/10 py-6 text-[13px] text-paper/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.company} · Szolgáltató azonosító: {SITE.providerId} · Nem NEAK-finanszírozott szolgáltató
          </p>
          <a href="https://noctra.hu" target="_blank" rel="noopener" className="inline-flex items-center gap-2 self-start rounded-full border border-paper/15 px-4 py-2 text-paper/60 transition-colors hover:text-paper md:self-auto">
            Készítette <NoctraLogo className="h-[0.8em]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
