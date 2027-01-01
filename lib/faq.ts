import { site } from "@/lib/site";

export const faqs = [
  {
    question: "Where is YRB Service Centre?",
    answer: `${site.name} is on ${site.address}.`
  },
  {
    question: "What are the opening hours?",
    answer: `${site.hours[0]}. ${site.hours[1]}.`
  },
  {
    question: "How can I contact the service centre?",
    answer: `Call or WhatsApp ${site.phoneDisplay}, email ${site.email}, or send an enquiry on the contact page.`
  },
  {
    question: "Which laptop and desktop brands do you work on?",
    answer: `${site.name} works on ${site.brands.join(", ")}.`
  },
  {
    question: "What services are available?",
    answer:
      "Chip-level repair, preventive maintenance, keyboard repair, display repair, laptop and desktop service, IT products, and AMC support."
  },
  {
    question: "Do you work with organisations and IT companies?",
    answer:
      "Yes. Organisations and IT companies can ask about repair, laptop and desktop service, IT products, and AMC support. Include the organisation name when you send an enquiry."
  },
  {
    question: "What should I include in an enquiry?",
    answer:
      "Include your name, phone, email, the service you need, the brand, and what the machine is doing. Organisations and IT companies can add the organisation name."
  },
  {
    question: "Is there a seasonal discount?",
    answer: "Ask about the 20% seasonal discount when you call, WhatsApp, or send an enquiry."
  },
  {
    question: "Do you repair laptops and desktops?",
    answer:
      "Yes. YRB Service Centre repairs and services laptops and desktops in Hoskote. Open the laptop repair, desktop repair, or computer repair page, then call, WhatsApp, or send an enquiry."
  },
  {
    question: "Can I visit the service centre?",
    answer: `Yes. Visit ${site.address} during opening hours: ${site.hours[0]}. ${site.hours[1]}.`
  },
  {
    question: "Are you open on Sunday?",
    answer: `Yes. ${site.hours[1]}. ${site.hours[0]}.`
  },
  {
    question: "What should I note before I visit?",
    answer:
      "Note the brand, whether it is a laptop or a desktop, and what the machine is doing. You can call, WhatsApp, send an enquiry, or visit during opening hours."
  }
] as const;

export function faqJsonLd(items: readonly { question: string; answer: string }[] = faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}
