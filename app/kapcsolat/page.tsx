import Focus from "@/components/Focus";
import ContactForm from "@/components/ContactForm";
import Lightbox from "@/components/Lightbox";
import OpenNow from "@/components/OpenNow";
import { VisitPanel } from "@/components/Blocks";
import { CONTACT, DOCS } from "@/lib/content";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/kapcsolat",
  "Kapcsolat és nyitvatartás",
  "Szolane Optika, 2766 Tápiószele, Jászberényi út 17. Telefon: +36 20 516 77 06. Nyitvatartás, térkép, időpontfoglalás és betegtájékoztatók.",
);

export default function ContactPage() {
  return (
    <>
      <section className="mx-auto max-w-[90rem] px-5 pt-32 pb-14 sm:px-8 sm:pt-40 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <Focus>
              <h1 className="font-display text-[4rem] leading-[0.9] sm:text-8xl lg:text-[9rem]">{CONTACT.title}</h1>
            </Focus>
            <Focus delay={0.1}>
              <div className="mt-8 flex flex-wrap gap-3">
                <OpenNow />
                <a href={SITE.phones[0].href} className="inline-flex min-h-11 items-center rounded-full bg-emerald px-6 text-paper">
                  {SITE.phones[0].label}
                </a>
              </div>
            </Focus>
          </div>
          <Focus delay={0.15}>
            <p className="text-lg leading-relaxed text-ink/75">{CONTACT.intro}</p>
          </Focus>
        </div>
      </section>

      <section className="mx-auto max-w-[90rem] px-5 pb-6 sm:px-8 lg:px-12">
        <VisitPanel />
        <p className="mt-6 max-w-3xl text-ink/70">{CONTACT.note}</p>
        <p className="mt-2 text-sm text-mist">Cégnév: {SITE.company}</p>
      </section>

      <section className="mx-auto grid max-w-[90rem] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:px-12">
        <div>
          <Focus>
            <h2 className="font-display text-[2.4rem] leading-none sm:text-6xl">{CONTACT.formTitle}</h2>
          </Focus>
          <p className="mt-8 leading-relaxed text-ink/70">{CONTACT.form}</p>
        </div>
        <ContactForm />
      </section>

      <section id="tajekoztatok" className="scroll-mt-28 bg-paper-2">
        <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:px-12">
          <Focus>
            <h2 className="font-display text-[2.4rem] leading-none sm:text-6xl">Betegtájékoztatók</h2>
            <p className="mt-4 mb-10 max-w-2xl text-ink/70">Házirend, engedélyezett szakmák, telemedicinális ellátás és betegjogi képviselet. Kattintson a dokumentumra a nagyításhoz.</p>
          </Focus>
          <Lightbox items={DOCS} variant="docs" />
        </div>
      </section>
    </>
  );
}
