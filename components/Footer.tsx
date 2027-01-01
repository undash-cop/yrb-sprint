import Link from "next/link";
import { servicePath, services } from "@/lib/services";
import { site, whatsappHref } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="foot">
      <div className="foot-grid">
        <div>
          <h2>{site.name}</h2>
          <p>{site.address}</p>
        </div>
        <div>
          <h2>Visit</h2>
          <ul>
            {site.hours.map((line) => (
              <li key={line}>{line}</li>
            ))}
            <li>
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
            </li>
            <li>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.reviewLink} target="_blank" rel="noopener noreferrer">
                Google listing
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2>Pages</h2>
          <ul>
            {site.nav.map((item) => (
              <li key={item.id}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/brands">Brands</Link>
            </li>
            <li>
              <Link href="/faq">FAQ</Link>
            </li>
            <li>
              <Link href="/organisations">Organisations</Link>
            </li>
            <li>
              <Link href="/hoskote">Hoskote</Link>
            </li>
            <li>
              <Link href="/hours">Hours</Link>
            </li>
            <li>
              <Link href="/before-you-visit">Before you visit</Link>
            </li>
            <li>
              <Link href="/computer-repair">Computer repair</Link>
            </li>
            <li>
              <Link href="/laptop-repair">Laptop repair</Link>
            </li>
            <li>
              <Link href="/desktop-repair">Desktop repair</Link>
            </li>
            <li>
              <Link href="/seasonal-offer">Seasonal offer</Link>
            </li>
            {services.map((service) => (
              <li key={service.id}>
                <Link href={servicePath(service)}>{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="foot-copy">
        Copyright © <span data-year>{year}</span> {site.name}. All rights reserved.
        <br />
        Published by {site.name}, {site.locality}, Bangalore.
        <br />
        Developed by{" "}
        <a href={site.developedByUrl} target="_blank" rel="noopener noreferrer">
          {site.developedBy}
        </a>
        .
      </p>
    </footer>
  );
}
