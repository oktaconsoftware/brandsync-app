import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(req) {
  try {
    const apiKey =
      process.env.GOOGLE_MAPS_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          error:
            "GOOGLE_MAPS_API_KEY is not configured.",
        },
        { status: 500 }
      );
    }

    const body = await req.json();

    const businessName = String(
      body?.businessName || ""
    ).trim();

    const address = String(
      body?.address || ""
    ).trim();

    const city = String(
      body?.city || ""
    ).trim();

    const state = String(
      body?.state || ""
    ).trim();

    const pincode = String(
      body?.pincode || ""
    ).trim();

    if (!businessName) {
      return NextResponse.json(
        {
          success: false,
          error:
            "businessName is required.",
        },
        { status: 400 }
      );
    }

    const textQuery = [
      businessName,
      address,
      city,
      state,
      pincode,
    ]
      .filter(Boolean)
      .join(", ");

    console.log(
      "GOOGLE PLACE TEST QUERY:",
      textQuery
    );

    const response = await fetch(
      "https://places.googleapis.com/v1/places:searchText",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",

          "X-Goog-Api-Key":
            apiKey,

          "X-Goog-FieldMask":
            [
              "places.id",
              "places.displayName",
              "places.formattedAddress",
              "places.googleMapsUri",
              "places.location",
            ].join(","),
        },

        body: JSON.stringify({
          textQuery,

          languageCode: "en",

          maxResultCount: 5,
        }),
      }
    );

    const raw =
      await response.text();

    if (!response.ok) {
      let googleError;

      try {
        googleError =
          JSON.parse(raw);
      } catch {
        googleError = raw;
      }

      return NextResponse.json(
        {
          success: false,
          error:
            "Google Places API request failed.",
          status:
            response.status,
          google:
            googleError,
        },
        { status: 502 }
      );
    }

    let data;

    try {
      data = JSON.parse(raw);
    } catch {
      return NextResponse.json(
        {
          success: false,
          error:
            "Google returned invalid JSON.",
          raw,
        },
        { status: 502 }
      );
    }

    const places =
      Array.isArray(data?.places)
        ? data.places
        : [];

    if (!places.length) {
      return NextResponse.json(
        {
          success: false,
          found: false,
          message:
            "No Google Place found.",
          query: textQuery,
        },
        { status: 404 }
      );
    }

    const results =
      places.map((place) => ({
        placeId:
          place?.id || null,

        name:
          place?.displayName?.text ||
          "",

        address:
          place?.formattedAddress ||
          "",

        mapsUrl:
          place?.googleMapsUri ||
          null,

        latitude:
          place?.location?.latitude ??
          null,

        longitude:
          place?.location?.longitude ??
          null,

        reviewUrl:
          place?.id
            ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(
                place.id
              )}`
            : null,
      }));

    return NextResponse.json({
      success: true,

      query: textQuery,

      bestMatch: results[0],

      results,
    });
  } catch (error) {
    console.error(
      "GOOGLE_PLACE_TEST_ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Unable to search Google Places.",
      },
      { status: 500 }
    );
  }
}