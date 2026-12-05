"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { NAV, SITE } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * A white capsule fixed at the top of every page: logo, the pages, and the phone call that books an appointment.
 * On small screens the pages open full screen on emerald, each name coming into focus.
 */
export default function Header() {
  const pathname = usePathname();
  // the menu remembers the page it was opened on, so it closes by itself once you navigate away
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-4 rounded-full border border-line bg-white pr-2 pl-5 shadow-[0_10px_40px_-20px_rgba(10,39,31,0.35)] sm:pl-6">
          <Link href="/" aria-label="Szolane Optika – kezdőlap" className="shrink-0">
            <Image src="/brand/logo-ink.png" alt="Szolane Optika" width={1023} height={616} priority className="h-10 w-auto" />
          </Link>

          <nav aria-label="Főmenü" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((l) => {
                const active = pathname === l.href;
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={`rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors duration-300 ${
                        active ? "bg-emerald text-white" : "text-ink/80 hover:bg-paper-2 hover:text-ink"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={SITE.phones[0].href}
              className="hidden rounded-full bg-emerald px-5 py-3 text-[14px] font-medium text-white transition-colors duration-300 hover:bg-emerald-2 sm:inline-flex"
            >
              Időpontfoglalás
            </a>
            <button
              type="button"
              onClick={() => setOpenOn(open ? null : pathname)}
              aria-expanded={open}
              aria-controls="mobil-menu"
              aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
              className="grid h-12 w-12 place-items-center rounded-full bg-paper-2 lg:hidden"
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-transform duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-transform duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobil-menu"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-emerald-deep px-6 pt-28 pb-10 text-paper lg:hidden"
          >
            <nav aria-label="Mobil menü">
              <ul className="space-y-1">
                {[{ href: "/", label: "Kezdőlap" }, ...NAV].map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    transition={{ duration: 0.9, delay: 0.25 + i * 0.05, ease: EASE }}
                  >
                    <Link
                      href={l.href}
                      className={`block py-1.5 font-display text-[2.6rem] leading-tight ${pathname === l.href ? "text-gold-soft italic" : "text-paper"}`}
                    >
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mt-10 space-y-2 border-t border-paper/15 pt-6 text-paper/75">
              {SITE.phones.map((p) => (
                <a key={p.href} href={p.href} className="block text-lg">
                  {p.label}
                </a>
              ))}
              <a href={`mailto:${SITE.email}`} className="block">
                {SITE.email}
              </a>
              <p>{SITE.address.full}</p>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="block">
                Facebook
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
