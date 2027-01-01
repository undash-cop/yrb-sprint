import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquirySection } from "@/components/EnquirySection";
import { LeadActions } from "@/components/LeadActions";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { pages } from "@/lib/ai";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: pages.hours.title,
  description: pages.hours.description,
  alternates: {
    canonical: "/hours",
    types: { "text/markdown": "/hours.md" }
  },
  openGraph: {
    title: pages.hours.title,
    description: pages.hours.description,
    url: "/hours"
  }
};

export default function HoursPage() {
  const whatsappMessage = `Hello ${site.name}, I would like to visit during opening hours in ${site.locality}.`;

  return (
    <>
      <section className="page-hero" data-reveal>
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/hours", label: "Hours" }]} />
          <p className="kicker">Hours</p>
          <h1>Opening hours in Hoskote</h1>
          <p>
            YRB Service Centre is open Monday to Saturday, 10:00 AM–8:30 PM, and Sunday, 10:00 AM–5:00 PM. Call, WhatsApp,
            or send an enquiry, or visit during these hours.
          </p>
          <LeadActions whatsappMessage={whatsappMessage} enquireHref="/contact#enquiry" extra={{ href: "/hoskote", label: "Hoskote visit page" }} />
          <div className="scan-strip" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <div className="split">
          <div>
            <p className="kicker">When to visit</p>
            <h2>Weekday, Saturday, and Sunday hours</h2>
            <ul className="plain-list">
              <li>{site.hours[0]}</li>
              <li>{site.hours[1]}</li>
              <li>Sunday hours are shorter than Monday to Saturday</li>
              <li>Visit during these hours, or call, WhatsApp, or send an enquiry</li>
            </ul>
          </div>
          <div className="panel">
            <h3>Address</h3>
            <p>{site.address}</p>
            <p>
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p>
              <Link href="/before-you-visit">Before you visit</Link>
              {" · "}
              <Link href="/hoskote">Address, hours, and map</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="band" data-reveal id="map">
        <p className="kicker">Map</p>
        <h2>Find the service centre</h2>
        <p className="map-note">
          YRB Service Centre is on Kammavarinagara Road, Hoskote, Bangalore, Karnataka, IN - 562114.
        </p>
        <iframe
          className="map"
          title="Map of Kammavarinagara Road, Hoskote"
          src={site.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <p className="map-note">
          <a href={site.mapLink}>Open the map for Kammavarinagara Road, Hoskote</a>
        </p>
      </section>

      <ReviewPrompt />
      <EnquirySection
        prefix="hours"
        whatsappMessage={whatsappMessage}
        lead="Call, WhatsApp, or send the form. Include the machine and the service you need. You can also visit during opening hours."
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: site.name,
            url: `${site.url}/hours`,
            telephone: site.phoneDisplay,
            email: site.email,
            openingHours: site.openingHours,
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                opens: "10:00",
                closes: "20:30"
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Sunday",
                opens: "10:00",
                closes: "17:00"
              }
            ],
            address: {
              "@type": "PostalAddress",
              streetAddress: site.streetAddress,
              addressLocality: site.locality,
              addressRegion: site.region,
              postalCode: site.postalCode,
              addressCountry: site.country
            }
          })
        }}
      />
    </>
  );
}
