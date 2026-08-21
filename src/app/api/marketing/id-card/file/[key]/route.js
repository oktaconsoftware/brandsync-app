import { NextResponse } from "next/server";
import { getR2Object } from "@/lib/r2";

export const runtime = "nodejs";

export async function GET(req, { params }) {
  try {
    const { key: rawKey } = await params;
    const key = decodeURIComponent(rawKey);

    if (!key) {
      return new NextResponse("Key required", { status: 400 });
    }

    const r2Obj = await getR2Object(key);
    if (!r2Obj || !r2Obj.Body) {
      return new NextResponse("ID Pass not found", { status: 404 });
    }

    const bytes = await r2Obj.Body.transformToByteArray();
    const fileName = key.split("/").pop() || "BrandSync-ID-Pass.pdf";

    return new NextResponse(bytes, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${fileName}"`,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Error serving ID pass PDF:", error);
    return new NextResponse("Error fetching PDF", { status: 500 });
  }
}
