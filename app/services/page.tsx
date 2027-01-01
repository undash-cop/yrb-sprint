import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquirySection } from "@/components/EnquirySection";
import { LeadActions } from "@/components/LeadActions";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { ScanBoot } from "@/components/ScanBoot";
import { ScanStage } from "@/components/ScanStage";
import { pages } from "@/lib/ai";
import { brandPath, brands } from "@/lib/brands";
import { servicePath, services } from "@/lib/services";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: pages.services.title,
  description: pages.services.description,
  alternates: {
    canonical: "/services",
    types: { "text/markdown": "/services.md" }
  },
  openGraph: {
    title: pages.services.title,
    description: pages.services.description,
    url: "/services"
  }
};

export default function ServicesPage() {
  return (
    <>
      <section className="hero hero-compact" aria-labelledby="hero-title">
        <ScanStage />
        <div className="hero-copy">
          <Breadcrumbs items={[{ href: "/services", label: "Services" }]} />
          <p className="kicker">Services</p>
          <h1 id="hero-title">Services in Hoskote</h1>
          <p className="lead">
            Chip-level repair, preventive maintenance, keyboard repair, display repair, laptop and desktop service, IT
            products, and AMC support.
          </p>
          <LeadActions enquireHref="#enquiry" />
        </div>
        <div className="service-rail" id="service-rail">
          <p className="rail-label">Services</p>
          <div className="rail-list">
            {services.map((service) => (
              <button key={service.id} type="button" className="chip" data-service={service.id}>
                {service.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="band" data-reveal id="service-list">
        <p className="kicker">Services</p>
        <h2>Laptop and desktop service in Hoskote</h2>
        <p className="section-lead">
          These are the services at YRB Service Centre. Open a service page for the details, then call, WhatsApp, or send
          an enquiry with the machine and what you need.
        </p>
        <p>
          <Link href="/computer-repair">Computer repair</Link>
          {" · "}
          <Link href="/laptop-repair">Laptop repair</Link>
          {" · "}
          <Link href="/desktop-repair">Desktop repair</Link>
        </p>
        <div className="service-list">
          {services.map((service) => (
            <article className="service-row" key={service.id}>
              <h3>
                <Link href={servicePath(service)}>{service.title}</Link>
              </h3>
              <p>{service.copy}</p>
              <div className="service-row-actions">
                <Link className="btn btn-ghost" href={servicePath(service)}>
                  Open this service
                </Link>
                <button className="btn btn-ghost" type="button" data-lock={service.id}>
                  Ask about this service
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="band brands" data-reveal>
        <p className="kicker">Brands</p>
        <h2>Laptop and desktop brands</h2>
        <p className="section-lead">YRB Service Centre works on these laptop and desktop brands.</p>
        <ul className="brand-list">
          {brands.map((brand) => (
            <li key={brand.slug}>
              <Link href={brandPath(brand)}>{brand.name}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="band visit" data-reveal id="visit">
        <p className="kicker">Visit</p>
        <h2>Address and hours</h2>
        <div className="visit-grid">
          <div>
            <h3>Address</h3>
            <p>{site.address}</p>
          </div>
          <div>
            <h3>Hours</h3>
            <p>
              {site.hours[0]}
              <br />
              {site.hours[1]}
            </p>
          </div>
          <div>
            <h3>Phone, WhatsApp, and email</h3>
            <p>
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
              <br />
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
        </div>
        <p className="map-note">
          <a href={site.mapLink}>Open the map for Kammavarinagara Road, Hoskote</a>
        </p>
        <p>
          <Link className="btn btn-ghost" href="/hoskote">
            Visit the service centre
          </Link>
        </p>
      </section>

      <section className="band offer" data-reveal>
        <p className="kicker">Seasonal offer</p>
        <h2>20% seasonal discount</h2>
        <p>Ask about the 20% seasonal discount when you call, WhatsApp, or send an enquiry.</p>
        <p>
          <Link className="btn btn-ghost" href="/seasonal-offer">
            Ask about the seasonal discount
          </Link>
        </p>
      </section>

      <ReviewPrompt />

      <EnquirySection
        prefix="services"
        lead="Call, WhatsApp, email, or send the form. Include the machine and the service you need."
      />
      <ScanBoot />
    </>
  );
}
