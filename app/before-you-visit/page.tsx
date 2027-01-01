import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquirySection } from "@/components/EnquirySection";
import { LeadActions } from "@/components/LeadActions";
import { ProcessBand } from "@/components/ProcessBand";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { pages } from "@/lib/ai";
import { guidePath, guides } from "@/lib/guides";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: pages["before-you-visit"].title,
  description: pages["before-you-visit"].description,
  alternates: {
    canonical: "/before-you-visit",
    types: { "text/markdown": "/before-you-visit.md" }
  },
  openGraph: {
    title: pages["before-you-visit"].title,
    description: pages["before-you-visit"].description,
    url: "/before-you-visit"
  }
};

export default function BeforeYouVisitPage() {
  return (
    <>
      <section className="page-hero" data-reveal>
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/before-you-visit", label: "Before you visit" }]} />
          <p className="kicker">Before you visit</p>
          <h1>What to note before you visit Hoskote</h1>
          <p>
            Call, WhatsApp, or send an enquiry with the brand and what the laptop or desktop is doing. You can also visit
            YRB Service Centre on Kammavarinagara Road during opening hours.
          </p>
          <LeadActions enquireHref="/contact#enquiry" extra={{ href: "/hours", label: "Opening hours" }} />
          <div className="scan-strip" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <div className="split">
          <div>
            <p className="kicker">What to include</p>
            <h2>Details that help the service centre</h2>
            <ul className="plain-list">
              <li>Brand and model, if you know them</li>
              <li>Whether it is a laptop or a desktop</li>
              <li>What the machine is doing</li>
              <li>The service you need</li>
              <li>Organisation name, if this is for an organisation or IT company</li>
              <li>Whether files on the machine are important to keep</li>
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
              <Link href="/hours">Opening hours</Link>
              {" · "}
              <Link href="/hoskote">Address, hours, and map</Link>
            </p>
          </div>
        </div>
      </section>

      <ProcessBand />

      <section className="band" data-reveal>
        <p className="kicker">Guides</p>
        <h2>Note the problem first</h2>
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

      <ReviewPrompt />
      <EnquirySection
        prefix="visit"
        lead="Call, WhatsApp, or send the form. Include the brand, whether it is a laptop or desktop, and what the machine is doing."
      />
    </>
  );
}
