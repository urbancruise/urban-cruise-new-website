import { NextRequest, NextResponse } from "next/server";

const CMS_URL = (process.env.CMS_API_URL || "http://localhost:5000").replace(
  /\/$/,
  ""
);
const CMS_API_KEY = process.env.CMS_API_KEY || "";
const CITY_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function getErrorMessage(value: unknown): string | null {
  if (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    "error" in value &&
    typeof value.error === "string"
  ) {
    return value.error;
  }
  return null;
}

export async function GET(request: NextRequest) {
  if (!CMS_API_KEY) {
    return NextResponse.json(
      { error: "Offer service is not configured" },
      { status: 503 }
    );
  }

  const city = (request.nextUrl.searchParams.get("city") || "")
    .trim()
    .toLowerCase();
  if (!CITY_SLUG_PATTERN.test(city)) {
    return NextResponse.json(
      { error: "A valid city slug is required" },
      { status: 400 }
    );
  }

  try {
    const cmsUrl = new URL(`${CMS_URL}/api/public/offer-popup`);
    cmsUrl.searchParams.set("city", city);

    const response = await fetch(cmsUrl, {
      headers: {
        "x-api-key": CMS_API_KEY,
        Accept: "application/json",
      },
      cache: "no-store",
    });
    const result: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      return NextResponse.json(
        { error: getErrorMessage(result) || "Could not load this city offer" },
        { status: response.status }
      );
    }

    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("[/api/offer-popup] CMS request failed:", error);
    return NextResponse.json(
      { error: "Could not load offer details" },
      { status: 502 }
    );
  }
}
