import { site, whatsappHref } from "@/lib/site";

export function ReviewPrompt() {
  return (
    <section className="band review" data-reveal id="reviews">
      <p className="kicker">Reviews</p>
      <h2>Help other people in Hoskote find the service centre</h2>
      <p className="section-lead">
        If YRB Service Centre recently repaired or serviced your laptop or desktop, a Google review helps the next
        customer choose a local service centre. Open the Google listing, then leave a review with the machine and the
        work that was done.
      </p>
      <div className="hero-actions">
        <a className="btn btn-amber" href={site.reviewLink} target="_blank" rel="noopener noreferrer">
          Open the Google listing
        </a>
        <a
          className="btn btn-whatsapp"
          href={whatsappHref(`Hello ${site.name}, I would like to share feedback after a recent repair.`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp feedback
        </a>
      </div>
    </section>
  );
}
