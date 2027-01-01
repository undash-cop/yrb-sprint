import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquirySection } from "@/components/EnquirySection";
import { LeadActions } from "@/components/LeadActions";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { brandPath, brands } from "@/lib/brands";
import { pages } from "@/lib/ai";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: pages.brands.title,
  description: pages.brands.description,
  alternates: {
    canonical: "/brands",
    types: { "text/markdown": "/brands.md" }
  },
  openGraph: {
    title: pages.brands.title,
    description: pages.brands.description,
    url: "/brands"
  }
};

export default function BrandsPage() {
  return (
    <>
      <section className="page-hero" data-reveal>
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/brands", label: "Brands" }]} />
          <p className="kicker">Brands</p>
          <h1>Laptop and desktop brands in Hoskote</h1>
          <p>
            YRB Service Centre works on Dell, Compaq, Lenovo, Samsung, HP, IBM, Asus, Wipro, Toshiba, and Acer. Open a
            brand, then call, WhatsApp, or send an enquiry with the model and what the machine is doing.
          </p>
          <LeadActions enquireHref="/contact#enquiry" />
          <div className="scan-strip" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <p className="kicker">Brands</p>
        <h2>Choose the brand</h2>
        <ul className="service-grid">
          {brands.map((brand) => (
            <li key={brand.slug}>
              <h3>
                <Link href={brandPath(brand)}>{brand.name}</Link>
              </h3>
              <p>{brand.headline}</p>
            </li>
          ))}
        </ul>
      </section>

      <ReviewPrompt />
      <EnquirySection
        prefix="brands"
        lead="Call, WhatsApp, email, or send the form. Include the brand, the model, and the service you need."
      />
    </>
  );
}
