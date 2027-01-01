import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquirySection } from "@/components/EnquirySection";
import { LeadActions } from "@/components/LeadActions";
import { ProcessBand } from "@/components/ProcessBand";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { brandPath, brands } from "@/lib/brands";
import { guidePath, guidesForService } from "@/lib/guides";
import { serviceById, serviceBySlug, serviceMarkdownPath, servicePath, servicePhrase, services } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return { title: "Service not found" };

  return {
    title: `${service.headline} | ${site.name}`,
    description: service.description,
    alternates: {
      canonical: servicePath(service),
      types: { "text/markdown": serviceMarkdownPath(service) }
    },
    openGraph: {
      title: `${service.headline} | ${site.name}`,
      description: service.description,
      url: servicePath(service)
    }
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();

  const related = service.related
    .map((id) => serviceById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const relatedGuides = guidesForService(service.id);
  const enquireHref = `/contact?service=${encodeURIComponent(service.title)}`;
  const whatsappMessage = `Hello ${site.name}, I need ${servicePhrase(service.title)} for a laptop or desktop in ${site.locality}.`;

  return (
    <>
      <section className="page-hero" data-reveal>
        <div className="wrap">
          <Breadcrumbs
            items={[
              { href: "/services", label: "Services" },
              { href: servicePath(service), label: service.title }
            ]}
          />
          <p className="kicker">
            <Link href="/services">Services</Link>
          </p>
          <h1>{service.headline}</h1>
          <p>{service.intro}</p>
          <LeadActions whatsappMessage={whatsappMessage} enquireHref={enquireHref} />
          <div className="scan-strip" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <div className="split">
          <div>
            <p className="kicker">When to ask</p>
            <h2>{service.title}</h2>
            <ul className="plain-list">
              {service.when.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <h3>What to tell the service centre</h3>
            <ul className="plain-list">
              {service.tellUs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              {site.address}
              <br />
              {site.hours[0]}
              <br />
              {site.hours[1]}
            </p>
            <p>
              <Link href="/hoskote">Address, hours, and map</Link>
              {" · "}
              <Link href="/hours">Opening hours</Link>
              {" · "}
              <Link href="/before-you-visit">Before you visit</Link>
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

      <section className="band brands" data-reveal>
        <p className="kicker">Brands</p>
        <h2>Laptop and desktop brands</h2>
        <p className="section-lead">YRB Service Centre works on these laptop and desktop brands.</p>
        <p className="brand-row">
          {brands.map((brand, index) => (
            <span key={brand.slug}>
              {index > 0 ? " · " : ""}
              <Link href={brandPath(brand)}>{brand.name}</Link>
            </span>
          ))}
        </p>
      </section>

      {relatedGuides.length ? (
        <section className="band" data-reveal>
          <p className="kicker">Guides</p>
          <h2>Problems linked to {servicePhrase(service.title)}</h2>
          <ul className="service-grid">
            {relatedGuides.map((guide) => (
              <li key={guide.slug}>
                <h3>
                  <Link href={guidePath(guide)}>{guide.title}</Link>
                </h3>
                <p>{guide.intro}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="band" data-reveal>
        <p className="kicker">Related services</p>
        <h2>Other work at the service centre</h2>
        <ul className="service-grid">
          {related.map((item) => (
            <li key={item.id}>
              <h3>
                <Link href={servicePath(item)}>{item.title}</Link>
              </h3>
              <p>{item.copy}</p>
            </li>
          ))}
        </ul>
      </section>

      <ReviewPrompt />

      <EnquirySection
        prefix={service.id}
        defaultService={service.title}
        whatsappMessage={whatsappMessage}
        lead={`Call, WhatsApp, or send the form about ${servicePhrase(service.title)}. Include the machine and what you need.`}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title,
            description: service.description,
            url: `${site.url}${servicePath(service)}`,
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
            serviceType: service.title
          })
        }}
      />
    </>
  );
}
