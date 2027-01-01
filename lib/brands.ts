export const brands = [
  {
    name: "Dell",
    slug: "dell",
    headline: "Dell laptop and desktop service in Hoskote",
    description:
      "Dell laptop and desktop service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the model and what the machine is doing."
  },
  {
    name: "Compaq",
    slug: "compaq",
    headline: "Compaq laptop and desktop service in Hoskote",
    description:
      "Compaq laptop and desktop service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the model and what the machine is doing."
  },
  {
    name: "Lenovo",
    slug: "lenovo",
    headline: "Lenovo laptop and desktop service in Hoskote",
    description:
      "Lenovo laptop and desktop service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the model and what the machine is doing."
  },
  {
    name: "Samsung",
    slug: "samsung",
    headline: "Samsung laptop and desktop service in Hoskote",
    description:
      "Samsung laptop and desktop service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the model and what the machine is doing."
  },
  {
    name: "HP",
    slug: "hp",
    headline: "HP laptop and desktop service in Hoskote",
    description:
      "HP laptop and desktop service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the model and what the machine is doing."
  },
  {
    name: "IBM",
    slug: "ibm",
    headline: "IBM laptop and desktop service in Hoskote",
    description:
      "IBM laptop and desktop service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the model and what the machine is doing."
  },
  {
    name: "Asus",
    slug: "asus",
    headline: "Asus laptop and desktop service in Hoskote",
    description:
      "Asus laptop and desktop service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the model and what the machine is doing."
  },
  {
    name: "Wipro",
    slug: "wipro",
    headline: "Wipro laptop and desktop service in Hoskote",
    description:
      "Wipro laptop and desktop service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the model and what the machine is doing."
  },
  {
    name: "Toshiba",
    slug: "toshiba",
    headline: "Toshiba laptop and desktop service in Hoskote",
    description:
      "Toshiba laptop and desktop service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the model and what the machine is doing."
  },
  {
    name: "Acer",
    slug: "acer",
    headline: "Acer laptop and desktop service in Hoskote",
    description:
      "Acer laptop and desktop service at YRB Service Centre in Hoskote. Call, WhatsApp, or send an enquiry with the model and what the machine is doing."
  }
] as const;

export type Brand = (typeof brands)[number];

export function brandBySlug(slug: string) {
  return brands.find((brand) => brand.slug === slug);
}

export function brandPath(brand: Pick<Brand, "slug">) {
  return `/brands/${brand.slug}`;
}

export function brandMarkdownPath(brand: Pick<Brand, "slug">) {
  return `/brands/${brand.slug}.md`;
}
