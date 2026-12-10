import {
  blueprintDeliveryErrorResponse,
  processBlueprintDelivery,
} from "@/lib/blueprint/deliver";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const receipt = await processBlueprintDelivery(request);
    return Response.json(receipt, {
      status: 200,
      headers: { "cache-control": "no-store" },
    });
  } catch (error) {
    return blueprintDeliveryErrorResponse(error);
  }
}
