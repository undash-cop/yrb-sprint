import { brandBySlug, brandMarkdownPath, brandPath, brands } from "@/lib/brands";
import { faqs } from "@/lib/faq";
import { guideBySlug, guideMarkdownPath, guidePath, guides } from "@/lib/guides";
import { machineMarkdownPath, machinePath, machines } from "@/lib/machines";
import { serviceBySlug, serviceMarkdownPath, servicePath, services } from "@/lib/services";
import { site } from "@/lib/site";

export const pages = {
  home: {
    path: "/",
    markdownPath: "/index.md",
    title: "YRB Service Centre | Laptop and desktop service in Hoskote",
    description:
      "YRB Service Centre in Hoskote repairs and services laptops and desktops for home users, organisations, and IT companies."
  },
  about: {
    path: "/about",
    markdownPath: "/about.md",
    title: "About YRB Service Centre in Hoskote",
    description:
      "YRB Service Centre is a laptop and desktop service centre in Hoskote for home users, organisations, and IT companies."
  },
  services: {
    path: "/services",
    markdownPath: "/services.md",
    title: "Services at YRB Service Centre in Hoskote",
    description:
      "Chip-level repair, preventive maintenance, keyboard repair, display repair, laptop and desktop service, IT products, and AMC support at YRB Service Centre in Hoskote."
  },
  contact: {
    path: "/contact",
    markdownPath: "/contact.md",
    title: "Contact YRB Service Centre in Hoskote",
    description:
      "Contact YRB Service Centre in Hoskote. Call +91 9739586645, WhatsApp, email yrbservices@undash-cop.com, or send an enquiry."
  },
  brands: {
    path: "/brands",
    markdownPath: "/brands.md",
    title: "Laptop and desktop brands at YRB Service Centre in Hoskote",
    description:
      "YRB Service Centre in Hoskote works on Dell, Compaq, Lenovo, Samsung, HP, IBM, Asus, Wipro, Toshiba, and Acer laptops and desktops."
  },
  guides: {
    path: "/guides",
    markdownPath: "/guides.md",
    title: "Laptop and desktop problem guides for Hoskote",
    description:
      "Guides for a laptop or desktop that will not start, a blank or cracked screen, keys that fail, overheating, charging, slow running, battery drain, a broken hinge, a liquid spill, Wi-Fi, sound, shutdowns, a touchpad, USB, fan noise, and related faults."
  },
  faq: {
    path: "/faq",
    markdownPath: "/faq.md",
    title: "FAQ for YRB Service Centre in Hoskote",
    description:
      "Answers about YRB Service Centre in Hoskote: address, hours, contact, brands, services, organisations, enquiries, and the seasonal discount."
  },
  organisations: {
    path: "/organisations",
    markdownPath: "/organisations.md",
    title: "Organisation and IT company support in Hoskote",
    description:
      "Organisations and IT companies can ask YRB Service Centre in Hoskote about repair, laptop and desktop service, IT products, and AMC support."
  },
  hoskote: {
    path: "/hoskote",
    markdownPath: "/hoskote.md",
    title: "Laptop and desktop service in Hoskote",
    description:
      "Visit YRB Service Centre on Kammavarinagara Road, Hoskote, for laptop and desktop repair and service. Call, WhatsApp, email, or send an enquiry."
  },
  "laptop-repair": {
    path: "/laptop-repair",
    markdownPath: "/laptop-repair.md",
    title: "Laptop repair in Hoskote",
    description:
      "Laptop repair and service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the brand and what the laptop is doing."
  },
  "desktop-repair": {
    path: "/desktop-repair",
    markdownPath: "/desktop-repair.md",
    title: "Desktop repair in Hoskote",
    description:
      "Desktop repair and service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the brand and what the desktop is doing."
  },
  "computer-repair": {
    path: "/computer-repair",
    markdownPath: "/computer-repair.md",
    title: "Computer repair in Hoskote",
    description:
      "Computer repair and service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the brand and what the laptop or desktop is doing."
  },
  "seasonal-offer": {
    path: "/seasonal-offer",
    markdownPath: "/seasonal-offer.md",
    title: "20% seasonal discount at YRB Service Centre in Hoskote",
    description:
      "Ask about the 20% seasonal discount at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the machine and the service you need."
  },
  hours: {
    path: "/hours",
    markdownPath: "/hours.md",
    title: "Opening hours at YRB Service Centre in Hoskote",
    description:
      "YRB Service Centre in Hoskote is open Monday to Saturday, 10:00 AM–8:30 PM, and Sunday, 10:00 AM–5:00 PM. Call, WhatsApp, email, or visit during these hours."
  },
  "before-you-visit": {
    path: "/before-you-visit",
    markdownPath: "/before-you-visit.md",
    title: "Before you visit YRB Service Centre in Hoskote",
    description:
      "Note the brand, whether it is a laptop or a desktop, and what the machine is doing before you visit YRB Service Centre in Hoskote, or call, WhatsApp, or send an enquiry."
  }
} as const;

