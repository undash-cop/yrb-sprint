export const machines = [
  {
    slug: "laptop-repair",
    kind: "laptop" as const,
    title: "Laptop repair",
    headline: "Laptop repair in Hoskote",
    description:
      "Laptop repair and service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the brand and what the laptop is doing.",
    intro:
      "YRB Service Centre repairs and services laptops on Kammavarinagara Road, Hoskote. Home users, organisations, and IT companies can ask about chip-level repair, maintenance, keyboard repair, display repair, and general laptop service.",
    points: [
      "A laptop will not start, charge, or stay on",
      "The screen is blank, dim, cracked, or lined",
      "Keys stick, fail, or need replacing",
      "The laptop runs hot, slow, or noisy",
      "The hinge, lid, battery, or case needs a check",
      "Liquid reached the laptop"
    ]
  },
  {
    slug: "desktop-repair",
    kind: "desktop" as const,
    title: "Desktop repair",
    headline: "Desktop repair in Hoskote",
    description:
      "Desktop repair and service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the brand and what the desktop is doing.",
    intro:
      "YRB Service Centre repairs and services desktop computers on Kammavarinagara Road, Hoskote. Home users, organisations, and IT companies can ask about chip-level repair, preventive maintenance, and general desktop service.",
    points: [
      "A desktop will not start",
      "The desktop starts and the screen stays blank",
      "The machine is slow, hot, dusty, or noisy",
      "A previous repair did not fix the fault",
      "An office desktop needs maintenance or AMC support",
      "You need a local service centre in Hoskote"
    ]
  },
  {
    slug: "computer-repair",
    kind: "computer" as const,
    title: "Computer repair",
    headline: "Computer repair in Hoskote",
    description:
      "Computer repair and service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the brand and what the laptop or desktop is doing.",
    intro:
      "YRB Service Centre repairs and services computers on Kammavarinagara Road, Hoskote. Home users, organisations, and IT companies can ask about laptop repair, desktop repair, chip-level repair, maintenance, keyboard repair, display repair, and general service.",
    points: [
      "A laptop or desktop will not start",
      "The screen stays blank, dim, cracked, or lined",
      "The machine is slow, hot, dusty, or noisy",
      "Keys, the touchpad, charging, or the battery need a check",
      "Wi-Fi, sound, or unexpected shutdowns need a look",
      "An office computer needs maintenance or AMC support"
    ]
  }
] as const;

export type Machine = (typeof machines)[number];

export function machineBySlug(slug: string) {
  return machines.find((machine) => machine.slug === slug);
}

export function machinePath(machine: Pick<Machine, "slug">) {
  return `/${machine.slug}`;
}

export function machineMarkdownPath(machine: Pick<Machine, "slug">) {
  return `/${machine.slug}.md`;
}
