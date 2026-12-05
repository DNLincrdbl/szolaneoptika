import type { Metadata } from "next";
import { SITE, HOURS, fmtTime } from "./site";

export function pageMeta(path: string, title: string, description: string, image = "/og.jpg"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} · Szolane Optika`, description, url: path, siteName: SITE.name, locale: "hu_HU", type: "website", images: [{ url: image }] },
  };
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** schema.org data for search engines: the shop as an Optician with hours and address. */
export const LOCAL_BUSINESS = {
  "@context": "https://schema.org",
  "@type": "Optician",
  name: SITE.name,
  legalName: SITE.company,
  url: SITE.url,
  image: `${SITE.url}/og.jpg`,
  logo: `${SITE.url}/brand/logo-ink.png`,
  description: SITE.description,
  telephone: "+36205167706",
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    postalCode: SITE.address.zip,
    addressLocality: SITE.address.city,
    addressCountry: "HU",
  },
  openingHoursSpecification: HOURS.flatMap((h, i) =>
    h.open ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: DAYS[i], opens: fmtTime(h.open[0]).padStart(5, "0"), closes: fmtTime(h.open[1]).padStart(5, "0") }] : [],
  ),
  sameAs: [SITE.facebook],
  priceRange: "$$",
};
