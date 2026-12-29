import { Alegreya_Sans, Bellefair } from "next/font/google";
import Enquire from "@/components/Enquire";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { known, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import "./globals.css";

const bellefair = Bellefair({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bellefair",
});

const alegreyaSans = Alegreya_Sans({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-alegreya-sans",
});

const shared = pageMetadata({ description: site.description, path: "/" });

export const metadata = {
  ...shared,
  metadataBase: new URL(site.url),
  title: { default: "Home interiors, kitchens and wardrobes | Regal Interio", template: "%s | Regal Interio" },
};

const business = {
  "@type": "LocalBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  logo: `${site.url}/brand/regal-interio-logo.png`,
  image: `${site.url}/og/home.jpg`,
  telephone: known(site.phone) ?? undefined,
  email: known(site.email) ?? undefined,
  address: known(site.address) ?? undefined,
  sameAs: site.social.length ? site.social.map((s) => s.href) : undefined,
};

export const viewport = { themeColor: "#fdf9ee" };

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      className={`${bellefair.variable} ${alegreyaSans.variable}`}
      suppressHydrationWarning // the hero script marks <html> before hydration
    >
      <body>
        <a
          href="#main"
          className="button sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:h-13 focus:px-7"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <Enquire />
        <JsonLd data={business} />
      </body>
    </html>
  );
}