export type PageKey = keyof typeof pages;

function contactBlock() {
  return [
    `- Name: ${site.name}`,
    `- Address: ${site.address}`,
    `- Phone: ${site.phoneDisplay}`,
    `- WhatsApp: ${site.phoneDisplay}`,
    `- Email: ${site.email}`,
    `- Hours: ${site.hours.join("; ")}`,
    `- Website: ${site.url}`,
    `- Google listing: ${site.reviewLink}`
  ].join("\n");
}

function servicesBlock() {
  return services
    .map(
      (service) =>
        `- [${service.title}](${site.url}${servicePath(service)}): ${service.copy} Markdown: ${site.url}${serviceMarkdownPath(service)}`
    )
    .join("\n");
}

function brandsBlock() {
  return brands
    .map((brand) => `- [${brand.name}](${site.url}${brandPath(brand)}): ${brand.headline}. Markdown: ${site.url}${brandMarkdownPath(brand)}`)
    .join("\n");
}

function guidesBlock() {
  return guides
    .map((guide) => `- [${guide.title}](${site.url}${guidePath(guide)}): ${guide.description} Markdown: ${site.url}${guideMarkdownPath(guide)}`)
    .join("\n");
}

export function brandMarkdown(slug: string) {
  const brand = brandBySlug(slug);
  if (!brand) return "";

  return `# ${brand.headline}

> ${brand.description}

Canonical page: ${site.url}${brandPath(brand)}
Markdown page: ${site.url}${brandMarkdownPath(brand)}

## Summary

YRB Service Centre in Hoskote works on ${brand.name} laptops and desktops. Call, WhatsApp, or send an enquiry with the model and what the machine is doing.

## Services

${servicesBlock()}

## Contact

${contactBlock()}
`;
}

export function guideMarkdown(slug: string) {
  const guide = guideBySlug(slug);
  if (!guide) return "";

  return `# ${guide.headline}

> ${guide.description}

Canonical page: ${site.url}${guidePath(guide)}
Markdown page: ${site.url}${guideMarkdownPath(guide)}

## Summary

${guide.intro}

## What to notice

${guide.notice.map((item) => `- ${item}`).join("\n")}

## What to tell the service centre

${guide.tellUs.map((item) => `- ${item}`).join("\n")}

## Contact

${contactBlock()}
`;
}

export function serviceMarkdown(slug: string) {
  const service = serviceBySlug(slug);
  if (!service) return "";

  return `# ${service.headline}

> ${service.description}

Canonical page: ${site.url}${servicePath(service)}
Markdown page: ${site.url}${serviceMarkdownPath(service)}

## Summary

${service.intro}

## When to ask

${service.when.map((item) => `- ${item}`).join("\n")}

## What to tell the service centre

${service.tellUs.map((item) => `- ${item}`).join("\n")}

## Brands

${site.brands.join(", ")}

## Contact

${contactBlock()}
`;
}

