import { NextResponse } from "next/server";

// The projects hub never existed as a page: only /projects/<slug> did, and those
// already redirect permanently. This path is excluded from the proxy matcher so
// static assets under /projects/ keep working, which left the hub answering 200
// with a 404 UI — a soft 404 that keeps the URL in Search Console. A 410 ends it.
export function GET() {
  return new NextResponse(null, {
    status: 410,
    headers: { "x-robots-tag": "noindex, nofollow" },
  });
}

export const dynamic = "force-static";
