import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquirySection } from "@/components/EnquirySection";
import { LeadActions } from "@/components/LeadActions";
import { ProcessBand } from "@/components/ProcessBand";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { brandPath, brands } from "@/lib/brands";
import { guidePath, guides } from "@/lib/guides";
import { machinePath, type Machine } from "@/lib/machines";
import { servicePath, services } from "@/lib/services";
import { site } from "@/lib/site";

function relatedGuidesFor(machine: Machine) {
  if (machine.kind === "laptop") {
    return guides.filter((guide) => !guide.slug.startsWith("desktop-"));
  }
  if (machine.kind === "desktop") {
    return [
      ...guides.filter((guide) => guide.slug.startsWith("desktop-")),
      ...guides.filter((guide) => guide.slug === "laptop-overheating" || guide.slug === "laptop-running-slow")
    ];
  }
  return [...guides];
}

export function MachineLanding({ machine }: { machine: Machine }) {
  const noun = machine.kind === "computer" ? "laptop or desktop" : machine.kind;
  const whatsappMessage = `Hello ${site.name}, I need ${machine.kind} repair or service in ${site.locality}.`;
  const relatedGuides = relatedGuidesFor(machine);

  return (
    <>
      <section className="page-hero" data-reveal>
        <div className="wrap">
          <Breadcrumbs items={[{ href: machinePath(machine), label: machine.title }]} />
          <p className="kicker">{machine.title}</p>
          <h1>{machine.headline}</h1>
          <p>{machine.intro}</p>
          <LeadActions
            whatsappMessage={whatsappMessage}
            enquireHref="/contact?service=Laptop%20and%20desktop%20service"
          />
          <div className="scan-strip" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <div className="split">
          <div>
            <p className="kicker">When to ask</p>
            <h2>{machine.title} at the service centre</h2>
            <ul className="plain-list">
              {machine.points.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {machine.kind === "computer" ? (
              <p>
                <Link href="/laptop-repair">Laptop repair</Link>
                {" · "}
                <Link href="/desktop-repair">Desktop repair</Link>
              </p>
            ) : (
              <p>
                <Link href="/computer-repair">Computer repair</Link>
              </p>
            )}
          </div>
          <div className="panel">
            <h3>What to include</h3>
            <ul className="plain-list">
              <li>Brand and model, if you know them</li>
              <li>What the {noun} is doing</li>
              <li>The service you need</li>
              <li>Organisation name, if this is for an organisation or IT company</li>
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
          </div>
        </div>
      </section>

      <ProcessBand />

      <section className="band" data-reveal>
        <p className="kicker">Services</p>
        <h2>Work you can ask about</h2>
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
        <p className="kicker">Brands</p>
        <h2>Laptop and desktop brands</h2>
        <p className="brand-row">
          {brands.map((brand, index) => (
            <span key={brand.slug}>
              {index > 0 ? " · " : ""}
              <Link href={brandPath(brand)}>{brand.name}</Link>
            </span>
          ))}
        </p>
      </section>

      <section className="band" data-reveal>
        <p className="kicker">Guides</p>
        <h2>Problems to note before you call</h2>
        <ul className="service-grid">
          {relatedGuides.map((guide) => (
            <li key={guide.slug}>
              <h3>
                <Link href={guidePath(guide)}>{guide.title}</Link>
              </h3>
              <p>{guide.headline}</p>
            </li>
          ))}
        </ul>
        <p>
          <Link href="/guides">See all problem guides</Link>
        </p>
      </section>

      <ReviewPrompt />
      <EnquirySection
        prefix={machine.slug}
        defaultService="Laptop and desktop service"
        whatsappMessage={whatsappMessage}
        lead={`Call, WhatsApp, or send the form about ${machine.title.toLowerCase()} or service. Include the brand and what the machine is doing.`}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: machine.title,
            description: machine.description,
            url: `${site.url}${machinePath(machine)}`,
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
            serviceType: machine.title
          })
        }}
      />
    </>
  );
}
