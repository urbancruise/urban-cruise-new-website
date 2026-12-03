import { NextResponse } from "next/server";
import { fetchCmsContactInquiryApi } from "@/lib/cms";
import { parseContactInquirySubmission } from "@/lib/contact-inquiries";

export async function POST(request: Request) {
  if (!process.env.CMS_API_KEY) {
    return NextResponse.json(
      { error: "Contact form service is not configured" },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = parseContactInquirySubmission(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error },
      { status: 400 }
    );
  }

  try {
    const response = await fetchCmsContactInquiryApi({
      method: "POST",
      body: JSON.stringify(parsed.data),
    });
    const result: unknown = await response.json().catch(() => ({
      error: "Contact form service returned an invalid response",
    }));
    return NextResponse.json(result, { status: response.status });
  } catch (error) {
    console.error("[api/contact] inquiry save failed:", error);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again." },
      { status: 502 }
    );
  }
}
