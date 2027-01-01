import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquirySection } from "@/components/EnquirySection";
import { LeadActions } from "@/components/LeadActions";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { pages } from "@/lib/ai";
import { guidePath, guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: pages.guides.title,
  description: pages.guides.description,
  alternates: {
    canonical: "/guides",
    types: { "text/markdown": "/guides.md" }
  },
  openGraph: {
    title: pages.guides.title,
    description: pages.guides.description,
    url: "/guides"
  }
};

export default function GuidesPage() {
  return (
    <>
      <section className="page-hero" data-reveal>
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/guides", label: "Guides" }]} />
          <p className="kicker">Guides</p>
          <h1>Laptop and desktop problems in Hoskote</h1>
          <p>
            These guides help you note the fault before you call, WhatsApp, or send an enquiry. YRB Service Centre can
            then check the machine.
          </p>
          <LeadActions enquireHref="/contact#enquiry" />
          <div className="scan-strip" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <p className="kicker">Guides</p>
        <h2>Choose the problem</h2>
        <ul className="service-grid">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <h3>
                <Link href={guidePath(guide)}>{guide.title}</Link>
              </h3>
              <p>{guide.intro}</p>
            </li>
          ))}
        </ul>
      </section>

      <ReviewPrompt />
      <EnquirySection
        prefix="guides"
        lead="Call, WhatsApp, email, or send the form. Include the brand and what the machine is doing."
      />
    </>
  );
}
