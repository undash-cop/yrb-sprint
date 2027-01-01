import { site, whatsappHref } from "@/lib/site";

export function LeadActions({
  whatsappMessage,
  enquireHref = "/contact#enquiry",
  extra
}: {
  whatsappMessage?: string;
  enquireHref?: string;
  extra?: { href: string; label: string };
}) {
  return (
    <div className="hero-actions">
      <a className="btn btn-amber" href={site.phoneHref}>
        Call {site.phoneDisplay}
      </a>
      <a className="btn btn-whatsapp" href={whatsappHref(whatsappMessage)} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
      <a className="btn btn-ghost" href={enquireHref}>
        Send an enquiry
      </a>
      {extra ? (
        <a className="btn btn-ghost" href={extra.href}>
          {extra.label}
        </a>
      ) : null}
    </div>
  );
}
