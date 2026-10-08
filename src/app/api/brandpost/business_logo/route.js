import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/*
|--------------------------------------------------------------------------
| BrandSync R2 Logo Proxy
|--------------------------------------------------------------------------
| Allows only Cloudflare R2 public URLs and only the business-logo folder.
|
| Example:
| https://pub-xxxx.r2.dev/brandsync-posts/businessLogo/logo.webp
|--------------------------------------------------------------------------
*/

function isAllowedR2Url(url) {
  if (!url) return false;

  // Only HTTPS
  if (url.protocol !== "https:") {
    return false;
  }

  // Your R2 public bucket hostname
  if (!url.hostname.endsWith(".r2.dev")) {
    return false;
  }

  // Only allow BrandSync business logos
  if (
    !url.pathname.startsWith(
      "/brandsync-posts/businessLogo/"
    )
  ) {
    return false;
  }

  return true;
}

export async function GET(request) {
  try {
    const { searchParams } =
      new URL(request.url);

    const imageUrl =
      searchParams.get("url");

    if (!imageUrl) {
      return new NextResponse(
        "Missing image URL",
        {
          status: 400,
        }
      );
    }

    let targetUrl;

    try {
      targetUrl = new URL(imageUrl);
    } catch {
      return new NextResponse(
        "Invalid image URL",
        {
          status: 400,
        }
      );
    }

    /*
    |--------------------------------------------------------------------------
    | SECURITY CHECK
    |--------------------------------------------------------------------------
    */

    if (!isAllowedR2Url(targetUrl)) {
      console.error(
        "BLOCKED BUSINESS LOGO URL:",
        targetUrl.toString()
      );

      return new NextResponse(
        "Image host or path is not allowed",
        {
          status: 403,
        }
      );
    }

    /*
    |--------------------------------------------------------------------------
    | FETCH FROM R2
    |--------------------------------------------------------------------------
    */

    const response = await fetch(
      targetUrl.toString(),
      {
        method: "GET",
        cache: "no-store",
      }
    );

    if (!response.ok) {
      console.error(
        "R2 LOGO FETCH FAILED:",
        response.status,
        targetUrl.toString()
      );

      return new NextResponse(
        `Unable to fetch logo (${response.status})`,
        {
          status: response.status,
        }
      );
    }

    /*
    |--------------------------------------------------------------------------
    | VERIFY IMAGE
    |--------------------------------------------------------------------------
    */

    const contentType =
      response.headers.get(
        "content-type"
      ) || "";

    if (!contentType.startsWith("image/")) {
      return new NextResponse(
        "Requested resource is not an image",
        {
          status: 415,
        }
      );
    }

    /*
    |--------------------------------------------------------------------------
    | RETURN IMAGE
    |--------------------------------------------------------------------------
    */

    const buffer =
      await response.arrayBuffer();

    return new NextResponse(buffer, {
      status: 200,

      headers: {
        "Content-Type": contentType,

        "Cache-Control":
          "public, max-age=3600, s-maxage=3600",

        // Important for browser image rendering
        "Content-Disposition": "inline",

        // Same-origin response
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (error) {
    console.error(
      "BRANDPOST BUSINESS LOGO PROXY ERROR:",
      error
    );

    return new NextResponse(
      "Unable to load business logo",
      {
        status: 500,
      }
    );
  }
}