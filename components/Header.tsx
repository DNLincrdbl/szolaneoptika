"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { NAV } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

/** The page column, as the rest of the site sets it. */
function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

/**
 * Clear over the page top, a blurred emerald bar with a hairline once the page moves.
 * Logo, the pages, and the gold key that rings the shop.
 */
export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // the menu remembers the page it was opened on, so it closes by itself once you navigate away
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    const read = () => setScrolled(window.scrollY > 8);
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const raised = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
          raised ? "bg-white/95 shadow-[inset_0_-1px_0_var(--line),0_10px_30px_-18px_rgba(10,39,31,0.35)] backdrop-blur-xl" : "bg-white shadow-[inset_0_-1px_0_var(--line)]"
        }`}
      >
        <Container className="grid h-[68px] grid-cols-[1fr_auto] items-center gap-6 xl:grid-cols-[1fr_auto_1fr]">
          <Link href="/" aria-label="Szolane Optika – kezdőlap" className="justify-self-start">
            <Image src="/brand/logo-ink.png" alt="Szolane Optika" width={1023} height={616} priority className="h-9 w-auto" />
          </Link>

          <nav aria-label="Főmenü" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {NAV.map((l) => {
                const active = pathname === l.href;
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={`rounded-lg px-3 py-2 text-[14.5px] font-semibold tracking-[-0.01em] transition-colors duration-150 ${active ? "text-emerald" : "text-ink/75 hover:text-emerald"}`}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center justify-self-end gap-2 xl:hidden">
            <button
              type="button"
              onClick={() => setOpenOn(open ? null : pathname)}
              aria-expanded={open}
              aria-controls="mobil-menu"
              aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
              className="grid h-9 w-9 place-items-center rounded-[8px] shadow-[inset_0_0_0_1px_var(--line)] transition-colors duration-150 hover:bg-paper-2 xl:hidden"
            >
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-transform duration-200 ${open ? "top-1.5 rotate-45" : "top-0.5"}`} />
                <span className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-transform duration-200 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
              </span>
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobil-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="fixed inset-x-0 top-[68px] bottom-0 z-40 overflow-y-auto bg-white text-ink xl:hidden"
          >
            <Container className="py-6">
              <nav aria-label="Mobil menü">
                <ul>
                  {[{ href: "/", label: "Kezdőlap" }, ...NAV].map((l, i) => (
                    <motion.li
                      key={l.href}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.03 * i, ease: EASE }}
                      className="border-b border-line"
                    >
                      <Link
                        href={l.href}
                        aria-current={pathname === l.href ? "page" : undefined}
                        className={`font-display flex items-center justify-between py-4 text-[1.75rem] ${pathname === l.href ? "text-emerald" : "text-ink"}`}
                      >
                        {l.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