export function pageMarkdown(page: PageKey) {
  const meta = pages[page];
  const common = `## Contact\n\n${contactBlock()}\n`;

  if (page === "home") {
    return `# ${site.name}

> ${meta.description}

Canonical page: ${site.url}/
Markdown page: ${site.url}/index.md

## Summary

YRB Service Centre is a laptop and desktop service centre on Kammavarinagara Road, Hoskote, Bangalore. Home users, organisations, and IT companies can call, WhatsApp, email, or send an enquiry.

Open Monday to Saturday, 10:00 AM–8:30 PM, and Sunday, 10:00 AM–5:00 PM.

Ask about the 20% seasonal discount when you call or send an enquiry. Seasonal offer page: ${site.url}/seasonal-offer

## How it works

${site.process.map((step, index) => `${index + 1}. ${step.title}: ${step.copy}`).join("\n")}

## Services

${servicesBlock()}

## Brands

${brandsBlock()}

## Guides

${guidesBlock()}

## FAQ

- [FAQ](${site.url}/faq): Address, hours, contact, brands, services, organisations, and the seasonal discount. Markdown: ${site.url}/faq.md

## Organisations

- [Organisations](${site.url}/organisations): Repair, laptop and desktop service, IT products, and AMC support for organisations and IT companies. Markdown: ${site.url}/organisations.md

## Hoskote

- [Hoskote](${site.url}/hoskote): Address, hours, map, and how to ask about laptop and desktop service. Markdown: ${site.url}/hoskote.md
- [Hours](${site.url}/hours): Monday to Saturday and Sunday opening hours. Markdown: ${site.url}/hours.md
- [Before you visit](${site.url}/before-you-visit): What to note before you visit or write. Markdown: ${site.url}/before-you-visit.md

## Laptop and desktop repair

- [Laptop repair](${site.url}/laptop-repair): Laptop repair and service in Hoskote. Markdown: ${site.url}/laptop-repair.md
- [Desktop repair](${site.url}/desktop-repair): Desktop repair and service in Hoskote. Markdown: ${site.url}/desktop-repair.md
- [Computer repair](${site.url}/computer-repair): Computer repair and service in Hoskote. Markdown: ${site.url}/computer-repair.md

## Seasonal offer

- [Seasonal offer](${site.url}/seasonal-offer): Ask about the 20% seasonal discount. Markdown: ${site.url}/seasonal-offer.md

## Reviews

If YRB Service Centre recently repaired or serviced a laptop or desktop, a Google review helps other people in Hoskote find the service centre.

${common}`;
  }

  if (page === "about") {
    return `# About ${site.name}

> ${meta.description}

Canonical page: ${site.url}/about
Markdown page: ${site.url}/about.md

## The service centre

YRB Service Centre works on laptops and desktops. The work includes chip-level repair, preventive maintenance, keyboard repair, display repair, and general laptop and desktop service.

The service centre also supplies IT products and provides AMC support for organisations and IT companies.

## Customers

- Home users: personal laptop or desktop repair, maintenance, or general service.
- Organisations: repair, laptop and desktop service, IT products, and AMC support. Include the organisation name in an enquiry.
- IT companies: repair, laptop and desktop service, IT products, and AMC support. Include the company name and the machines involved.

Organisation page: ${site.url}/organisations
Markdown: ${site.url}/organisations.md

## Brands

${brandsBlock()}

${common}`;
  }

  if (page === "services") {
    return `# Services at ${site.name}

> ${meta.description}

Canonical page: ${site.url}/services
Markdown page: ${site.url}/services.md

## Services

${servicesBlock()}

## Brands

${brandsBlock()}

Ask about the 20% seasonal discount when you call or send an enquiry. Seasonal offer page: ${site.url}/seasonal-offer

${common}`;
  }

  if (page === "brands") {
    return `# Laptop and desktop brands at ${site.name}

> ${meta.description}

Canonical page: ${site.url}/brands
Markdown page: ${site.url}/brands.md

## Brands

${brandsBlock()}

${common}`;
  }

  if (page === "guides") {
    return `# Laptop and desktop problem guides

> ${meta.description}

Canonical page: ${site.url}/guides
Markdown page: ${site.url}/guides.md

## Guides

${guidesBlock()}

${common}`;
  }

  if (page === "faq") {
    return `# FAQ for ${site.name}

> ${meta.description}

Canonical page: ${site.url}/faq
Markdown page: ${site.url}/faq.md

## Questions

${faqs.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n")}

${common}`;
  }

  if (page === "organisations") {
    return `# Organisation and IT company support

> ${meta.description}

Canonical page: ${site.url}/organisations
Markdown page: ${site.url}/organisations.md

## Summary

Organisations and IT companies can ask YRB Service Centre about repair, laptop and desktop service, IT products, and AMC support. Include the organisation name when you call, WhatsApp, or send an enquiry.

## What to include

- Organisation or IT company name
- Approximate number of laptops and desktops
- The brands in use
- Whether you need repair, maintenance, IT products, or AMC support

${common}`;
  }

  if (page === "laptop-repair" || page === "desktop-repair" || page === "computer-repair") {
    const machine = machines.find((item) => item.slug === page);
    if (!machine) return "";

    return `# ${machine.headline}

> ${meta.description}

Canonical page: ${site.url}${machinePath(machine)}
Markdown page: ${site.url}${machineMarkdownPath(machine)}

## Summary

${machine.intro}

## When to ask

${machine.points.map((item) => `- ${item}`).join("\n")}

## What to include

- Brand and model, if you know them
- What the ${machine.kind === "computer" ? "laptop or desktop" : machine.kind} is doing
- The service you need
- Organisation name, if this is for an organisation or IT company

## Services

${servicesBlock()}

## Brands

${brandsBlock()}

## Guides

${guidesBlock()}

${common}`;
  }

  if (page === "seasonal-offer") {
    return `# 20% seasonal discount at ${site.name}

> ${meta.description}

Canonical page: ${site.url}/seasonal-offer
Markdown page: ${site.url}/seasonal-offer.md

## How to ask

Ask about the 20% seasonal discount when you call, WhatsApp, or send an enquiry. Include the machine and the service you need. Organisations and IT companies can add the organisation name.

## Services

${servicesBlock()}

${common}`;
  }

  if (page === "hours") {
    return `# Opening hours at ${site.name}

> ${meta.description}

Canonical page: ${site.url}/hours
Markdown page: ${site.url}/hours.md

## Hours

- ${site.hours[0]}
- ${site.hours[1]}

Visit during these hours, or call, WhatsApp, email, or send an enquiry.

## Address

${site.address}

## Map

${site.mapLink}

${common}`;
  }

  if (page === "before-you-visit") {
    return `# Before you visit ${site.name}

> ${meta.description}

Canonical page: ${site.url}/before-you-visit
Markdown page: ${site.url}/before-you-visit.md

## What to include

- Brand and model, if you know them
- Whether it is a laptop or a desktop
- What the machine is doing
- The service you need
- Organisation name, if this is for an organisation or IT company
- Whether files on the machine are important to keep

## Hours

- ${site.hours[0]}
- ${site.hours[1]}

## Address

${site.address}

## Guides

${guidesBlock()}

${common}`;
  }

  if (page === "hoskote") {
    return `# Laptop and desktop service in Hoskote

> ${meta.description}

Canonical page: ${site.url}/hoskote
Markdown page: ${site.url}/hoskote.md

## Visit

YRB Service Centre is on ${site.address}. Home users, organisations, and IT companies can call, WhatsApp, email, or send an enquiry, or visit during opening hours.

## What to include

- Brand and model, if you know them
- What the machine is doing
- The service you need
- Organisation name, if this is for an organisation or IT company

## Services

${servicesBlock()}

## Brands

${brandsBlock()}

## Guides

${guidesBlock()}

## Map

${site.mapLink}

${common}`;
  }

  return `# Contact ${site.name}

> ${meta.description}

Canonical page: ${site.url}/contact
Markdown page: ${site.url}/contact.md

Call, WhatsApp, email, or send an enquiry for a home repair, an organisation request, or work arranged with an IT company.

${common}
## Map

${site.mapLink}
`;
}

