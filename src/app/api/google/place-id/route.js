export const dynamic = "force-dynamic";
export const runtime = "nodejs";

import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const apiKey =
      process.env.GOOGLE_MAPS_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          error:
            "GOOGLE_MAPS_API_KEY is missing.",
        },
        { status: 500 }
      );
    }

    const body = await request.json();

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
            "Business name is required.",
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
      "===================================="
    );
    console.log(
      "GOOGLE PLACE SEARCH START"
    );
    console.log(
      "Query:",
      textQuery
    );

    const googleResponse =
      await fetch(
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
                "places.location",
                "places.googleMapsUri",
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
      await googleResponse.text();

    console.log(
      "Google status:",
      googleResponse.status
    );

    console.log(
      "Google response:",
      raw
    );

    if (!googleResponse.ok) {
      let parsed = null;

      try {
        parsed =
          JSON.parse(raw);
      } catch {}

      return NextResponse.json(
        {
          success: false,
          error:
            parsed?.error?.message ||
            "Google Places API request failed.",
          googleStatus:
            googleResponse.status,
          googleResponse: parsed,
        },
        {
          status: 502,
        }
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
        },
        { status: 502 }
      );
    }

    const places =
      Array.isArray(data?.places)
        ? data.places
        : [];

    console.log(
      "Places found:",
      places.length
    );

    if (!places.length) {
      return NextResponse.json(
        {
          success: false,
          found: false,
          error:
            "Google returned no matching places.",
          query: textQuery,
        },
        { status: 404 }
      );
    }

    /*
     * For onboarding, use the first Google result.
     * We are not making a dangerous automatic
     * low-confidence rejection here.
     */

    const place = places[0];

    if (!place?.id) {
      return NextResponse.json(
        {
          success: false,
          found: false,
          error:
            "Google returned a place but no Place ID.",
        },
        { status: 502 }
      );
    }

    console.log(
      "MATCHED PLACE:",
      {
        id: place.id,
        name:
          place?.displayName
            ?.text || "",
        address:
          place?.formattedAddress ||
          "",
      }
    );

    console.log(
      "===================================="
    );

    return NextResponse.json({
      success: true,

      found: true,

      googlePlaceId:
        place.id,

      googleMapsUrl:
        place.googleMapsUri ||
        null,

      matchedBusiness: {
        name:
          place?.displayName
            ?.text || "",

        address:
          place?.formattedAddress ||
          "",

        latitude:
          place?.location?.latitude ??
          null,

        longitude:
          place?.location?.longitude ??
          null,
      },
    });
  } catch (error) {
    console.error(
      "PLACE_ID_API_ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Unable to retrieve Place ID.",
      },
      { status: 500 }
    );
  }
}