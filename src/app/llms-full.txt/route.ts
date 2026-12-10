import { LLMS_FULL_TXT } from "@/data/llms";

export const dynamic = "force-static";

export function GET() {
  return new Response(LLMS_FULL_TXT, {
    status: 200,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
