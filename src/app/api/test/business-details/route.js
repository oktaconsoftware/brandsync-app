import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { mapLink } = await req.json();

    if (!mapLink || (!mapLink.includes("maps") && !mapLink.includes("g.page"))) {
      return NextResponse.json({ error: "Invalid Google Maps link" }, { status: 400 });
    }

    const apiKey = process.env.GOOGLE_MAPS_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: "Google Maps API key is missing" }, { status: 500 });
    }

    /* =========================================================
       1. UNSHORTEN THE LINK & GET THE FULL URL
    ========================================================= */
    const redirectResponse = await fetch(mapLink, { redirect: "follow" });
    const longUrl = redirectResponse.url;

    let placeId = null;
    let searchQuery = null;
    let lat = null;
    let lng = null;

    const urlObj = new URL(longUrl);

    // Try to extract exact GPS coordinates from the URL (e.g., /@16.699,74.238)
    const coordsMatch = longUrl.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (coordsMatch) {
      lat = coordsMatch[1];
      lng = coordsMatch[2];
    }

    // Extract PlaceID or Business Name
    if (urlObj.searchParams.has("placeid")) {
      placeId = urlObj.searchParams.get("placeid"); // Best case scenario (g.page links)
    } else {
      const placeMatch = longUrl.match(/\/place\/([^/@?]+)/);
      if (placeMatch) {
        searchQuery = decodeURIComponent(placeMatch[1]).replace(/\+/g, " ");
      } else if (urlObj.searchParams.has("query")) {
        searchQuery = decodeURIComponent(urlObj.searchParams.get("query")).replace(/\+/g, " ");
      } else if (urlObj.searchParams.has("q")) {
        searchQuery = decodeURIComponent(urlObj.searchParams.get("q")).replace(/\+/g, " ");
      }
    }

    if (!placeId && !searchQuery) {
      return NextResponse.json({ error: "Could not extract business name or coordinates from this link." }, { status: 400 });
    }

    /* =========================================================
       2. FIND THE PLACE ID USING GPS COORDINATES
    ========================================================= */
    if (!placeId && searchQuery) {
      // We use the text query, but we FORCE Google to look at the exact GPS coordinates
      let searchUrl = `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(searchQuery)}&inputtype=textquery&fields=place_id&key=${apiKey}`;
      
      // locationbias=point:LAT,LNG ensures it finds the Kolhapur shop, not the UP shop!
      if (lat && lng) {
        searchUrl += `&locationbias=point:${lat},${lng}`;
      }

      const searchRes = await fetch(searchUrl);
      const searchData = await searchRes.json();

      if (!searchData.candidates || searchData.candidates.length === 0) {
        return NextResponse.json({ error: "Business not found in Google Places API using this name and location." }, { status: 404 });
      }

      placeId = searchData.candidates[0].place_id;
    }

/* =========================================================
       3. GET EXACT ADDRESS COMPONENTS & DETAILS
    ========================================================= */
    // Added 'website' to the fields parameter
    const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,formatted_address,address_components,website&key=${apiKey}`;
    
    const detailsRes = await fetch(detailsUrl);
    const detailsData = await detailsRes.json();
    const place = detailsData.result;

    if (!place) {
      return NextResponse.json({ error: "Failed to retrieve place details from Google." }, { status: 404 });
    }

    let city = "";
    let state = "";
    let pincode = "";

    if (place.address_components) {
      place.address_components.forEach((component) => {
        const types = component.types;
        if (types.includes("locality")) city = component.long_name;
        if (types.includes("administrative_area_level_1")) state = component.long_name;
        if (types.includes("postal_code")) pincode = component.long_name;
      });
    }

    /* =========================================================
       4. RETURN EXACT STRUCTURED JSON
    ========================================================= */
    return NextResponse.json({
      placeId: placeId,
      businessName: place.name,
      address: place.formatted_address,
      city: city,
      state: state,
      pincode: pincode,
      website: place.website || null // <-- Returning the website here
    }, { status: 200 });
   

  } catch (error) {
    console.error("MAPS API ERROR:", error);
    return NextResponse.json({ error: "Failed to fetch business details" }, { status: 500 });
  }
}