import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import { SITE } from "@/lib/site";
import { LOCAL_BUSINESS } from "@/lib/seo";

const instrument = Instrument_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-sans-face", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Szolane Optika – Optika és szemészet Tápiószelén", template: "%s · Szolane Optika" },
  description: SITE.description,
  keywords: ["optika Tápiószele", "szemvizsgálat", "szemüveg", "napszemüveg", "kontaktlencse", "szemész", "Varilux", "Szolane Optika"],
  openGraph: { siteName: SITE.name, locale: "hu_HU", type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Szolane Optika" }] },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0a271f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu" className={`${instrument.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body>
        {/* decide before the first paint whether the opening plays: once a session, never for reduced motion */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement;d.dataset.intro=sessionStorage.getItem("szolane-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches?"skip":"play"}catch(e){document.documentElement.dataset.intro="skip"}`,
          }}
        />
        <noscript>
          <style>{`#intro{display:none}`}</style>
        </noscript>
        <Intro />
        <a href="#tartalom" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-emerald focus:px-4 focus:py-2 focus:text-paper">
          Ugrás a tartalomra
        </a>
        <Header />
        <main id="tartalom">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS) }} />
      </body>
    </html>
  );
}
