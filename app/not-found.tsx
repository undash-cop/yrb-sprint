import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/EnquiryForm";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found | YRB Service Centre",
  description: "That page is not on the YRB Service Centre website. Call, WhatsApp, email, or send an enquiry."
};

export default function NotFound() {
  return (
    <>
      <section className="band notfound" data-reveal>
        <p className="kicker">404</p>
        <h1>Page not found</h1>
        <p className="section-lead">
          That page is not on the YRB Service Centre website. You can go back to the home page, or call, WhatsApp, email,
          or send an enquiry.
        </p>
        <p>
          {site.address}
          <br />
          {site.hours[0]}. {site.hours[1]}.
        </p>
        <div className="scan-strip" aria-hidden="true">
          <span />
        </div>
        <div className="hero-actions" style={{ marginTop: 22 }}>
          <a className="btn btn-amber" href="/">
            Back to the home page
          </a>
          <a className="btn btn-ghost" href={site.phoneHref}>
            Call {site.phoneDisplay}
          </a>
          <a className="btn btn-whatsapp" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a className="btn btn-ghost" href={`mailto:${site.email}`}>
            Email the service centre
          </a>
        </div>
        <p>
          <Link href="/services">Services</Link>
          {" · "}
          <Link href="/guides">Guides</Link>
          {" · "}
          <Link href="/faq">FAQ</Link>
          {" · "}
          <Link href="/hoskote">Hoskote</Link>
          {" · "}
          <Link href="/hours">Hours</Link>
          {" · "}
          <Link href="/before-you-visit">Before you visit</Link>
          {" · "}
          <Link href="/computer-repair">Computer repair</Link>
          {" · "}
          <Link href="/laptop-repair">Laptop repair</Link>
          {" · "}
          <Link href="/desktop-repair">Desktop repair</Link>
          {" · "}
          <Link href="/seasonal-offer">Seasonal offer</Link>
          {" · "}
          <Link href="/contact">Contact</Link>
        </p>
      </section>

      <section className="band enquiry" data-reveal id="enquiry">
        <p className="kicker">Enquiry</p>
        <h2>Send an enquiry</h2>
        <p className="section-lead">
          Include the machine and the service you need. Organisations and IT companies can add the organisation name.
        </p>
        <EnquiryForm prefix="notfound" />
      </section>
    </>
  );
}
