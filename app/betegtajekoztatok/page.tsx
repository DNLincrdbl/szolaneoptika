import PageHero from "@/components/PageHero";
import { AlertTriangle, Check, Globe, Mail, MapPin, Phone } from "lucide-react";
import { Call } from "@/components/home/Sections";
import { Pill, Wrap } from "@/components/home/ui";
import { PATIENT } from "@/lib/content";
import { LicenceCard } from "@/components/Licences";
import { LICENCES, SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/betegtajekoztatok",
  "Betegtájékoztatók – betegjogi képviselő, házirend, telemedicina",
  "A Szolane Optika betegtájékoztatói: a területileg illetékes betegjogi képviselő elérhetőségei, az intézmény házirendje, a telemedicinális ellátásról szóló tájékoztató és az engedélyezett szakmák.",
);

const JUMP = [
  { href: "#betegjogi-kepviselo", label: "Betegjogi képviselő" },
  { href: "#hazirend", label: "Házirend" },
  { href: "#telemedicina", label: "Telemedicina" },
  { href: "#intezmeny", label: "Intézményi adatok" },
];

const { rights: R, rules: H, tele: T } = PATIENT;

export default function PatientInfoPage() {
  return (
    <>
      <PageHero title={"Beteg\u00ADtájékoztatók."} lead="Ugyanaz, ami az üzletben ki van függesztve, most bárhonnan elérhetően.">
        <nav aria-label="Tájékoztatók" className="flex flex-wrap gap-2 lg:justify-end">
          {JUMP.map((j) => (
            <a key={j.href} href={j.href} className="inline-flex h-11 items-center rounded-full border border-ink/15 px-5 text-[15px] font-semibold text-ink transition-colors hover:border-emerald-deep hover:bg-emerald-deep hover:text-paper">
              {j.label}
            </a>
          ))}
        </nav>
      </PageHero>

      {/* 01 patient rights representative */}
      <section id="betegjogi-kepviselo" className="scroll-mt-24 py-24 sm:py-32">
        <Wrap className="grid gap-3 lg:grid-cols-[1.1fr_1fr]">
          <div className="px-3 sm:px-5 lg:pr-12">
            <h2 className="h-section text-ink">{R.title}.</h2>
            <p className="lead mt-6">{R.intro}</p>
            <h3 className="mt-12 text-xl font-bold tracking-[-0.02em] text-ink">{R.helpTitle}</h3>
            <ul className="mt-5 space-y-3">
              {R.help.map((h) => (
                <li key={h} className="flex gap-3 text-[16px] leading-relaxed text-ink/75">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald text-paper">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[14px] leading-relaxed text-ink/55">{R.note}</p>
          </div>

          <div className="grid gap-3">
            <div className="focus-in rounded-[28px] border border-line p-7 sm:p-10">
              <p className="text-[14px] text-ink/55">{R.person.role}</p>
              <p className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold tracking-[-0.03em] text-ink">{R.person.name}</p>
              <p className="mt-1 text-[15px] text-ink/60">{R.person.area}</p>
              <Pill href={R.person.phone.href} tone="emerald" className="mt-8">
                <Phone size={16} /> {R.person.phone.label}
              </Pill>
              <a href={`mailto:${R.person.email}`} className="mt-5 flex items-center gap-2 text-[15px] break-all text-emerald hover:underline">
                <Mail size={15} className="shrink-0" /> {R.person.email}
              </a>
              <dl className="mt-8 divide-y divide-line border-y border-line">
                {R.person.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 py-3 text-[15px]">
                    <dt className="text-ink/65">{h.days}</dt>
                    <dd className="font-semibold tabular-nums">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[14px] text-ink/60">{R.person.office}</p>
            </div>

            <div className="focus-in rounded-[28px] bg-paper-2 p-7 sm:p-10">
              <p className="text-lg font-bold tracking-[-0.02em] text-ink">{R.ijsz.name}</p>
              <a href={R.ijsz.green.href} className="mt-5 block">
                <span className="block text-[14px] text-ink/55">Ingyenesen hívható zöldszám</span>
                <span className="fig mt-2 block text-[2.4rem] text-emerald">{R.ijsz.green.label}</span>
              </a>
              <dl className="mt-8 grid gap-5 text-[15px] sm:grid-cols-2">
                <div>
                  <dt className="text-[13px] text-ink/50">Központi telefon</dt>
                  <dd>
                    <a href={R.ijsz.central.href} className="font-semibold tabular-nums hover:text-emerald">
                      {R.ijsz.central.label}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-ink/50">E-mail</dt>
                  <dd>
                    <a href={`mailto:${R.ijsz.email}`} className="font-semibold break-all hover:text-emerald">
                      {R.ijsz.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-[13px] text-ink/50">
                    <MapPin size={13} /> Cím
                  </dt>
                  <dd>{R.ijsz.address}</dd>
                </div>
                <div>
                  <dt className="text-[13px] text-ink/50">Levelezési cím</dt>
                  <dd>{R.ijsz.post}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-[13px] text-ink/50">
                    <Globe size={13} /> Honlap
                  </dt>
                  <dd>
                    <a href={R.ijsz.web} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-emerald">
                      www.ijsz.hu
                    </a>
                  </dd>
                </div>
              </dl>
              <p lang="en" className="mt-8 border-t border-line pt-5 text-[14px] text-ink/60">
                {R.foreignNote}{" "}
                <a href={R.ijsz.foreign.href} className="font-semibold whitespace-nowrap text-ink tabular-nums">
                  {R.ijsz.foreign.label}
                </a>
              </p>
            </div>
            <p className="px-3 text-[13px] text-ink/45">{R.checked}</p>
          </div>
        </Wrap>
      </section>

      {/* 02 house rules */}
      <section id="hazirend" className="scroll-mt-24 pb-24 sm:pb-32">
        <Wrap>
          <div className="focus-in rounded-[28px] bg-paper-2 px-7 py-14 sm:px-12 sm:py-20 lg:px-16">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <h2 className="h-section text-ink">{H.title}.</h2>
                <p className="lead mt-6">{H.intro}</p>
                <p className="mt-6 text-[14px] text-ink/50">
                  {SITE.company} · Szolgáltató azonosító {SITE.providerId}
                  <br />
                  {H.effective}
                </p>
              </div>
              <ol className="grid gap-3">
                {H.items.map((r, i) => (
                  <li key={r.title} className="grid gap-3 rounded-[22px] bg-paper p-6 sm:grid-cols-[3.5rem_1fr] sm:gap-5 sm:p-7">
                    <span className="fig text-[2rem] text-gold">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-lg font-bold tracking-[-0.02em] text-ink">{r.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{r.text}</p>
                    </div>
                  </li>
                ))}
                <li className="px-2 pt-3 text-lg font-bold text-emerald">{H.outro}</li>
              </ol>
            </div>
          </div>
        </Wrap>
      </section>

      {/* 03 telemedicine */}
      <section id="telemedicina" className="scroll-mt-24 pb-24 sm:pb-32">
        <Wrap>
          <div className="flex flex-col gap-6 px-3 sm:px-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h2 className="h-section text-ink">{T.title}.</h2>
              <p className="lead mt-6">{T.kicker} a személyes jelenlét nélküli szemészeti konzultációról.</p>
            </div>
            <Pill href={T.booking.href} tone="emerald" className="self-start lg:self-auto">
              Egyeztetés: {T.booking.label}
            </Pill>
          </div>
          <dl className="mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {T.items.map((t, i) => (
              <div key={t.q} className="flex flex-col focus-in rounded-[28px] border border-line p-7">
                <span className="font-mono text-xs text-ink/40">{String(i + 1).padStart(2, "0")}</span>
                <dt className="mt-6 text-lg leading-snug font-bold tracking-[-0.02em] text-ink">{t.q}</dt>
                <dd className="mt-3 text-[15px] leading-relaxed text-ink/70">{t.a}</dd>
              </div>
            ))}
            <div role="note" className="flex flex-col focus-in rounded-[28px] bg-emerald-deep p-7 text-paper">
              <AlertTriangle size={22} className="text-gold-soft" />
              <dt className="mt-6 text-lg font-bold tracking-[-0.02em] text-gold-soft">{T.urgentTitle}</dt>
              <dd className="mt-3 text-[15px] leading-relaxed text-paper/80">{T.urgent}</dd>
            </div>
          </dl>
        </Wrap>
      </section>

      {/* 04 the institution: what the "Információ" and licence notices say */}
      <section id="intezmeny" className="scroll-mt-24 pb-24 sm:pb-32">
        <Wrap className="grid gap-3 lg:grid-cols-[1fr_1fr_1fr]">
          <div className="flex flex-col justify-between gap-10 focus-in rounded-[28px] bg-emerald p-7 text-paper sm:p-10">
            <div>
              <h2 className="h-card text-[clamp(1.75rem,2.6vw,2.4rem)]">Járóbeteg-szakellátó intézmény.</h2>
            </div>
            <div className="space-y-1 text-[15px] text-paper/75">
              <p className="text-lg font-semibold text-paper">Nem NEAK-finanszírozott szolgáltató.</p>
              <p>
                {SITE.company} · Szolgáltató azonosító <span className="tabular-nums">{SITE.providerId}</span>
              </p>
              <p>{SITE.address.full}</p>
            </div>
          </div>
          {LICENCES.map((l) => (
            <LicenceCard key={l.code} l={l} />
          ))}
        </Wrap>
      </section>

      <Call title="Kérdése van?" lead="Hívjon minket, szívesen segítünk az időpont-egyeztetésben és minden kérdésben." />
    </>
  );
}
