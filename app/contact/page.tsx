import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { LeadActions } from "@/components/LeadActions";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { pages } from "@/lib/ai";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: pages.contact.title,
  description: pages.contact.description,
  alternates: {
    canonical: "/contact",
    types: { "text/markdown": "/contact.md" }
  },
  openGraph: {
    title: pages.contact.title,
    description: pages.contact.description,
    url: "/contact"
  }
};

export default async function ContactPage({
  searchParams
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <section className="page-hero" data-reveal>
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/contact", label: "Contact" }]} />
          <p className="kicker">Contact</p>
          <h1>Contact YRB Service Centre</h1>
          <p>
            Call, WhatsApp, email, or send an enquiry for a home repair, an organisation request, or work arranged with an
            IT company. Monday to Saturday 10:00 AM–8:30 PM. Sunday 10:00 AM–5:00 PM.
          </p>
          <LeadActions enquireHref="/contact#enquiry" extra={{ href: "/hoskote", label: "Hoskote visit page" }} />
          <div className="scan-strip" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className="band" data-reveal id="enquiry">
        <div className="contact-grid">
          <div className="panel">
            <h2>Service centre details</h2>
            <ul className="contact-list">
              <li>
                <strong>Address</strong>
                <br />
                {site.address}
              </li>
              <li>
                <strong>Phone</strong>
                <br />
                <a href={site.phoneHref}>{site.phoneDisplay}</a>
              </li>
              <li>
                <strong>WhatsApp</strong>
                <br />
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <strong>Email</strong>
                <br />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <strong>Hours</strong>
                <br />
                {site.hours[0]}
                <br />
                {site.hours[1]}
              </li>
            </ul>
            <div className="contact-actions">
              <a className="btn btn-amber" href={site.phoneHref}>
                Call {site.phoneDisplay}
              </a>
              <a className="btn btn-whatsapp" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <a className="btn btn-ghost" href={`mailto:${site.email}`}>
                Email the service centre
              </a>
            </div>
          </div>
          <div>
            <h2>Send an enquiry</h2>
            <p className="section-lead">
              Include the machine and the service you need. Organisations and IT companies can add the organisation name.
            </p>
            <EnquiryForm prefix="contact" defaultService={params.service || ""} />
          </div>
        </div>
      </section>

      <section className="band" data-reveal id="map">
        <p className="kicker">Map</p>
        <h2>Find the service centre</h2>
        <p className="map-note">
          YRB Service Centre is on Kammavarinagara Road, Hoskote, Bangalore, Karnataka, IN - 562114. Monday to Saturday,
          10:00 AM–8:30 PM. Sunday, 10:00 AM–5:00 PM.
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
          {" · "}
          <Link href="/hoskote">Laptop and desktop service in Hoskote</Link>
          {" · "}
          <Link href="/hours">Opening hours</Link>
          {" · "}
          <Link href="/before-you-visit">Before you visit</Link>
          {" · "}
          <Link href="/computer-repair">Computer repair</Link>
          {" · "}
          <Link href="/laptop-repair">Laptop repair</Link>
          {" · "}
          <Link href="/desktop-repair">Desktop repair</Link>
        </p>
      </section>

      <ReviewPrompt />
    </>
  );
}
