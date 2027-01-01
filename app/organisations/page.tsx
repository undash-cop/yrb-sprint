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
  title: pages.organisations.title,
  description: pages.organisations.description,
  alternates: {
    canonical: "/organisations",
    types: { "text/markdown": "/organisations.md" }
  },
  openGraph: {
    title: pages.organisations.title,
    description: pages.organisations.description,
    url: "/organisations"
  }
};

const organisationServices = services.filter((service) =>
  ["amc", "machine", "preventive", "products", "chip"].includes(service.id)
);

export default function OrganisationsPage() {
  const whatsappMessage = `Hello ${site.name}, I am contacting you for an organisation or IT company in ${site.locality}.`;

  return (
    <>
      <section className="page-hero" data-reveal>
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/organisations", label: "Organisations" }]} />
          <p className="kicker">Organisations</p>
          <h1>Laptop and desktop support for organisations in Hoskote</h1>
          <p>
            Organisations and IT companies can ask YRB Service Centre about repair, laptop and desktop service, IT
            products, and AMC support. Include the organisation name when you call, WhatsApp, or send an enquiry.
          </p>
          <LeadActions whatsappMessage={whatsappMessage} enquireHref="/contact?service=AMC%20support" />
          <div className="scan-strip" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <div className="split">
          <div>
            <p className="kicker">What to include</p>
            <h2>Organisation and IT company requests</h2>
            <ul className="plain-list">
              <li>Organisation or IT company name</li>
              <li>Approximate number of laptops and desktops</li>
              <li>The brands in use</li>
              <li>Whether you need repair, maintenance, IT products, or AMC support</li>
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
            </p>
          </div>
        </div>
      </section>

      <ProcessBand />

      <section className="band" data-reveal>
        <p className="kicker">Services</p>
        <h2>Work organisations can ask about</h2>
        <ul className="service-grid">
          {organisationServices.map((service) => (
            <li key={service.id}>
              <h3>
                <Link href={servicePath(service)}>{service.title}</Link>
              </h3>
              <p>{service.copy}</p>
            </li>
          ))}
        </ul>
      </section>

      <ReviewPrompt />
      <EnquirySection
        prefix="organisations"
        defaultService="AMC support"
        whatsappMessage={whatsappMessage}
        lead="Call, WhatsApp, or send the form. Include the organisation name, the machines, and the support you need."
      />
    </>
  );
}
