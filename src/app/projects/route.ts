import { NextResponse } from "next/server";
import { COMPANY } from "@/data/company";

// Redirect the bare /projects hub permanently to the default localized hub
// (/en/projects), matching /guides -> /en/guides and /projects/:slug -> /en/projects/:slug.
// Static assets under /projects/* remain unaffected because this route matches
// only the exact /projects path.
export function GET() {
  return NextResponse.redirect(`${COMPANY.siteUrl}/en/projects`, 301);
}

export const dynamic = "force-static";
