import type { NextRequest } from "next/server";
import { getPublicCatalogProducts } from "@/lib/catalog-server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const products = await getPublicCatalogProducts();
  const consent = request.cookies.get("nivati_cookie_consent")?.value;

  const cacheControl =
    consent === "accepted"
      ? "private, max-age=300, stale-while-revalidate=600"
      : "no-store";

  return Response.json(products, {
    headers: {
      "Cache-Control": cacheControl,
    },
  });
}
