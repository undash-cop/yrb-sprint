import { guideBySlug, guides } from "@/lib/guides";
import { guideMarkdown } from "@/lib/ai";
import { markdownResponse } from "@/lib/markdown-response";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return new Response("Not found", { status: 404 });
  return markdownResponse(guideMarkdown(guide.slug));
}
