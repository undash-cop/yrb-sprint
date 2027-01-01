import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquirySection } from "@/components/EnquirySection";
import { LeadActions } from "@/components/LeadActions";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { guideBySlug, guideEnquiryPhrase, guideMarkdownPath, guidePath, guides } from "@/lib/guides";
import { serviceById, servicePath } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return { title: "Guide not found" };

  return {
    title: `${guide.headline} | ${site.name}`,
    description: guide.description,
    alternates: {
      canonical: guidePath(guide),
      types: { "text/markdown": guideMarkdownPath(guide) }
    },
    openGraph: {
      title: `${guide.headline} | ${site.name}`,
      description: guide.description,
      url: guidePath(guide)
    }
  };
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();

  const service = serviceById(guide.serviceId);
  const problem = guideEnquiryPhrase(guide.title);
  const whatsappMessage = `Hello ${site.name}, I need help because of this problem: ${problem}.`;
  const enquireHref = service
    ? `/contact?service=${encodeURIComponent(service.title)}`
    : "/contact#enquiry";

  return (
    <>
      <section className="page-hero" data-reveal>
        <div className="wrap">
          <Breadcrumbs
            items={[
              { href: "/guides", label: "Guides" },
              { href: guidePath(guide), label: guide.title }
            ]}
          />
          <p className="kicker">
            <Link href="/guides">Guides</Link>
          </p>
          <h1>{guide.headline}</h1>
          <p>{guide.intro}</p>
          <LeadActions whatsappMessage={whatsappMessage} enquireHref={enquireHref} />
          <div className="scan-strip" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <div className="split">
          <div>
            <p className="kicker">What to notice</p>
            <h2>{guide.title}</h2>
            <ul className="plain-list">
              {guide.notice.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <h3>What to tell the service centre</h3>
            <ul className="plain-list">
              {guide.tellUs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {service ? (
              <p>
                Related service: <Link href={servicePath(service)}>{service.title}</Link>
              </p>
            ) : null}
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

      <section className="band" data-reveal>
        <p className="kicker">Other guides</p>
        <h2>Other laptop and desktop problems</h2>
        <ul className="service-grid">
          {guides
            .filter((item) => item.slug !== guide.slug)
            .map((item) => (
              <li key={item.slug}>
                <h3>
                  <Link href={guidePath(item)}>{item.title}</Link>
                </h3>
                <p>{item.headline}</p>
              </li>
            ))}
        </ul>
      </section>

      <ReviewPrompt />
      <EnquirySection
        prefix={guide.slug}
        defaultService={service?.title || ""}
        whatsappMessage={whatsappMessage}
        lead={`Call, WhatsApp, or send the form about ${problem}. Include the brand and what you have noticed.`}
      />
    </>
  );
}
