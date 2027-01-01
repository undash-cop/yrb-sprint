import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquirySection } from "@/components/EnquirySection";
import { LeadActions } from "@/components/LeadActions";
import { ProcessBand } from "@/components/ProcessBand";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { brandBySlug, brandMarkdownPath, brandPath, brands } from "@/lib/brands";
import { guidePath, guides } from "@/lib/guides";
import { servicePath, services } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = brandBySlug(slug);
  if (!brand) return { title: "Brand not found" };

  return {
    title: `${brand.headline} | ${site.name}`,
    description: brand.description,
    alternates: {
      canonical: brandPath(brand),
      types: { "text/markdown": brandMarkdownPath(brand) }
    },
    openGraph: {
      title: `${brand.headline} | ${site.name}`,
      description: brand.description,
      url: brandPath(brand)
    }
  };
}

export default async function BrandDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = brandBySlug(slug);
  if (!brand) notFound();

  const whatsappMessage = `Hello ${site.name}, I need service for a ${brand.name} laptop or desktop in ${site.locality}.`;

  return (
    <>
      <section className="page-hero" data-reveal>
        <div className="wrap">
          <Breadcrumbs
            items={[
              { href: "/brands", label: "Brands" },
              { href: brandPath(brand), label: brand.name }
            ]}
          />
          <p className="kicker">
            <Link href="/brands">Brands</Link>
          </p>
          <h1>{brand.headline}</h1>
          <p>
            YRB Service Centre in Hoskote works on {brand.name} laptops and desktops. Call, WhatsApp, or send an enquiry
            with the model and what the machine is doing. The work can include chip-level repair, maintenance, keyboard
            repair, display repair, or general service.
          </p>
          <LeadActions whatsappMessage={whatsappMessage} enquireHref="/contact#enquiry" />
          <div className="scan-strip" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <div className="split">
          <div>
            <p className="kicker">What to mention</p>
            <h2>{brand.name} repair and service</h2>
            <ul className="plain-list">
              <li>The {brand.name} model, if you know it</li>
              <li>Whether it is a laptop or a desktop</li>
              <li>What the machine is doing</li>
              <li>Whether this is a home machine or an organisation machine</li>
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
          </div>
        </div>
      </section>

      <ProcessBand />

      <section className="band" data-reveal>
        <p className="kicker">Services</p>
        <h2>Work available for {brand.name} machines</h2>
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
        <p className="kicker">Common problems</p>
        <h2>Start with the fault</h2>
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
        prefix={brand.slug}
        whatsappMessage={whatsappMessage}
        lead={`Call, WhatsApp, or send the form about ${["HP", "IBM", "Asus", "Acer"].includes(brand.name) ? "an" : "a"} ${brand.name} laptop or desktop. Include the model and what you need.`}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: `${brand.name} laptop and desktop service`,
            description: brand.description,
            url: `${site.url}${brandPath(brand)}`,
            provider: {
              "@type": "LocalBusiness",
              name: site.name,
              telephone: site.phoneDisplay,
              email: site.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: site.streetAddress,
                addressLocality: site.locality,
                addressRegion: site.region,
                postalCode: site.postalCode,
                addressCountry: site.country
              }
            },
            areaServed: "Hoskote, Bangalore, Karnataka, India",
            serviceType: `${brand.name} repair and service`
          })
        }}
      />
    </>
  );
}
