import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { Call, Notices, Visit } from "@/components/home/Sections";
import { Wrap } from "@/components/home/ui";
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
      <PageHero title="Kapcsolat." lead="Hívjon minket, vagy nézzen be az üzletbe." image="/media/keretfal-4.webp" alt="Keretfal az üzletben" imgClass="object-[50%_40%]" />

      <div className="pt-24 sm:pt-32">
        <Visit />
      </div>

      <section className="pb-24 sm:pb-32">
        <Wrap>
          <div className="grid gap-10 focus-in rounded-[28px] bg-paper-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:p-16">
            <div>
              <h2 className="h-section text-ink">Írjon nekünk.</h2>
              <p className="lead mt-6 max-w-sm">Sürgős esetben inkább hívjon, úgy gyorsabban válaszolunk.</p>
              <p className="mt-8 text-[15px] text-ink/60">
                <a href={`mailto:${SITE.email}`} className="font-semibold text-emerald hover:underline">
                  {SITE.email}
                </a>
                <br />
                {SITE.company}
              </p>
            </div>
            <ContactForm />
          </div>
        </Wrap>
      </section>

      <Notices />
      <Call />
    </>
  );
}
