import { serviceBySlug, services } from "@/lib/services";
import { serviceMarkdown } from "@/lib/ai";
import { markdownResponse } from "@/lib/markdown-response";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) {
    return new Response("Not found", { status: 404 });
  }
  return markdownResponse(serviceMarkdown(service.slug));
}
