import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquirySection } from "@/components/EnquirySection";
import { LeadActions } from "@/components/LeadActions";
import { ProcessBand } from "@/components/ProcessBand";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { pages } from "@/lib/ai";
import { brandPath, brands } from "@/lib/brands";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: pages.about.title,
  description: pages.about.description,
  alternates: {
    canonical: "/about",
    types: { "text/markdown": "/about.md" }
  },
  openGraph: {
    title: pages.about.title,
    description: pages.about.description,
    url: "/about"
  }
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero" data-reveal>
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/about", label: "About" }]} />
          <p className="kicker">About</p>
          <h1>About YRB Service Centre</h1>
          <p>
            YRB Service Centre is a laptop and desktop service centre on Kammavarinagara Road, Hoskote. Home users,
            organisations, and IT companies can ask about repair, maintenance, IT products, and AMC support.
          </p>
          <LeadActions enquireHref="/contact#enquiry" />
          <div className="scan-strip" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <div className="split">
          <div>
            <p className="kicker">The service centre</p>
            <h2>Repair and service in Hoskote</h2>
            <p className="section-lead">
              YRB Service Centre works on laptops and desktops. The work includes chip-level repair, preventive
              maintenance, keyboard repair, display repair, and general laptop and desktop service.
            </p>
            <p className="section-lead">
              The service centre also supplies IT products and provides AMC support for organisations and IT companies.
              Call, WhatsApp, email, or send an enquiry with the machine and what you need.
            </p>
            <p className="brand-row">
              {brands.map((brand, index) => (
                <span key={brand.slug}>
                  {index > 0 ? " · " : ""}
                  <Link href={brandPath(brand)}>{brand.name}</Link>
                </span>
              ))}
            </p>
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
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p>
              <Link href="/hoskote">Address, hours, and map</Link>
              {" · "}
              <Link href="/hours">Opening hours</Link>
            </p>
            <p>
              <Link href="/computer-repair">Computer repair</Link>
              {" · "}
              <Link href="/laptop-repair">Laptop repair</Link>
              {" · "}
              <Link href="/desktop-repair">Desktop repair</Link>
            </p>
            <LeadActions enquireHref="/contact#enquiry" />
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <p className="kicker">Customers</p>
        <h2>Home users, organisations, and IT companies</h2>
        <div className="audience-grid">
          <article className="panel">
            <h3>Home users</h3>
            <p>
              Bring a personal laptop or desktop for repair, maintenance, or general service. Call or send an enquiry with
              the brand and what the machine is doing.
            </p>
          </article>
          <article className="panel">
            <h3>Organisations</h3>
            <p>
              Organisations can ask about repair, laptop and desktop service, IT products, and AMC support. Include the
              organisation name when you send an enquiry.
            </p>
            <p>
              <Link href="/organisations">Organisation and IT company support</Link>
            </p>
          </article>
          <article className="panel">
            <h3>IT companies</h3>
            <p>
              IT companies can arrange repair, laptop and desktop service, IT products, and AMC support with YRB Service
              Centre. Include the company name and the machines involved.
            </p>
            <p>
              <Link href="/organisations">Organisation and IT company support</Link>
            </p>
          </article>
        </div>
      </section>

      <ProcessBand />
      <ReviewPrompt />
      <EnquirySection
        prefix="about"
        lead="Call, WhatsApp, email, or send the form. Include the machine and the service you need."
        extraLink={{ href: "/services", label: "See the services" }}
      />
    </>
  );
}
