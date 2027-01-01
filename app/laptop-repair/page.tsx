import type { Metadata } from "next";
import { MachineLanding } from "@/components/MachineLanding";
import { pages } from "@/lib/ai";
import { machineBySlug } from "@/lib/machines";

const machine = machineBySlug("laptop-repair")!;

export const metadata: Metadata = {
  title: pages["laptop-repair"].title,
  description: pages["laptop-repair"].description,
  alternates: {
    canonical: "/laptop-repair",
    types: { "text/markdown": "/laptop-repair.md" }
  },
  openGraph: {
    title: pages["laptop-repair"].title,
    description: pages["laptop-repair"].description,
    url: "/laptop-repair"
  }
};

export default function LaptopRepairPage() {
  return <MachineLanding machine={machine} />;
}
