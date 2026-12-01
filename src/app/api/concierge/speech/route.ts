import { processSpeechRequest, speechErrorResponse } from "@/lib/concierge/speech";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try { return await processSpeechRequest(request); }
  catch (error) { return speechErrorResponse(error); }
}
