import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquirySection } from "@/components/EnquirySection";
import { LeadActions } from "@/components/LeadActions";
import { ProcessBand } from "@/components/ProcessBand";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { pages } from "@/lib/ai";
import { brandPath, brands } from "@/lib/brands";
import { guidePath, guides } from "@/lib/guides";
import { servicePath, services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: pages.hoskote.title,
  description: pages.hoskote.description,
  alternates: {
    canonical: "/hoskote",
    types: { "text/markdown": "/hoskote.md" }
  },
  openGraph: {
    title: pages.hoskote.title,
    description: pages.hoskote.description,
    url: "/hoskote"
  }
};

export default function HoskotePage() {
  return (
    <>
      <section className="page-hero" data-reveal>
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/hoskote", label: "Hoskote" }]} />
          <p className="kicker">Hoskote</p>
          <h1>Laptop and desktop service in Hoskote</h1>
          <p>
            YRB Service Centre is on Kammavarinagara Road, Hoskote. Home users, organisations, and IT companies can call,
            WhatsApp, email, or send an enquiry, or visit during opening hours.
          </p>
          <LeadActions enquireHref="/contact#enquiry" extra={{ href: site.mapLink, label: "Open the map" }} />
          <div className="scan-strip" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <div className="split">
          <div>
            <p className="kicker">Visit</p>
            <h2>Address and hours</h2>
            <p className="section-lead">{site.address}</p>
            <p className="section-lead">
              {site.hours[0]}
              <br />
              {site.hours[1]}
            </p>
            <p className="section-lead">
              When you call or write, include the brand and what the laptop or desktop is doing. Organisations and IT
              companies can add the organisation name.
            </p>
          </div>
          <div className="panel">
            <h3>What to include</h3>
            <ul className="plain-list">
              <li>Brand and model, if you know them</li>
              <li>What the machine is doing</li>
              <li>The service you need</li>
              <li>Organisation name, if this is for an organisation or IT company</li>
            </ul>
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

      <ProcessBand />

      <section className="band" data-reveal>
        <p className="kicker">Services</p>
        <h2>Work you can ask about in Hoskote</h2>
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
      </section>

      <section className="band" data-reveal>
        <p className="kicker">Brands</p>
        <h2>Laptop and desktop brands</h2>
        <p className="brand-row">
          {brands.map((brand, index) => (
            <span key={brand.slug}>
              {index > 0 ? " · " : ""}
              <Link href={brandPath(brand)}>{brand.name}</Link>
            </span>
          ))}
        </p>
      </section>

      <section className="band" data-reveal>
        <p className="kicker">Guides</p>
        <h2>Common problems before you visit</h2>
        <ul className="service-grid">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <h3>
                <Link href={guidePath(guide)}>{guide.title}</Link>
              </h3>
              <p>{guide.headline}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="band" data-reveal>
        <p className="kicker">More pages</p>
        <h2>FAQ and organisation support</h2>
        <p className="section-lead">
          Hours, contact, and organisation requests are also on the FAQ and organisation pages.
        </p>
        <p>
          <Link href="/computer-repair">Computer repair</Link>
          {" · "}
          <Link href="/laptop-repair">Laptop repair</Link>
          {" · "}
          <Link href="/desktop-repair">Desktop repair</Link>
          {" · "}
          <Link href="/seasonal-offer">Seasonal offer</Link>
          {" · "}
          <Link href="/hours">Opening hours</Link>
          {" · "}
          <Link href="/before-you-visit">Before you visit</Link>
          {" · "}
          <Link href="/faq">FAQ</Link>
          {" · "}
          <Link href="/organisations">Organisation and IT company support</Link>
        </p>
      </section>

      <ReviewPrompt />
      <EnquirySection
        prefix="hoskote"
        lead="Call, WhatsApp, email, or send the form. Include the machine and the service you need. Organisations and IT companies can add the organisation name."
      />
    </>
  );
}
