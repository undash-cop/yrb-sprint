export const site = {
  name: "YRB Service Centre",
  shortName: "YRB Services",
  url: "https://yrb-services.undash-cop.com",
  developedBy: "Undash Studio",
  developedByUrl: "https://studio.undash-cop.com/",
  locale: "en-IN",
  themeColor: "#05070a",
  phoneDisplay: "+91 9739586645",
  phoneHref: "tel:+919739586645",
  whatsappNumber: "919739586645",
  email: "yrbservices@undash-cop.com",
  address: "Kammavarinagara Road, Hoskote, Bangalore, Karnataka, IN - 562114",
  streetAddress: "Kammavarinagara Road",
  locality: "Hoskote",
  region: "Karnataka",
  postalCode: "562114",
  country: "IN",
  hours: [
    "Monday to Saturday, 10:00 AM–8:30 PM",
    "Sunday, 10:00 AM–5:00 PM"
  ],
  openingHours: ["Mo-Sa 10:00-20:30", "Su 10:00-17:00"],
  mapEmbed:
    "https://maps.google.com/maps?q=Kammavarinagara%20Road%2C%20Hoskote%2C%20Bangalore%2C%20Karnataka%20562114&z=16&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Kammavarinagara+Road%2C+Hoskote%2C+Bangalore%2C+Karnataka+562114",
  reviewLink:
    "https://www.google.com/maps/search/?api=1&query=YRB+Services+Kammavarinagara+Road+Hoskote",
  nav: [
    { id: "home", label: "Home", href: "/" },
    { id: "about", label: "About", href: "/about" },
    { id: "services", label: "Services", href: "/services" },
    { id: "guides", label: "Guides", href: "/guides" },
    { id: "contact", label: "Contact", href: "/contact" }
  ],
  brands: ["Dell", "Compaq", "Lenovo", "Samsung", "HP", "IBM", "Asus", "Wipro", "Toshiba", "Acer"],
  process: [
    {
      title: "Call or WhatsApp",
      copy: "Tell the service centre the brand and what the laptop or desktop is doing."
    },
    {
      title: "Describe the machine",
      copy: "Send an enquiry, or visit Kammavarinagara Road, Hoskote, during opening hours."
    },
    {
      title: "Repair or service",
      copy: "The work can include chip-level repair, maintenance, keyboard repair, display repair, or general service."
    },
    {
      title: "Collect and review",
      copy: "When the machine is ready, collect it and leave a Google review if the visit helped."
    }
  ]
} as const;

export type NavId = (typeof site.nav)[number]["id"];

export function whatsappHref(message?: string) {
  const text =
    message ||
    `Hello ${site.name}, I need help with a laptop or desktop in ${site.locality}.`;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