export function llmsTxt() {
  const serviceLinks = services
    .map(
      (service) =>
        `- [${service.title}](${site.url}${serviceMarkdownPath(service)}): ${service.headline}`
    )
    .join("\n");
  const brandLinks = brands
    .map((brand) => `- [${brand.name}](${site.url}${brandMarkdownPath(brand)}): ${brand.headline}`)
    .join("\n");
  const guideLinks = guides
    .map((guide) => `- [${guide.title}](${site.url}${guideMarkdownPath(guide)}): ${guide.headline}`)
    .join("\n");

  return `# ${site.name}

> ${site.name} is a laptop and desktop service centre in Hoskote, Bangalore. It repairs and services laptops and desktops for home users, organisations, and IT companies.

Base URL: ${site.url}/

Use the markdown pages below. They contain the same public facts as the HTML pages, without navigation or visual effects.

Contact:
- Phone: ${site.phoneDisplay}
- WhatsApp: ${site.phoneDisplay}
- Email: ${site.email}
- Address: ${site.address}
- Hours: ${site.hours.join("; ")}
- Developed by: ${site.developedBy} (${site.developedByUrl})

## Pages

- [Home](${site.url}/index.md): Overview of the service centre, services, brands, hours, and contact details
- [About](${site.url}/about.md): Who the service centre is for and what work it does
- [Services](${site.url}/services.md): Chip-level repair, maintenance, keyboard, display, IT products, and AMC support
- [Contact](${site.url}/contact.md): Phone, WhatsApp, email, address, hours, and map
- [Brands](${site.url}/brands.md): Dell, Compaq, Lenovo, Samsung, HP, IBM, Asus, Wipro, Toshiba, and Acer
- [Guides](${site.url}/guides.md): Common laptop and desktop problems before you call or write
- [FAQ](${site.url}/faq.md): Address, hours, contact, brands, services, organisations, and the seasonal discount
- [Organisations](${site.url}/organisations.md): Repair, service, IT products, and AMC support for organisations and IT companies
- [Hoskote](${site.url}/hoskote.md): Address, hours, map, and how to ask about laptop and desktop service in Hoskote
- [Hours](${site.url}/hours.md): Monday to Saturday and Sunday opening hours
- [Before you visit](${site.url}/before-you-visit.md): What to note before you visit or write
- [Laptop repair](${site.url}/laptop-repair.md): Laptop repair and service in Hoskote
- [Desktop repair](${site.url}/desktop-repair.md): Desktop repair and service in Hoskote
- [Computer repair](${site.url}/computer-repair.md): Computer repair and service in Hoskote
- [Seasonal offer](${site.url}/seasonal-offer.md): Ask about the 20% seasonal discount

## Service pages

${serviceLinks}

## Brand pages

${brandLinks}

## Problem guides

${guideLinks}

## Machine-readable data

- [Site facts JSON](${site.url}/site.json): Structured business details, services, and brands
- [Full markdown](${site.url}/llms-full.txt): All public pages in one markdown file
- [Sitemap](${site.url}/sitemap.xml): HTML page list
`;
}

