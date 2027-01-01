import type { Metadata } from "next";
import { Cinema } from "@/components/Cinema";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileBar } from "@/components/MobileBar";
import { SiteEffects } from "@/components/SiteEffects";
import { pages } from "@/lib/ai";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: pages.home.title,
    template: `%s`
  },
  description: pages.home.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  robots: { index: true, follow: true },
  icons: { icon: "/images/fav.png" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    images: [{ url: "/images/logo.png" }]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.locale} className="no-js" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content={site.themeColor} />
        <link rel="describedby" href="/llms.txt" />
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.remove("no-js");document.documentElement.classList.add("js");try{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("reduce-motion")}}catch(e){}`
          }}
        />
        <JsonLd />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Cinema />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <SiteEffects />
      </body>
    </html>
  );
}
