import { pageMarkdown } from "@/lib/ai";
import { markdownResponse } from "@/lib/markdown-response";

export const dynamic = "force-static";

export function GET() {
  return markdownResponse(pageMarkdown("before-you-visit"));
}
