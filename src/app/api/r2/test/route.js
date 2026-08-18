import { NextResponse } from "next/server";
import { uploadToR2 } from "@/lib/r2";

export async function GET() {
  try {
    const key = `brandsync-test/test-${Date.now()}.txt`;

    await uploadToR2({
      key,
      body: Buffer.from("BrandSync R2 connection is working!"),
      contentType: "text/plain",
    });

    return NextResponse.json({
      success: true,
      message: "Uploaded to Cloudflare R2 successfully",
      key,
    });
  } catch (error) {
    console.error("R2 TEST ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Unknown R2 error",
      },
      { status: 500 }
    );
  }
}