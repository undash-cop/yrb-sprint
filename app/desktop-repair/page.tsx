import type { Metadata } from "next";
import { MachineLanding } from "@/components/MachineLanding";
import { pages } from "@/lib/ai";
import { machineBySlug } from "@/lib/machines";

const machine = machineBySlug("desktop-repair")!;

export const metadata: Metadata = {
  title: pages["desktop-repair"].title,
  description: pages["desktop-repair"].description,
  alternates: {
    canonical: "/desktop-repair",
    types: { "text/markdown": "/desktop-repair.md" }
  },
  openGraph: {
    title: pages["desktop-repair"].title,
    description: pages["desktop-repair"].description,
    url: "/desktop-repair"
  }
};

export default function DesktopRepairPage() {
  return <MachineLanding machine={machine} />;
}
