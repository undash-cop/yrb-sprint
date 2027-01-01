import type { Metadata } from "next";
import { MachineLanding } from "@/components/MachineLanding";
import { pages } from "@/lib/ai";
import { machineBySlug } from "@/lib/machines";

const machine = machineBySlug("computer-repair")!;

export const metadata: Metadata = {
  title: pages["computer-repair"].title,
  description: pages["computer-repair"].description,
  alternates: {
    canonical: "/computer-repair",
    types: { "text/markdown": "/computer-repair.md" }
  },
  openGraph: {
    title: pages["computer-repair"].title,
    description: pages["computer-repair"].description,
    url: "/computer-repair"
  }
};

export default function ComputerRepairPage() {
  return <MachineLanding machine={machine} />;
}
