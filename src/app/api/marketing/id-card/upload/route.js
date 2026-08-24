import { NextResponse } from "next/server";
import { uploadToR2 } from "@/lib/r2";

export const runtime = "nodejs";

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const name = formData.get("name") || "member";

    if (!file) {
      return NextResponse.json({ error: "PDF file is required" }, { status: 400 });
    }

    const cleanName = String(name)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "-")
      .slice(0, 30);
    const key = `id-passes/BrandSync-Pass-${cleanName}-${Date.now()}.pdf`;
    const buffer = Buffer.from(await file.arrayBuffer());

    try {
      await uploadToR2({
        key,
        body: buffer,
        contentType: "application/pdf",
        cacheControl: "public, max-age=31536000",
      });
      return NextResponse.json({
        success: true,
        key: encodeURIComponent(key),
        url: `/api/marketing/id-card/file/${encodeURIComponent(key)}`,
      });
    } catch (r2Error) {
      console.warn("R2 upload skipped/failed:", r2Error.message);
      // Fallback response if R2 is not fully configured
      return NextResponse.json({
        success: true,
        key: null,
        url: null,
      });
    }
  } catch (error) {
    console.error("ID Card upload error:", error);
    return NextResponse.json({ error: "Failed to upload ID card" }, { status: 500 });
  }
}
