import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE } from "@/lib/site";
import { LOCAL_BUSINESS } from "@/lib/seo";

const funnelSans = Funnel_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-sans-face", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-geist-mono", display: "swap" });
const funnelDisplay = Funnel_Display({ subsets: ["latin", "latin-ext"], variable: "--font-display-face", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Szolane Optika – Éles látás, biztos választás | Tápiószele", template: "%s · Szolane Optika" },
  description: SITE.description,
  keywords: ["optika Tápiószele", "szemvizsgálat", "szemüveg", "napszemüveg", "kontaktlencse", "szemész", "Varilux", "Szolane Optika"],
  openGraph: { siteName: SITE.name, locale: "hu_HU", type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Szolane Optika" }] },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0a271f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu" className={`${funnelSans.variable} ${funnelDisplay.variable} ${geistMono.variable}`}>
      <body>
        <a href="#tartalom" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-emerald focus:px-4 focus:py-2 focus:text-paper">
          Ugrás a tartalomra
        </a>
        <SmoothScroll />
        <Header />
        <main id="tartalom">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS) }} />
      </body>
    </html>
  );
}
