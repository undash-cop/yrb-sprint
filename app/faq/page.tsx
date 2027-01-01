import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquirySection } from "@/components/EnquirySection";
import { LeadActions } from "@/components/LeadActions";
import { pages } from "@/lib/ai";
import { faqJsonLd, faqs } from "@/lib/faq";

export const metadata: Metadata = {
  title: pages.faq.title,
  description: pages.faq.description,
  alternates: {
    canonical: "/faq",
    types: { "text/markdown": "/faq.md" }
  },
  openGraph: {
    title: pages.faq.title,
    description: pages.faq.description,
    url: "/faq"
  }
};

export default function FaqPage() {
  return (
    <>
      <section className="page-hero" data-reveal>
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/faq", label: "FAQ" }]} />
          <p className="kicker">FAQ</p>
          <h1>Questions about laptop and desktop service in Hoskote</h1>
          <p>
            These answers use the public details for YRB Service Centre. If your question is about a machine, call,
            WhatsApp, or send an enquiry.
          </p>
          <LeadActions enquireHref="/contact#enquiry" />
          <div className="scan-strip" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <p className="kicker">FAQ</p>
        <h2>Common questions</h2>
        <div className="faq-list">
          {faqs.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
        <p>
          <Link href="/hoskote">Address, hours, and map for Hoskote</Link>
          {" · "}
          <Link href="/hours">Opening hours</Link>
          {" · "}
          <Link href="/before-you-visit">Before you visit</Link>
          {" · "}
          <Link href="/seasonal-offer">Seasonal offer</Link>
          {" · "}
          <Link href="/computer-repair">Computer repair</Link>
        </p>
      </section>

      <EnquirySection
        prefix="faq"
        lead="Call, WhatsApp, email, or send the form. Include the machine and the service you need."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }} />
    </>
  );
}
