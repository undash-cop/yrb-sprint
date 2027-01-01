export const services = [
  {
    id: "chip",
    slug: "chip-level-repair",
    title: "Chip-level repair",
    copy: "Board-level repair for a laptop or desktop. Tell the service centre the brand and what the machine is doing.",
    headline: "Chip-level repair in Hoskote",
    description:
      "Chip-level repair for laptops and desktops at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the brand and the fault.",
    intro:
      "Chip-level repair is board-level work on a laptop or desktop. Use this service when the machine does not start, shuts down, or still fails after a basic check. Mention the brand and what the machine is doing.",
    when: [
      "The laptop or desktop does not power on.",
      "The machine starts, then shuts down or restarts.",
      "A previous repair did not fix a board-level fault.",
      "You need a service centre in Hoskote to look at the motherboard."
    ],
    tellUs: [
      "Brand and model, if you know them",
      "Whether the machine powers on",
      "Any recent drop, spill, or power issue",
      "Whether this is a home machine or an organisation machine"
    ],
    related: ["machine", "preventive", "display"]
  },
  {
    id: "preventive",
    slug: "preventive-maintenance",
    title: "Preventive maintenance",
    copy: "Cleaning and checks for a laptop or desktop that is still in regular use. Describe the machine when you call or write.",
    headline: "Preventive maintenance in Hoskote",
    description:
      "Preventive maintenance for laptops and desktops at YRB Service Centre in Hoskote. Ask about cleaning and checks for a machine that is still in regular use.",
    intro:
      "Preventive maintenance is for a laptop or desktop that is still in regular use. The service centre can clean and check the machine. Describe the brand and how the machine is used.",
    when: [
      "The laptop or desktop is dusty, hot, or noisy.",
      "The machine is in daily home or office use.",
      "You want a check before a fault becomes a repair.",
      "An organisation wants regular maintenance for several machines."
    ],
    tellUs: [
      "Brand and whether it is a laptop or desktop",
      "Heat, noise, or dust you have noticed",
      "How often the machine is used",
      "The organisation name, if this is office equipment"
    ],
    related: ["machine", "amc", "chip"]
  },
  {
    id: "keyboard",
    slug: "keyboard-repair",
    title: "Keyboard repair",
    copy: "Laptop keys that stick, fail, or need replacing. Mention which keys and the laptop brand if you know it.",
    headline: "Laptop keyboard repair in Hoskote",
    description:
      "Laptop keyboard repair at YRB Service Centre in Hoskote for keys that stick, fail, or need replacing. Call or WhatsApp with the brand and the keys involved.",
    intro:
      "Keyboard repair is for laptop keys that stick, fail, or need replacing. Mention which keys are affected and the laptop brand if you know it.",
    when: [
      "One or more keys do not register.",
      "Keys stick, repeat, or feel loose.",
      "A spill reached the keyboard.",
      "The laptop needs a keyboard replacement."
    ],
    tellUs: [
      "Laptop brand and model",
      "Which keys fail",
      "Whether liquid reached the keyboard",
      "Whether the laptop still starts"
    ],
    related: ["machine", "display", "chip"]
  },
  {
    id: "display",
    slug: "display-repair",
    title: "Display repair",
    copy: "Laptop screens that are cracked, dim, or no longer showing a clear picture. Say whether the glass is damaged or the picture is missing.",
    headline: "Laptop display repair in Hoskote",
    description:
      "Laptop display repair at YRB Service Centre in Hoskote for cracked, dim, or blank screens. Call or WhatsApp and say whether the glass is damaged or the picture is missing.",
    intro:
      "Display repair is for laptop screens that are cracked, dim, or no longer showing a clear picture. Say whether the glass is damaged or the picture is missing.",
    when: [
      "The screen is cracked or the glass is damaged.",
      "The picture is dim, lined, or flickering.",
      "The laptop powers on, but the screen stays blank.",
      "An external monitor works and the laptop screen does not."
    ],
    tellUs: [
      "Laptop brand and model",
      "Whether the glass is cracked",
      "Whether the picture is missing, dim, or lined",
      "Whether an external screen still works"
    ],
    related: ["machine", "keyboard", "chip"]
  },
  {
    id: "machine",
    slug: "laptop-desktop-service",
    title: "Laptop and desktop service",
    copy: "General service for laptops and desktop computers used at home or at work. Describe the problem and the brand.",
    headline: "Laptop and desktop service in Hoskote",
    description:
      "Laptop and desktop service at YRB Service Centre in Hoskote for home users, organisations, and IT companies. Call, WhatsApp, or send an enquiry with the brand and the problem.",
    intro:
      "Laptop and desktop service covers general repair and service for machines used at home or at work. Describe the problem and the brand when you call or write.",
    when: [
      "A laptop or desktop is slow, unstable, or will not start.",
      "You need a local service centre in Hoskote.",
      "A home user, organisation, or IT company needs a machine checked.",
      "You are not sure whether the fault is the screen, keyboard, or board."
    ],
    tellUs: [
      "Brand and whether it is a laptop or desktop",
      "What the machine is doing",
      "Whether the data on the machine is important to keep",
      "The organisation name, if this is office equipment"
    ],
    related: ["chip", "display", "keyboard"]
  },
  {
    id: "products",
    slug: "it-products",
    title: "IT products",
    copy: "IT products supplied through the service centre. Call or send an enquiry to ask what is available.",
    headline: "IT products in Hoskote",
    description:
      "Ask YRB Service Centre in Hoskote about IT products. Call, WhatsApp, or send an enquiry to check what is available.",
    intro:
      "YRB Service Centre supplies IT products. Call, WhatsApp, or send an enquiry to ask what is available. Include the product type and whether this is for home or office use.",
    when: [
      "You need an IT product through the service centre.",
      "An organisation wants products together with service or AMC support.",
      "You want to ask what is available before you visit.",
      "You need a local contact in Hoskote for IT products."
    ],
    tellUs: [
      "The product you need",
      "Quantity, if this is for an office",
      "The organisation name, if relevant",
      "Whether you also need service or AMC support"
    ],
    related: ["amc", "machine", "preventive"]
  },
  {
    id: "amc",
    slug: "amc-support",
    title: "AMC support",
    copy: "AMC support for organisations and IT companies. Ask about AMC support together with repair, maintenance, laptop and desktop service, and IT products. Include the organisation name when you send an enquiry.",
    headline: "AMC support in Hoskote",
    description:
      "AMC support for organisations and IT companies from YRB Service Centre in Hoskote. Include the organisation name when you call, WhatsApp, or send an enquiry.",
    intro:
      "AMC support is for organisations and IT companies. Ask about AMC support together with repair, maintenance, laptop and desktop service, and IT products. Include the organisation name when you send an enquiry.",
    when: [
      "An organisation wants ongoing laptop and desktop support.",
      "An IT company wants a local service partner in Hoskote.",
      "Office machines need repair, maintenance, or IT products under one contact.",
      "You want to discuss AMC support before sending several machines."
    ],
    tellUs: [
      "Organisation or IT company name",
      "Approximate number of laptops and desktops",
      "The brands in use",
      "Whether you also need repair, maintenance, or IT products"
    ],
    related: ["machine", "preventive", "products"]
  }
] as const;

export type ServiceId = (typeof services)[number]["id"];
export type Service = (typeof services)[number];

export function serviceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function serviceById(id: string) {
  return services.find((service) => service.id === id);
}

export function servicePath(service: Pick<Service, "slug">) {
  return `/services/${service.slug}`;
}

export function serviceMarkdownPath(service: Pick<Service, "slug">) {
  return `/services/${service.slug}.md`;
}

export function servicePhrase(title: string) {
  if (title === "AMC support" || title === "IT products") return title;
  return title.toLowerCase();
}
