import Image from "next/image";
import Link from "next/link";
import { BRANDS, DOCTOR, HOURS, SITE, fmtTime } from "@/lib/site";
import { OFFERS } from "@/lib/content";
import Focus from "./Focus";
import TodayRow from "./TodayRow";
import NextSurgery from "./NextSurgery";

/** Brands the shop carries, running past slowly. */
export function BrandRun() {
  const row = [...BRANDS, ...BRANDS, ...BRANDS];
  return (
    <div className="overflow-hidden border-y border-line py-7" aria-label={`Márkáink: ${BRANDS.join(", ")}`}>
      <div className="flex w-max animate-[marquee_40s_linear_infinite] items-center" aria-hidden="true">
        {[...row, ...row].map((b, i) => (
          <span key={i} className="flex items-center font-display text-3xl whitespace-nowrap text-ink/80 sm:text-5xl">
            <span className="px-8 sm:px-12">{b}</span>
            <svg viewBox="0 0 40 16" className="h-3 w-8 text-gold sm:h-4 sm:w-10" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="9" cy="8" r="6.5" />
              <circle cx="31" cy="8" r="6.5" />
              <path d="M15.5 7c1.5-1.6 7.5-1.6 9 0" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

/** The eye doctor's monthly surgery, from the shop's poster, with the next date worked out. */
export function DoctorBand() {
  return (
    <section className="relative overflow-hidden bg-emerald text-paper">
      <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div>
            <p className="text-gold-soft">Magánszemészeti rendelés az optikában</p>
            <Focus>
              <h2 className="mt-5 font-display text-[13vw] leading-[0.92] sm:text-7xl lg:text-[6.4rem]">{DOCTOR.short}</h2>
            </Focus>
            <p className="mt-4 text-xl text-paper/70">{DOCTOR.title}</p>

            <ul className="mt-14 grid border-t border-paper/15 sm:grid-cols-2 sm:gap-x-10">
              {DOCTOR.services.map((s) => (
                <li key={s} className="flex items-center gap-4 border-b border-paper/15 py-4 text-lg">
                  <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <circle cx="10" cy="10" r="8.5" />
                    <circle cx="10" cy="10" r="3" fill="currentColor" stroke="none" />
                  </svg>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
              <Image src="/media/bolt-vizsgalo.webp" alt="Vizsgálóhelyiség a Szolane Optikában" fill sizes="(min-width: 1024px) 36rem, 100vw" className="object-cover" />
            </div>
            <div className="grid grid-cols-2 overflow-hidden rounded-[2rem] bg-emerald-deep">
              <div className="p-6 sm:p-8">
                <p className="text-sm text-paper/60">Következő rendelés</p>
                <p className="mt-2 font-display text-2xl leading-none whitespace-nowrap text-gold-soft sm:text-[2rem]">
                  <NextSurgery />
                </p>
                <p className="mt-3 text-sm text-paper/70">szombat, 8:00–12:00</p>
              </div>
              <div className="border-l border-paper/10 p-6 sm:p-8">
                <p className="text-sm text-paper/60">A szakorvosi ellátás díja</p>
                <p className="mt-2 font-display text-2xl leading-none whitespace-nowrap sm:text-[2rem]">{DOCTOR.fee}</p>
                <p className="mt-3 text-sm text-paper/70">{DOCTOR.schedule.replace(", 8:00–12:00", "")}</p>
              </div>
            </div>
            <a
              href={SITE.phones[0].href}
              className="flex items-center justify-between rounded-[2rem] bg-gold px-8 py-5 text-emerald-deep transition-colors duration-500 hover:bg-gold-soft"
            >
              <span>Bejelentkezés</span>
              <span className="font-display text-xl">{SITE.phones[0].label}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The three running offers set as big figures. */
export function OfferCards({ compact }: { compact?: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {OFFERS.items.map((o, i) => (
        <Focus key={o.id} delay={i * 0.1}>
          <Link
            href={`/akciok#${o.id}`}
            className={`group flex h-full flex-col justify-between rounded-[2rem] p-7 transition-colors duration-500 sm:p-9 ${
              i === 1 ? "bg-emerald text-paper hover:bg-emerald-2" : "bg-paper-2 hover:bg-[#e2ebe6]"
            } ${compact ? "min-h-[22rem]" : "min-h-[26rem]"}`}
          >
            <p className={`font-display text-[3.6rem] leading-[0.9] tracking-[-0.05em] sm:text-[4.4rem] ${i === 1 ? "text-gold-soft" : "text-emerald"}`}>{o.big}</p>
            <div>
              <h3 className="text-xl leading-snug font-medium">{o.title}</h3>
              <p className={`mt-3 text-[15px] leading-relaxed ${i === 1 ? "text-paper/75" : "text-mist"}`}>{o.text[0]}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm">
                Részletek
                <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </span>
            </div>
          </Link>
        </Focus>
      ))}
    </div>
  );
}

/** Address, phones and the week's hours with today marked. */
export function VisitPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
      <div className="flex flex-col justify-between rounded-[2rem] bg-paper-2 p-7 sm:p-10">
        <div>
          <h3 className="text-sm text-mist">Cím</h3>
          <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-draw mt-2 inline-block font-display text-4xl leading-tight sm:text-5xl">
            {SITE.address.city}, {SITE.address.street}
          </a>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-sm text-mist">Telefon</h3>
              {SITE.phones.map((p) => (
                <a key={p.href} href={p.href} className="link-draw mt-1 block w-max text-lg">
                  {p.label}
                </a>
              ))}
            </div>
            <div>
              <h3 className="text-sm text-mist">E-mail</h3>
              <a href={`mailto:${SITE.email}`} className="link-draw mt-1 block w-max text-lg">
                {SITE.email}
              </a>
              <h3 className="mt-5 text-sm text-mist">Facebook</h3>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="link-draw mt-1 block w-max text-lg">
                Szolane Optika
              </a>
            </div>
          </div>
        </div>
        <dl className="mt-10 divide-y divide-line border-y border-line">
          {HOURS.map((h, i) => (
            <TodayRow key={h.day} index={i}>
              <dt>{h.day}</dt>
              <dd className="tabular-nums">{h.open ? `${fmtTime(h.open[0])}–${fmtTime(h.open[1])}` : "Zárva"}</dd>
            </TodayRow>
          ))}
        </dl>
      </div>
      <div className="relative min-h-[22rem] overflow-hidden rounded-[2rem] bg-paper-2">
        <iframe
          title="Szolane Optika a térképen"
          src={SITE.mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full grayscale-[0.6] contrast-[1.05]"
        />
      </div>
    </div>
  );
}
