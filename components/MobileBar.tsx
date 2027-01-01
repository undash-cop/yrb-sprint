import { site, whatsappHref } from "@/lib/site";

export function MobileBar({ enquireHref = "#enquiry" }: { enquireHref?: string }) {
  return (
    <div className="mobile-bar">
      <a className="btn btn-amber" href={site.phoneHref}>
        Call
      </a>
      <a className="btn btn-whatsapp" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
      <a className="btn btn-ghost" href={enquireHref}>
        Enquire
      </a>
    </div>
  );
}
