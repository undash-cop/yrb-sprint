import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquirySection } from "@/components/EnquirySection";
import { LeadActions } from "@/components/LeadActions";
import { ProcessBand } from "@/components/ProcessBand";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { pages } from "@/lib/ai";
import { servicePath, services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: pages["seasonal-offer"].title,
  description: pages["seasonal-offer"].description,
  alternates: {
    canonical: "/seasonal-offer",
    types: { "text/markdown": "/seasonal-offer.md" }
  },
  openGraph: {
    title: pages["seasonal-offer"].title,
    description: pages["seasonal-offer"].description,
    url: "/seasonal-offer"
  }
};

export default function SeasonalOfferPage() {
  const whatsappMessage = `Hello ${site.name}, I would like to ask about the 20% seasonal discount in ${site.locality}.`;

  return (
    <>
      <section className="page-hero" data-reveal>
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/seasonal-offer", label: "Seasonal offer" }]} />
          <p className="kicker">Seasonal offer</p>
          <h1>20% seasonal discount in Hoskote</h1>
          <p>
            Ask about the 20% seasonal discount when you call, WhatsApp, or send an enquiry to YRB Service Centre.
            Include the machine and the service you need.
          </p>
          <LeadActions whatsappMessage={whatsappMessage} enquireHref="/contact#enquiry" />
          <div className="scan-strip" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <div className="split">
          <div>
            <p className="kicker">How to ask</p>
            <h2>Ask when you contact the service centre</h2>
            <ul className="plain-list">
              <li>Call, WhatsApp, or send an enquiry</li>
              <li>Mention the brand and what the machine is doing</li>
              <li>Ask about the 20% seasonal discount</li>
              <li>Organisation name, if this is for an organisation or IT company</li>
            </ul>
          </div>
          <div className="panel">
            <h3>Visit or call</h3>
            <p>{site.address}</p>
            <p>
              {site.hours[0]}
              <br />
              {site.hours[1]}
            </p>
            <p>
              <Link href="/hoskote">Address, hours, and map</Link>
              {" · "}
              <Link href="/hours">Opening hours</Link>
              {" · "}
              <Link href="/before-you-visit">Before you visit</Link>
            </p>
          </div>
        </div>
      </section>

      <ProcessBand />

      <section className="band" data-reveal>
        <p className="kicker">Services</p>
        <h2>Work you can ask about</h2>
        <ul className="service-grid">
          {services.map((service) => (
            <li key={service.id}>
              <h3>
                <Link href={servicePath(service)}>{service.title}</Link>
              </h3>
              <p>{service.copy}</p>
            </li>
          ))}
        </ul>
        <p>
          <Link href="/computer-repair">Computer repair</Link>
          {" · "}
          <Link href="/laptop-repair">Laptop repair</Link>
          {" · "}
          <Link href="/desktop-repair">Desktop repair</Link>
        </p>
      </section>

      <ReviewPrompt />
      <EnquirySection
        prefix="offer"
        whatsappMessage={whatsappMessage}
        lead="Call, WhatsApp, or send the form. Include the machine, the service you need, and that you are asking about the 20% seasonal discount."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Offer",
            name: "20% seasonal discount",
            description:
              "Ask about the 20% seasonal discount when you call, WhatsApp, or send an enquiry to YRB Service Centre in Hoskote.",
            url: `${site.url}/seasonal-offer`,
            seller: {
              "@type": "LocalBusiness",
              name: site.name,
              telephone: site.phoneDisplay,
              email: site.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: site.streetAddress,
                addressLocality: site.locality,
                addressRegion: site.region,
                postalCode: site.postalCode,
                addressCountry: site.country
              }
            }
          })
        }}
      />
    </>
  );
}