export function llmsFullTxt() {
  return [
    pageMarkdown("home"),
    pageMarkdown("about"),
    pageMarkdown("services"),
    ...services.map((service) => serviceMarkdown(service.slug)),
    pageMarkdown("brands"),
    ...brands.map((brand) => brandMarkdown(brand.slug)),
    pageMarkdown("guides"),
    ...guides.map((guide) => guideMarkdown(guide.slug)),
    pageMarkdown("faq"),
    pageMarkdown("organisations"),
    pageMarkdown("hoskote"),
    pageMarkdown("laptop-repair"),
    pageMarkdown("desktop-repair"),
    pageMarkdown("computer-repair"),
    pageMarkdown("seasonal-offer"),
    pageMarkdown("hours"),
    pageMarkdown("before-you-visit"),
    pageMarkdown("contact")
  ].join("\n---\n\n");
}

export function siteJson() {
  return {
    name: site.name,
    url: site.url,
    description: pages.home.description,
    telephone: site.phoneDisplay,
    whatsapp: site.phoneDisplay,
    email: site.email,
    address: {
      streetAddress: site.streetAddress,
      addressLocality: site.locality,
      addressRegion: site.region,
      postalCode: site.postalCode,
      addressCountry: site.country,
      formatted: site.address
    },
    hours: site.hours,
    openingHours: site.openingHours,
    reviewLink: site.reviewLink,
    developedBy: {
      name: site.developedBy,
      url: site.developedByUrl
    },
    faqs: faqs.map((item) => ({
      question: item.question,
      answer: item.answer
    })),
    faqPage: `${site.url}/faq`,
    organisationsPage: `${site.url}/organisations`,
    hoskotePage: `${site.url}/hoskote`,
    laptopRepairPage: `${site.url}/laptop-repair`,
    desktopRepairPage: `${site.url}/desktop-repair`,
    computerRepairPage: `${site.url}/computer-repair`,
    seasonalOfferPage: `${site.url}/seasonal-offer`,
    hoursPage: `${site.url}/hours`,
    beforeYouVisitPage: `${site.url}/before-you-visit`,
    mapLink: site.mapLink,
    brands: brands.map((brand) => ({
      name: brand.name,
      slug: brand.slug,
      html: `${site.url}${brandPath(brand)}`,
      markdown: `${site.url}${brandMarkdownPath(brand)}`
    })),
    guides: guides.map((guide) => ({
      slug: guide.slug,
      title: guide.title,
      html: `${site.url}${guidePath(guide)}`,
      markdown: `${site.url}${guideMarkdownPath(guide)}`
    })),
    process: site.process,
    services: services.map((service) => ({
      id: service.id,
      slug: service.slug,
      name: service.title,
      description: service.description,
      html: `${site.url}${servicePath(service)}`,
      markdown: `${site.url}${serviceMarkdownPath(service)}`
    })),
    pages: [
      ...Object.values(pages).map((page) => ({
        title: page.title,
        html: `${site.url}${page.path === "/" ? "/" : page.path}`,
        markdown: `${site.url}${page.markdownPath}`
      })),
      ...services.map((service) => ({
        title: `${service.headline} | ${site.name}`,
        html: `${site.url}${servicePath(service)}`,
        markdown: `${site.url}${serviceMarkdownPath(service)}`
      })),
      ...brands.map((brand) => ({
        title: `${brand.headline} | ${site.name}`,
        html: `${site.url}${brandPath(brand)}`,
        markdown: `${site.url}${brandMarkdownPath(brand)}`
      })),
      ...guides.map((guide) => ({
        title: `${guide.headline} | ${site.name}`,
        html: `${site.url}${guidePath(guide)}`,
        markdown: `${site.url}${guideMarkdownPath(guide)}`
      }))
    ],
    llmsTxt: `${site.url}/llms.txt`
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    url: site.url,
    telephone: site.phoneDisplay,
    email: site.email,
    image: `${site.url}/images/logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.streetAddress,
      addressLocality: site.locality,
      addressRegion: site.region,
      postalCode: site.postalCode,
      addressCountry: site.country
    },
    openingHours: site.openingHours,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "20:30"
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "10:00",
        closes: "17:00"
      }
    ],
    hasMap: site.mapLink,
    sameAs: [site.reviewLink],
    creator: {
      "@type": "Organization",
      name: site.developedBy,
      url: site.developedByUrl
    },
    areaServed: "Hoskote, Bangalore, Karnataka, India",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phoneDisplay,
      contactType: "customer service",
      areaServed: "IN"
    },
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        url: `${site.url}${servicePath(service)}`
      }
    }))
  };
}
