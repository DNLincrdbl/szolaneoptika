import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, Phone, Scale, Video } from "lucide-react";
import { DOCTOR, SITE, weekLines } from "@/lib/site";
import { OFFERS, PATIENT } from "@/lib/content";
import NextSurgery from "../NextSurgery";
import { Badge, Head, Pill, Wrap } from "./ui";

/* ---------- 1. What the shop is, at a glance ---------- */

export function Intro() {
  return (
    <section className="pt-3 pb-24 sm:pb-32">
      <Wrap className="grid gap-3 lg:h-[40rem] lg:grid-cols-[1.55fr_1fr_0.85fr] lg:grid-rows-2">
        {/* the big one: a face in a frame, on the shop's own green */}
        <article className="relative min-h-[30rem] overflow-hidden focus-in rounded-[28px] bg-[#3c4a3a] lg:row-span-2">
          <Image src="/media/stock/szemuveg-zold.jpg" alt="Nő teknőcmintás szemüvegkeretben" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[70%_30%]" />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-deep/85 via-emerald-deep/30 to-transparent" />
          <div className="relative flex h-full flex-col justify-end p-7 text-paper sm:p-10">
            <h2 className="h-card max-w-[14ch] text-[clamp(2rem,3.4vw,3.25rem)]">Keret, amiben önmagát látja.</h2>
            <Pill href="/szemuvegek" tone="white" className="mt-8 self-start">
              Szemüvegek
            </Pill>
          </div>
        </article>

        {/* the eye doctor's day */}
        <Link href="#szemesz" className="group relative flex flex-col justify-between overflow-hidden focus-in rounded-[28px] bg-emerald p-7 text-paper">
          <div className="flex items-start justify-between">
            <p className="fig text-[5.5rem] text-gold-soft">
              2.<span className="ml-2 align-top text-[1.75rem] tracking-[-0.03em] text-paper">szombat</span>
            </p>
            <ArrowUpRight size={20} className="text-paper/50 transition-colors group-hover:text-gold-soft" />
          </div>
          <div>
            <p className="text-lg font-semibold">Szemészeti rendelés minden hónapban</p>
            <p className="mt-1 text-[14px] text-paper/65">
              Következő rendelés: <NextSurgery />
            </p>
          </div>
        </Link>

        {/* a sunglasses face, tall */}
        <Link href="/napszemuvegek" className="group relative min-h-[26rem] overflow-hidden focus-in rounded-[28px] lg:row-span-2">
          <Image src="/media/stock/napszemuveg-ovalis.jpg" alt="Nő ovális napszemüvegben" fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/90 via-emerald-deep/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 text-paper">
            <p className="h-card">Napszemüvegek</p>
            <p className="mt-2 text-[14px] text-paper/75">UV400 védelemmel, dioptriával is</p>
          </div>
        </Link>

        {/* what comes free with every pair */}
        <article className="flex flex-col justify-between focus-in rounded-[28px] bg-paper-2 p-7">
          <p className="fig text-[4.5rem] text-emerald">0 Ft</p>
          <div>
            <p className="text-lg font-semibold text-ink">Ingyenes illesztés és utóállítás</p>
            <p className="mt-1 text-[14px] text-ink/60">Később is, díjmentesen.</p>
          </div>
        </article>
      </Wrap>
    </section>
  );
}

/* ---------- 2. Services ---------- */

const TALL = [
  { href: "/szemuvegek", title: "Szemüvegek", src: "/media/stock/szemuveg-ferfi-kozeli.jpg", alt: "Férfi fekete keretes szemüvegben" },
  { href: "/napszemuvegek", title: "Napszemüvegek", src: "/media/stock/napszemuveg-kozeli.jpg", alt: "Nő sötét napszemüvegben" },
  { href: "/lencsek", title: "Lencsék", src: "/media/probalencse-kez.webp", alt: "Próbalencse kézben" },
];

