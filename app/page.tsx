import type { Metadata } from "next";
import Link from "next/link";
import { EnquirySection } from "@/components/EnquirySection";
import { LeadActions } from "@/components/LeadActions";
import { ProcessBand } from "@/components/ProcessBand";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { ScanBoot } from "@/components/ScanBoot";
import { ScanStage } from "@/components/ScanStage";
import { pages } from "@/lib/ai";
import { faqJsonLd, faqs } from "@/lib/faq";
import { brandPath, brands } from "@/lib/brands";
import { guidePath, guides } from "@/lib/guides";
import { servicePath, services } from "@/lib/services";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: pages.home.title,
  description: pages.home.description,
  alternates: {
    canonical: "/",
    types: { "text/markdown": "/index.md" }
  },
  openGraph: {
    title: pages.home.title,
    description: pages.home.description,
    url: "/"
  }
};

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <ScanStage fullGradient />
        <div className="hero-copy">
          <p className="kicker">Hoskote, Bangalore</p>
          <h1 id="hero-title">Laptop and desktop service</h1>
          <p className="lead">
            YRB Service Centre repairs and services laptops and desktops for home users, organisations, and IT companies.
            Open Monday to Saturday, 10:00 AM–8:30 PM, and Sunday, 10:00 AM–5:00 PM.
          </p>
          <LeadActions enquireHref="/contact#enquiry" />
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

      <section className="band offer" data-reveal id="offer">
        <p className="kicker">Seasonal offer</p>
        <h2>20% seasonal discount</h2>
        <p>Ask about the 20% seasonal discount when you call, WhatsApp, or send an enquiry.</p>
        <p>
          <Link className="btn btn-ghost" href="/seasonal-offer">
            Ask about the seasonal discount
          </Link>
        </p>
      </section>

      <ProcessBand />

      <section className="band" data-reveal id="services">
        <p className="kicker">Services</p>
        <h2>Laptop and desktop service in Hoskote</h2>
        <p className="section-lead">
          Home users, organisations, and IT companies can call, WhatsApp, or write about repair, maintenance, IT products,
          and AMC support. Open a service for the details, then mention the machine and what you need.
        </p>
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
        <p>
          <a className="btn btn-ghost" href="/services">
            See the services
          </a>
        </p>
      </section>

      <section className="band" data-reveal id="guides">
        <p className="kicker">Guides</p>
        <h2>Common laptop and desktop problems</h2>
        <p className="section-lead">
          Note the fault, then call, WhatsApp, or send an enquiry. These guides cover problems people search for in
          Hoskote.
        </p>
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
        <p>
          <Link className="btn btn-ghost" href="/guides">
            See all problem guides
          </Link>
        </p>
      </section>

      <section className="band brands" data-reveal id="brands">
        <p className="kicker">Brands</p>
        <h2>Laptop and desktop brands</h2>
        <p className="section-lead">YRB Service Centre works on these laptop and desktop brands.</p>
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {site.brands.map((brand) => (
              <span key={`a-${brand}`}>{brand}</span>
            ))}
            {site.brands.map((brand) => (
              <span key={`b-${brand}`}>{brand}</span>
            ))}
          </div>
        </div>
        <p className="brand-row">
          {brands.map((brand, index) => (
            <span key={brand.slug}>
              {index > 0 ? " · " : ""}
              <Link href={brandPath(brand)}>{brand.name}</Link>
            </span>
          ))}
        </p>
      </section>

      <section className="band visit" data-reveal id="visit">
        <p className="kicker">Visit</p>
        <h2>YRB Service Centre, Hoskote</h2>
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
          {" "}
          <Link className="btn btn-ghost" href="/hours">
            Opening hours
          </Link>
          {" "}
          <Link className="btn btn-ghost" href="/before-you-visit">
            Before you visit
          </Link>
        </p>
      </section>

      <section className="band" data-reveal id="faq">
        <p className="kicker">FAQ</p>
        <h2>Questions before you visit</h2>
        <p className="section-lead">
          Hours, contact, brands, and organisation requests are answered here. Open the full FAQ if you need every
          question.
        </p>
        <div className="faq-list">
          {faqs.slice(0, 4).map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
        <p>
          <Link className="btn btn-ghost" href="/faq">
            See the full FAQ
          </Link>
        </p>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs.slice(0, 4))) }}
      />

      <section className="band" data-reveal id="organisations">
        <p className="kicker">Organisations</p>
        <h2>Support for organisations and IT companies</h2>
        <p className="section-lead">
          Ask about repair, laptop and desktop service, IT products, and AMC support. Include the organisation name when
          you call, WhatsApp, or send an enquiry.
        </p>
        <p>
          <Link className="btn btn-ghost" href="/organisations">
            Organisation support
          </Link>
        </p>
      </section>

      <ReviewPrompt />

      <EnquirySection
        prefix="home"
        lead="Call, WhatsApp, email, or send the form. Include the machine and the service you need. Organisations and IT companies can add the organisation name."
      />
      <ScanBoot />
    </>
  );
}
