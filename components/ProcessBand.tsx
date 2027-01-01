import { site } from "@/lib/site";

export function ProcessBand() {
  return (
    <section className="band" data-reveal id="process">
      <p className="kicker">How it works</p>
      <h2>From first message to collection</h2>
      <p className="section-lead">
        Call, WhatsApp, or send an enquiry. Include the machine and the service you need. Organisations and IT companies
        can add the organisation name.
      </p>
      <ol className="process-grid">
        {site.process.map((step, index) => (
          <li key={step.title}>
            <p className="kicker">Step {index + 1}</p>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
