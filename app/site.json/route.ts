import { siteJson } from "@/lib/ai";

export const dynamic = "force-static";

export function GET() {
  return Response.json(siteJson(), {
    headers: {
      "Cache-Control": "public, max-age=3600",
      Link: '</llms.txt>; rel="describedby"'
    }
  });
}
