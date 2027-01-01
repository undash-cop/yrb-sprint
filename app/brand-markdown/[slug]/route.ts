import { brandBySlug, brands } from "@/lib/brands";
import { brandMarkdown } from "@/lib/ai";
import { markdownResponse } from "@/lib/markdown-response";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = brandBySlug(slug);
  if (!brand) return new Response("Not found", { status: 404 });
  return markdownResponse(brandMarkdown(brand.slug));
}
