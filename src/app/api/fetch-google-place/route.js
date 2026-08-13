import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { url } = body;

    if (!url || (!url.includes("google") && !url.includes("g.page"))) {
      return NextResponse.json({ success: false, error: "Invalid Google Maps URL" }, { status: 400 });
    }

    const apiKey = process.env.GOOGLE_PLACES_API_KEY;

    // ─────────────────────────────────────────────────────────────────
    // SMART FALLBACK (Mock data if no API Key)
    // ─────────────────────────────────────────────────────────────────
    if (!apiKey) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return NextResponse.json({
        success: true,
        address: "Shop No 4, Shahu Market, Rajarampuri",
        city: "Kolhapur",
        state: "Maharashtra",
        pincode: "416008",
        description: "Premium business services in the heart of Kolhapur.",
        hours: [
          "Monday: 9:00 AM – 9:00 PM",
          "Tuesday: 9:00 AM – 9:00 PM",
          "Wednesday: 9:00 AM – 9:00 PM",
          "Thursday: 9:00 AM – 9:00 PM",
          "Friday: 9:00 AM – 9:00 PM",
          "Saturday: 9:00 AM – 9:00 PM",
          "Sunday: Closed"
        ]
      });
    }

    const response = await fetch(url, { redirect: "follow" });
    const finalUrl = response.url;
    let place = null;

    const placeIdMatch = finalUrl.match(/placeid(?:%3D|=)([^&%]+)/i);

    if (placeIdMatch && placeIdMatch[1]) {
      const placeId = placeIdMatch[1];
      const placeRes = await fetch(`https://places.googleapis.com/v1/places/${placeId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": apiKey,
          // 🚀 ADDED 'regularOpeningHours' TO THE MASK
          "X-Goog-FieldMask": "displayName,formattedAddress,addressComponents,editorialSummary,regularOpeningHours"
        }
      });
      const data = await placeRes.json();
      if (!data.error) place = data; 
    }

    if (!place) {
      let searchQuery = url; 
      const placeMatch = finalUrl.match(/\/place\/([^\/?]+)/);
      const queryMatch = finalUrl.match(/[?&]q=([^&]+)/);
      if (placeMatch && placeMatch[1]) searchQuery = decodeURIComponent(placeMatch[1].replace(/\+/g, " "));
      else if (queryMatch && queryMatch[1]) searchQuery = decodeURIComponent(queryMatch[1].replace(/\+/g, " "));
      else searchQuery = url.replace(/\/review\/?$/, "");

      const searchRes = await fetch("https://places.googleapis.com/v1/places:searchText", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": apiKey,
          // 🚀 ADDED 'places.regularOpeningHours' TO THE MASK
          "X-Goog-FieldMask": "places.displayName,places.formattedAddress,places.addressComponents,places.editorialSummary,places.regularOpeningHours" 
        },
        body: JSON.stringify({ textQuery: searchQuery })
      });
      const searchData = await searchRes.json();
      if (searchData.places && searchData.places.length > 0) place = searchData.places[0];
    }

    if (!place) {
       return NextResponse.json({ success: false, error: "Could not locate exact business details." });
    }

    let city = "";
    let state = "";
    let pincode = "";
    
    if (place.addressComponents) {
      for (const component of place.addressComponents) {
        if (component.types.includes("locality")) city = component.longText;
        if (component.types.includes("administrative_area_level_1")) state = component.longText;
        if (component.types.includes("postal_code")) pincode = component.longText;
      }
    }

    // 🚀 EXTRACT HOURS
    let hoursArray = [];
    if (place.regularOpeningHours && place.regularOpeningHours.weekdayDescriptions) {
      hoursArray = place.regularOpeningHours.weekdayDescriptions;
    }

    return NextResponse.json({
      success: true,
      address: place.formattedAddress || "",
      city: city,
      state: state,
      pincode: pincode,
      description: place.editorialSummary?.text || place.displayName?.text || "",
      hours: hoursArray // This sends the hours back to the frontend
    });

  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to process the Google link." }, { status: 500 });
  }
}