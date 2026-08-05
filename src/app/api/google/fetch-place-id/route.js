import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { inputUrl } = await req.json();
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;

    if (!inputUrl) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    // Call Google Places "Find Place from Text" API
    const googleRes = await fetch(
      `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(
        inputUrl
      )}&inputtype=textquery&fields=place_id,name&key=${apiKey}`
    );

    const data = await googleRes.json();

    if (data.status === "OK" && data.candidates && data.candidates.length > 0) {
      return NextResponse.json({
        success: true,
        placeId: data.candidates[0].place_id,
        name: data.candidates[0].name,
      });
    }

    return NextResponse.json({ success: false, error: "Could not resolve Place ID from this URL." }, { status: 404 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}