export function Services() {
  return (
    <section id="szolgaltatasok" className="scroll-mt-24 py-24 sm:py-32">
      <Wrap>
        <Head title={<>A szemvizsgálattól a kész szemüvegig.</>} lead="Vizsgálat, keretválasztás és elkészítés, egy helyen." link={{ href: "/szemvizsgalat", label: "A szemvizsgálatról" }} />
        <div className="mt-12 grid gap-3 lg:h-[38rem] lg:grid-cols-[2.1fr_1fr_1fr_1fr]">
          <Link href="/szemvizsgalat" className="group relative min-h-[34rem] overflow-hidden focus-in rounded-[28px]">
            <Image src="/media/foropter.webp" alt="Szemvizsgálat foropterrel" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep via-emerald-deep/55 to-emerald-deep/5" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-paper sm:p-10">
              <h3 className="h-card max-w-[18ch] text-[clamp(1.75rem,2.8vw,2.6rem)]">Alapos vizsgálat, érthető magyarázattal.</h3>
              <span className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-paper pr-1.5 pl-6 text-[15px] font-semibold text-emerald-deep">
                Bővebben
                <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald text-paper transition-transform group-hover:translate-x-0.5">
                  <ArrowRight size={16} />
                </span>
              </span>
            </div>
          </Link>
          {TALL.map((t) => (
            <Link key={t.href} href={t.href} className="group relative min-h-[24rem] overflow-hidden focus-in rounded-[28px]">
              <Image src={t.src} alt={t.alt} fill sizes="(min-width: 1024px) 20vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 p-6 text-paper">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-paper/15 backdrop-blur transition-colors group-hover:bg-gold group-hover:text-emerald-deep">
                  <ArrowRight size={17} />
                </span>
                <h3 className="text-[1.6rem] leading-tight font-bold tracking-[-0.03em]">{t.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* ---------- 3. Offers, set as type instead of posters ---------- */

/** Two lenses side by side, the second one a gift. */
function PairMark() {
  return (
    <svg viewBox="0 0 220 100" className="w-full max-w-[16rem]" fill="none" aria-hidden="true">
      <circle cx="58" cy="50" r="40" stroke="#e0c993" strokeWidth="3" />
      <circle cx="162" cy="50" r="40" stroke="#e0c993" strokeWidth="3" strokeDasharray="6 7" />
      <path d="M98 44c6-6 18-6 24 0" stroke="#e0c993" strokeWidth="3" />
    </svg>
  );
}

/** The tear-off line of a coupon: a notch at each edge, dashes between. */
export function Perf({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flex items-center ${className}`}>
      <span className="-ml-4 h-8 w-8 shrink-0 rounded-full bg-paper" />
      <span className="mx-3 flex-1 border-t-2 border-dashed border-current opacity-20" />
      <span className="-mr-4 h-8 w-8 shrink-0 rounded-full bg-paper" />
    </span>
  );
}

export function Offers({ head = true }: { head?: boolean }) {
  const [vari, single, full] = OFFERS.items;
  return (
    <section className={head ? "pb-24 sm:pb-32" : "pb-3"}>
      <Wrap>
        {head && <Head title={<>Aktuális akciók.</>} lead="Érvényes 2026. december 31-ig vagy visszavonásig." link={{ href: "/akciok", label: "Minden akció" }} className="mb-12" />}
        <div className="grid gap-3 lg:grid-cols-3">
          <Link href={`/akciok#${vari.id}`} className="group relative flex min-h-[30rem] flex-col justify-between overflow-hidden focus-in rounded-[28px] bg-emerald-deep p-8 text-paper sm:p-10">
            <div className="flex items-start justify-between">
              <p className="fig text-[clamp(6rem,11vw,9.5rem)] text-gold-soft">1+1</p>
              <ArrowUpRight size={22} className="text-paper/40 transition-colors group-hover:text-gold-soft" />
            </div>
            <PairMark />
            <Perf className="-mx-8 sm:-mx-10" />
            <div>
              <h3 className="text-2xl font-bold tracking-[-0.03em]">Varilux multifokális lencse</h3>
              <p className="mt-2 text-[15px] text-paper/70">A második pár ajándék.</p>
            </div>
          </Link>

          <Link href={`/akciok#${single.id}`} className="group relative flex min-h-[30rem] flex-col justify-between overflow-hidden focus-in rounded-[28px] bg-paper-2 p-8 sm:p-10">
            <div className="flex items-start justify-between">
              <span className="rounded-full bg-paper px-3 py-1 text-[13px] font-semibold text-emerald">Meghosszabbítva</span>
              <ArrowUpRight size={22} className="text-ink/30 transition-colors group-hover:text-emerald" />
            </div>
            <p className="fig text-[clamp(6rem,11vw,9.5rem)] text-emerald">−20%</p>
            <Perf className="-mx-8 sm:-mx-10" />
            <div>
              <h3 className="text-2xl font-bold tracking-[-0.03em] text-ink">Egyfókuszú szemüveglencsékre</h3>
              <p className="mt-2 text-[15px] text-ink/60">Minden egyfókuszú lencsére.</p>
            </div>
          </Link>

          <Link href={`/akciok#${full.id}`} className="group relative flex min-h-[30rem] flex-col justify-between overflow-hidden focus-in rounded-[28px] bg-[#f4f4f2]">
            <Image src="/media/stock/keret-termek.jpg" alt="Fekete-fehér acetát szemüvegkeret" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover object-[50%_60%] transition-transform duration-700 group-hover:scale-[1.03]" />
            <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/10 to-white/0" />
            <div className="relative p-8 sm:p-10">
              <p className="text-[15px] font-semibold text-emerald">Komplett szemüveg</p>
              <p className="fig mt-3 text-[clamp(3.5rem,6vw,5rem)] text-ink">
                24 999<span className="ml-2 text-[0.45em] tracking-[-0.03em]">Ft-tól</span>
              </p>
            </div>
            <Perf className="relative mt-auto" />
            <p className="relative m-4 mt-0 rounded-2xl bg-paper/90 p-5 text-[14px] leading-relaxed text-ink/70 backdrop-blur">
              Vizsgálat, keret, lencse és elkészítés egy áron.
            </p>
          </Link>
        </div>
      </Wrap>
    </section>
  );
}

/** The brands we carry, as their own marks, all set in one ink so the row stays quiet. Sizes are tuned by eye so the marks weigh the same. */
export const LOGOS = [
  { name: "Ralph Lauren", src: "/brand/logos/ralph-lauren.svg", w: 208, h: 15 },
  { name: "Armani Exchange", src: "/brand/logos/armani-exchange.svg", w: 88, h: 40 },
  { name: "Vogue Eyewear", src: "/brand/logos/vogue-eyewear.png", w: 85, h: 36 },
  { name: "Varilux", src: "/brand/logos/varilux.png", w: 97, h: 20 },
];

/* ---------- 4. The look: faces in frames ---------- */

export function Look() {
  return (
    <section className="overflow-hidden pb-24 sm:pb-32">
      <Wrap className="grid gap-3 lg:grid-cols-[1fr_2.2fr_1fr]">
        <div className="flex flex-col justify-between gap-10 px-3 py-4 sm:px-5 lg:px-2">
          <div>
            <h2 className="h-section text-ink lg:text-[clamp(2.25rem,3.4vw,3.75rem)]">
              Látni
              <br />
              <span className="whitespace-nowrap text-emerald">és látszani.</span>
            </h2>
            <p className="lead mt-6">Segítünk megtalálni az arcához illő keretet, sietség nélkül.</p>
          </div>
        </div>

        <div className="relative min-h-[34rem] overflow-hidden focus-in rounded-[28px] lg:min-h-[44rem]">
          <Image src="/media/stock/napszemuveg-divat.jpg" alt="Nő napszemüvegben, magazinnal" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_35%]" />
          <div className="absolute right-5 bottom-5 w-28 sm:w-32">
            <Badge text="NAPSZEMÜVEG · UV400 · DIOPTRIÁVAL IS · " tone="gold" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
          <div className="relative min-h-[16rem] overflow-hidden focus-in rounded-[28px]">
            <Image src="/media/stock/szemuveg-kerek-ferfi.jpg" alt="Férfi kerek fémkeretes szemüvegben" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
          </div>
          <div className="relative min-h-[16rem] overflow-hidden focus-in rounded-[28px]">
            <Image src="/media/stock/szemuveg-fekete-feher.jpg" alt="Nő kerek szemüvegben, fekete-fehér portré" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
          </div>
        </div>
      </Wrap>

      {/* the brands, in a row of rings */}
      <Wrap className="mt-8">
        <div className="grid grid-cols-2 gap-3 px-3 sm:flex sm:flex-wrap sm:items-center sm:px-5">
          <p className="col-span-2 mb-1 text-[15px] font-semibold text-ink sm:mr-4 sm:mb-0">Márkáink</p>
          {LOGOS.map((l) => (
            <span key={l.name} role="img" aria-label={l.name} className="inline-flex h-16 items-center justify-center rounded-full border border-emerald/20 px-6 sm:px-8">
              <span
                className="block bg-emerald-deep"
                style={{ width: l.w, maxWidth: "100%", aspectRatio: `${l.w} / ${l.h}`, mask: `url(${l.src}) center / contain no-repeat`, WebkitMask: `url(${l.src}) center / contain no-repeat` }}
              />
            </span>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* ---------- 5. The eye doctor ---------- */

export function Doctor() {
  const tel = SITE.phones[0];
  return (
    <section id="szemesz" className="scroll-mt-24 py-24 sm:py-32">
      <Wrap>
        <div className="grid overflow-hidden focus-in rounded-[28px] bg-emerald-deep text-paper lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col justify-between gap-14 p-8 sm:p-12 lg:p-16">
            <div>
              <h2 className="h-section">{DOCTOR.short}</h2>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-paper/75">Szemész szakorvos. Minden hónap második szombatján rendel nálunk, 8 és 12 óra között.</p>
            </div>

            <div>
              <p className="fig text-[clamp(3.5rem,6vw,5.5rem)]">
                <NextSurgery />
              </p>
              <p className="mt-3 text-[15px] text-paper/55">a következő rendelés</p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <a href={tel.href} className="inline-flex h-12 items-center gap-2.5 self-start rounded-full bg-gold px-6 text-[15px] font-semibold tabular-nums text-emerald-deep transition-colors hover:bg-gold-soft">
                <Phone size={16} />
                {tel.label}
              </a>
              <p className="text-[15px] text-paper/55">Bejelentkezés telefonon · {DOCTOR.fee}</p>
            </div>
          </div>
          <div className="relative min-h-[24rem] p-3 lg:min-h-full">
            <div className="relative h-full min-h-[22rem] overflow-hidden rounded-[22px]">
              <Image src="/media/bolt-vizsgalo.webp" alt="A vizsgálóhelyiség a Szolane Optikában" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  );
}

/* ---------- 6. Hours and the way here ---------- */

export function Visit() {
  return (
    <section id="latogatas" className="scroll-mt-24 py-24 sm:py-32">
      <Wrap>
        <div className="grid overflow-hidden focus-in rounded-[28px] bg-paper-2 lg:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col justify-between gap-12 p-8 sm:p-12 lg:p-16">
            <div>
              <h2 className="h-section text-ink">Itt talál minket.</h2>
              <p className="mt-6 text-xl font-semibold tracking-[-0.02em] text-ink">{SITE.address.full}</p>
            </div>

            <dl className="grid max-w-sm gap-3 text-[16px]">
              {weekLines().map((l) => (
                <div key={l.days} className="flex justify-between gap-6">
                  <dt className="text-ink/60">{l.days}</dt>
                  <dd className="font-semibold tabular-nums text-ink">{l.time}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Pill href={SITE.mapsUrl} tone="emerald">
                Útvonaltervezés
              </Pill>
              <div className="flex flex-col text-[15px] font-semibold tabular-nums text-ink">
                {SITE.phones.map((p) => (
                  <a key={p.href} href={p.href} className="hover:text-emerald">
                    {p.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="p-3">
            <div className="relative h-full min-h-[24rem] overflow-hidden rounded-[22px] bg-paper">
              <iframe title="Szolane Optika a térképen" src={SITE.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full grayscale-[0.4]" />
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  );
}

/* ---------- 7. Patient notices ---------- */

const NOTICES = [
  { href: "/betegtajekoztatok#betegjogi-kepviselo", icon: Scale, title: "Betegjogi képviselő", text: `${PATIENT.rights.person.name} · ${PATIENT.rights.person.phone.label}` },
  { href: "/betegtajekoztatok#hazirend", icon: FileText, title: "Házirend", text: `${PATIENT.rules.items.length} pont a nyugodt, biztonságos ellátásért` },
  { href: "/betegtajekoztatok#telemedicina", icon: Video, title: "Telemedicinális ellátás", text: "Konzultáció személyes jelenlét nélkül" },
];

export function Notices() {
  return (
    <section className="pb-24 sm:pb-32">
      <Wrap>
        <Head title={<>Betegtájékoztatók.</>} link={{ href: "/betegtajekoztatok", label: "Minden tájékoztató" }} />
        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {NOTICES.map((n) => (
            <Link key={n.href} href={n.href} className="group flex min-h-[15rem] flex-col justify-between focus-in rounded-[28px] border border-line p-7 transition-colors duration-300 hover:border-emerald/30 hover:bg-paper-2">
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald text-gold-soft">
                  <n.icon size={20} />
                </span>
                <ArrowUpRight size={20} className="text-ink/30 transition-colors group-hover:text-emerald" />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-[-0.02em] text-ink">{n.title}</h3>
                <p className="mt-1.5 text-[15px] text-ink/60">{n.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* ---------- 8. The last word ---------- */

export function Call({ title = "Foglaljon időpontot.", lead = "Telefonon egyeztetünk Önnel időpontot." }: { title?: string; lead?: string }) {
  return (
    <section className="pt-3 pb-20 sm:pb-28">
      <Wrap>
        <div className="relative overflow-hidden focus-in rounded-[28px] bg-emerald-deep px-7 py-16 text-paper sm:px-12 sm:py-24 lg:px-16">
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <h2 className="h-section">{title}</h2>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-paper/70">{lead}</p>
            </div>
            <div className="grid gap-3">
              {SITE.phones.map((p, i) => (
                <a
                  key={p.href}
                  href={p.href}
                  className={`flex h-16 items-center justify-between rounded-full pr-2 pl-7 text-xl font-bold tracking-[-0.02em] tabular-nums transition-colors ${
                    i === 0 ? "bg-gold text-emerald-deep hover:bg-gold-soft" : "border border-paper/20 hover:bg-paper/10"
                  }`}
                >
                  {p.label}
                  <span className={`grid h-12 w-12 place-items-center rounded-full ${i === 0 ? "bg-emerald-deep text-gold-soft" : "bg-paper/10"}`}>
                    <Phone size={18} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
