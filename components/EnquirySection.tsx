import { EnquiryForm } from "@/components/EnquiryForm";
import { site, whatsappHref } from "@/lib/site";

export function EnquirySection({
  prefix,
  lead,
  extraLink,
  defaultService = "",
  whatsappMessage
}: {
  prefix: string;
  lead: string;
  extraLink?: { href: string; label: string };
  defaultService?: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="band enquiry" data-reveal id="enquiry">
      <p className="kicker">Enquiry</p>
      <h2>Send an enquiry</h2>
      <p className="section-lead">{lead}</p>
      <div className="contact-actions">
        <a className="btn btn-amber" href={site.phoneHref}>
          Call {site.phoneDisplay}
        </a>
        <a className="btn btn-whatsapp" href={whatsappHref(whatsappMessage)} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        <a className="btn btn-ghost" href={`mailto:${site.email}`}>
          Email {site.email}
        </a>
        {extraLink ? (
          <a className="btn btn-ghost" href={extraLink.href}>
            {extraLink.label}
          </a>
        ) : null}
      </div>
      <EnquiryForm prefix={prefix} defaultService={defaultService} />
    </section>
  );
}
