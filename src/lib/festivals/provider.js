function normalizeFestival(item, year) {
  if (!item) return null;

  /*
   * Adjust these mappings to the provider you choose.
   * The rest of BrandSync does not need to change.
   */

  const name =
    item.name ||
    item.title ||
    item.festival_name;

  const date =
    item.date ||
    item.date_iso ||
    item.festival_date;

  if (!name || !date) {
    return null;
  }

  return {
    externalId:
      item.id ||
      item.uid ||
      null,

    name: String(name).trim(),

    festivalDate: String(date)
      .slice(0, 10),

    year: Number(year),

    country: "India",

    type:
      item.type ||
      item.category ||
      "festival",

    greeting:
      item.greeting ||
      `Warm wishes on ${name}.`,

    apiSource:
      "external",
  };
}

export async function fetchIndianFestivals(
  year
) {
  const url =
    process.env.FESTIVAL_API_URL;

  const apiKey =
    process.env.FESTIVAL_API_KEY;

  if (!url) {
    throw new Error(
      "FESTIVAL_API_URL is missing"
    );
  }

  if (!apiKey) {
    throw new Error(
      "FESTIVAL_API_KEY is missing"
    );
  }

  /*
   * Generic query format.
   * If your provider uses different parameter names,
   * change only this adapter.
   */

  const separator =
    url.includes("?")
      ? "&"
      : "?";

  const requestUrl =
    `${url}${separator}` +
    `country=${encodeURIComponent(
      process.env.FESTIVAL_API_COUNTRY || "IN"
    )}` +
    `&year=${encodeURIComponent(year)}` +
    `&api_key=${encodeURIComponent(apiKey)}`;

  const response =
    await fetch(requestUrl, {
      method: "GET",
      headers: {
        Accept:
          "application/json",
      },
      cache: "no-store",
    });

  if (!response.ok) {
    const text =
      await response.text();

    throw new Error(
      `Festival API failed: ${response.status} ${text}`
    );
  }

  const json =
    await response.json();

  /*
   * Supports common response shapes.
   */

  const items =
    Array.isArray(json)
      ? json
      : Array.isArray(json.data)
        ? json.data
        : Array.isArray(
              json.festivals
            )
          ? json.festivals
          : Array.isArray(
                json.holidays
              )
            ? json.holidays
            : Array.isArray(
                  json.results
                )
              ? json.results
              : [];

  const normalized =
    items
      .map((item) =>
        normalizeFestival(
          item,
          year
        )
      )
      .filter(Boolean);

  return normalized;
}