// import { NextResponse } from "next/server";
// import { auth } from "@/auth";
// import { db } from "@/db";
// import {
//   businesses,
//   googleBusinessConnections,
//   locations,
// } from "@/db/schema";
// import {
//   and,
//   eq,
// } from "drizzle-orm";

// /* =========================================================
//    GOOGLE BUSINESS PROFILE API
// ========================================================= */

// const ACCOUNT_API_BASE =
//   "https://mybusinessaccountmanagement.googleapis.com/v1";

// const BUSINESS_INFO_API_BASE =
//   "https://mybusinessbusinessinformation.googleapis.com/v1";

// const BUSINESS_SCOPE =
//   "https://www.googleapis.com/auth/business.manage";

// const LOCATION_READ_MASK = [
//   "name",
//   "title",
//   "storefrontAddress",
//   "phoneNumbers",
//   "websiteUri",
//   "metadata",
// ].join(",");

// /* =========================================================
//    DEBUG HELPERS
// ========================================================= */

// function debug(label, data = {}) {
//   console.log(
//     `[GOOGLE DEBUG] ${label}`,
//     data
//   );
// }

// function safeError(error) {
//   return {
//     message:
//       error?.message || null,

//     status:
//       error?.status || null,

//     api:
//       error?.api || null,

//     url:
//       error?.url || null,

//     google:
//       error?.google || null,
//   };
// }

// /* =========================================================
//    GOOGLE API GET
// ========================================================= */

// async function googleGet(
//   url,
//   accessToken,
//   stage
// ) {
//   debug(
//     "GOOGLE API REQUEST",
//     {
//       stage,
//       url,
//     }
//   );

//   const startedAt =
//     Date.now();

//   let response;

//   try {
//     response =
//       await fetch(url, {
//         method: "GET",

//         headers: {
//           Authorization:
//             `Bearer ${accessToken}`,

//           Accept:
//             "application/json",
//         },

//         cache:
//           "no-store",
//       });
//   } catch (error) {
//     error.api =
//       stage;

//     error.url =
//       url;

//     throw error;
//   }

//   const elapsedMs =
//     Date.now() -
//     startedAt;

//   const rawText =
//     await response
//       .text()
//       .catch(
//         () => ""
//       );

//   let data = null;

//   try {
//     data =
//       rawText
//         ? JSON.parse(
//             rawText
//           )
//         : null;
//   } catch {
//     data = {
//       raw:
//         rawText,
//     };
//   }

//   debug(
//     "GOOGLE API RESPONSE",
//     {
//       stage,

//       status:
//         response.status,

//       ok:
//         response.ok,

//       elapsedMs,

//       data,
//     }
//   );

//   return {
//     response,
//     data,
//   };
// }

// /* =========================================================
//    GOOGLE BUSINESS PROFILE ACCOUNTS
// ========================================================= */

// async function fetchGoogleAccounts(
//   accessToken
// ) {
//   const stage =
//     "ACCOUNT_MANAGEMENT";

//   const accounts =
//     [];

//   let pageToken =
//     "";

//   debug(
//     "ACCOUNT DISCOVERY START"
//   );

//   for (
//     let page = 0;
//     page < 20;
//     page++
//   ) {
//     const params =
//       new URLSearchParams({
//         pageSize:
//           "100",
//       });

//     if (pageToken) {
//       params.set(
//         "pageToken",
//         pageToken
//       );
//     }

//     const url =
//       `${ACCOUNT_API_BASE}/accounts?${params.toString()}`;

//     const {
//       response,
//       data,
//     } =
//       await googleGet(
//         url,
//         accessToken,
//         stage
//       );

//     if (!response.ok) {
//       const error =
//         new Error(
//           data?.error?.message ||
//             `Google Account Management API returned ${response.status}.`
//         );

//       error.status =
//         response.status;

//       error.google =
//         data;

//       error.api =
//         stage;

//       error.url =
//         url;

//       debug(
//         "ACCOUNT DISCOVERY FAILED",
//         safeError(
//           error
//         )
//       );

//       throw error;
//     }

//     const returnedAccounts =
//       Array.isArray(
//         data?.accounts
//       )
//         ? data.accounts
//         : [];

//     debug(
//       "ACCOUNT PAGE RECEIVED",
//       {
//         page,
//         count:
//           returnedAccounts.length,
//         nextPageToken:
//           Boolean(
//             data?.nextPageToken
//           ),
//       }
//     );

//     accounts.push(
//       ...returnedAccounts
//     );

//     pageToken =
//       data?.nextPageToken ||
//       "";

//     if (!pageToken) {
//       break;
//     }
//   }

//   debug(
//     "ACCOUNT DISCOVERY COMPLETE",
//     {
//       count:
//         accounts.length,

//       accounts:
//         accounts.map(
//           (account) => ({
//             name:
//               account?.name ||
//               null,

//             accountName:
//               account?.accountName ||
//               null,

//             type:
//               account?.type ||
//               null,

//             role:
//               account?.role ||
//               null,
//           })
//         ),
//     }
//   );

//   return accounts;
// }

// /* =========================================================
//    GOOGLE BUSINESS PROFILE LOCATIONS
// ========================================================= */

// async function fetchGoogleLocationsForAccount(
//   account,
//   accessToken
// ) {
//   const stage =
//     "BUSINESS_INFORMATION";

//   const locationsResult =
//     [];

//   const accountName =
//     account?.name;

//   debug(
//     "LOCATION DISCOVERY FOR ACCOUNT",
//     {
//       accountName:
//         accountName ||
//         null,

//       account:
//         account || null,
//     }
//   );

//   if (!accountName) {
//     debug(
//       "ACCOUNT HAS NO RESOURCE NAME",
//       {
//         account,
//       }
//     );

//     return locationsResult;
//   }

//   let pageToken =
//     "";

//   for (
//     let page = 0;
//     page < 50;
//     page++
//   ) {
//     const params =
//       new URLSearchParams({
//         readMask:
//           LOCATION_READ_MASK,

//         pageSize:
//           "100",
//       });

//     if (pageToken) {
//       params.set(
//         "pageToken",
//         pageToken
//       );
//     }

//     const url =
//       `${BUSINESS_INFO_API_BASE}/${accountName}/locations?${params.toString()}`;

//     const {
//       response,
//       data,
//     } =
//       await googleGet(
//         url,
//         accessToken,
//         stage
//       );

//     if (!response.ok) {
//       const error =
//         new Error(
//           data?.error?.message ||
//             `Google Business Information API returned ${response.status}.`
//         );

//       error.status =
//         response.status;

//       error.google =
//         data;

//       error.api =
//         stage;

//       error.url =
//         url;

//       debug(
//         "LOCATION DISCOVERY FAILED",
//         safeError(
//           error
//         )
//       );

//       throw error;
//     }

//     const returnedLocations =
//       Array.isArray(
//         data?.locations
//       )
//         ? data.locations
//         : [];

//     debug(
//       "LOCATION PAGE RECEIVED",
//       {
//         accountName,
//         page,
//         count:
//           returnedLocations.length,

//         nextPageToken:
//           Boolean(
//             data?.nextPageToken
//           ),

//         locations:
//           returnedLocations.map(
//             (location) => ({
//               name:
//                 location?.name ||
//                 null,

//               title:
//                 location?.title ||
//                 null,

//               placeId:
//                 location?.metadata
//                   ?.placeId ||
//                 null,

//               mapsUri:
//                 location?.metadata
//                   ?.mapsUri ||
//                 null,
//             })
//           ),
//       }
//     );

//     locationsResult.push(
//       ...returnedLocations
//     );

//     pageToken =
//       data?.nextPageToken ||
//       "";

//     if (!pageToken) {
//       break;
//     }
//   }

//   debug(
//     "LOCATION DISCOVERY ACCOUNT COMPLETE",
//     {
//       accountName,
//       count:
//         locationsResult.length,
//     }
//   );

//   return locationsResult;
// }

// /* =========================================================
//    GET ALL GOOGLE BUSINESS PROFILE LOCATIONS
// ========================================================= */

// async function fetchGoogleBusinessLocations(
//   accessToken
// ) {
//   debug(
//     "GOOGLE BUSINESS LOCATION DISCOVERY START"
//   );

//   const accounts =
//     await fetchGoogleAccounts(
//       accessToken
//     );

//   debug(
//     "GOOGLE BUSINESS ACCOUNTS FOUND",
//     {
//       count:
//         accounts.length,

//       accounts:
//         accounts.map(
//           (account) => ({
//             name:
//               account?.name ||
//               null,

//             accountName:
//               account?.accountName ||
//               null,
//           })
//         ),
//     }
//   );

//   const allLocations =
//     [];

//   for (
//     const account of accounts
//   ) {
//     const accountLocations =
//       await fetchGoogleLocationsForAccount(
//         account,
//         accessToken
//       );

//     for (
//       const location of accountLocations
//     ) {
//       const normalized = {
//         /*
//          * Google Business Profile
//          * location resource.
//          */
//         id:
//           location?.name ||
//           "",

//         title:
//           location?.title ||
//           "",

//         /*
//          * Google Business Profile
//          * account resource.
//          */
//         accountId:
//           account?.name ||
//           "",

//         accountName:
//           account?.accountName ||
//           "",

//         /*
//          * Google Maps Place ID.
//          */
//         placeId:
//           location?.metadata
//             ?.placeId ||
//           "",

//         /*
//          * Google Maps URL.
//          */
//         mapsUrl:
//           location?.metadata
//             ?.mapsUri ||
//           "",

//         address:
//           location?.storefrontAddress ||
//           null,
//       };

//       debug(
//         "NORMALIZED GOOGLE LOCATION",
//         normalized
//       );

//       allLocations.push(
//         normalized
//       );
//     }
//   }

//   const unique =
//     new Map();

//   for (
//     const location of allLocations
//   ) {
//     if (
//       location?.id
//     ) {
//       unique.set(
//         location.id,
//         location
//       );
//     }
//   }

//   const result =
//     Array.from(
//       unique.values()
//     );

//   debug(
//     "GOOGLE BUSINESS LOCATION DISCOVERY COMPLETE",
//     {
//       totalBeforeDedup:
//         allLocations.length,

//       totalAfterDedup:
//         result.length,

//       locations:
//         result,
//     }
//   );

//   return result;
// }

// /* =========================================================
//    GOOGLE USER INFO
// ========================================================= */

// async function getGoogleUserInfo(
//   accessToken
// ) {
//   debug(
//     "GOOGLE USERINFO START"
//   );

//   try {
//     const response =
//       await fetch(
//         "https://openidconnect.googleapis.com/v1/userinfo",
//         {
//           method: "GET",

//           headers: {
//             Authorization:
//               `Bearer ${accessToken}`,
//           },

//           cache:
//             "no-store",
//         }
//       );

//     const data =
//       await response
//         .json()
//         .catch(
//           () => null
//         );

//     debug(
//       "GOOGLE USERINFO RESPONSE",
//       {
//         status:
//           response.status,

//         ok:
//           response.ok,

//         email:
//           data?.email ||
//           null,

//         sub:
//           data?.sub ||
//           null,
//       }
//     );

//     if (!response.ok) {
//       return {
//         googleEmail:
//           null,
//       };
//     }

//     return {
//       googleEmail:
//         data?.email ||
//         null,
//     };
//   } catch (error) {
//     console.error(
//       "GOOGLE_USERINFO_ERROR:",
//       error
//     );

//     return {
//       googleEmail:
//         null,
//     };
//   }
// }

// /* =========================================================
//    CALLBACK
// ========================================================= */

// export async function GET(
//   request
// ) {
//   try {
//     debug(
//       "================ GOOGLE CALLBACK START ================"
//     );

//     /* =====================================================
//        BRANDSYNC AUTH
//     ====================================================== */

//     const session =
//       await auth();

//     debug(
//       "BRANDSYNC SESSION",
//       {
//         authenticated:
//           Boolean(
//             session?.user?.id
//           ),

//         userId:
//           session?.user?.id ||
//           null,

//         email:
//           session?.user?.email ||
//           null,
//       }
//     );

//     if (
//       !session?.user?.id
//     ) {
//       return NextResponse.redirect(
//         new URL(
//           "/?google_error=unauthorized",
//           request.url
//         )
//       );
//     }

//     /* =====================================================
//        OAUTH PARAMS
//     ====================================================== */

//     const url =
//       new URL(request.url);

//     const code =
//       url.searchParams.get(
//         "code"
//       );

//     const returnedState =
//       url.searchParams.get(
//         "state"
//       );

//     const oauthError =
//       url.searchParams.get(
//         "error"
//       );

//     debug(
//       "OAUTH CALLBACK PARAMS",
//       {
//         hasCode:
//           Boolean(code),

//         hasState:
//           Boolean(
//             returnedState
//           ),

//         oauthError:
//           oauthError ||
//           null,

//         scope:
//           url.searchParams.get(
//             "scope"
//           ),

//         authuser:
//           url.searchParams.get(
//             "authuser"
//           ),

//         prompt:
//           url.searchParams.get(
//             "prompt"
//           ),
//       }
//     );

//     /* =====================================================
//        STATE COOKIE
//     ====================================================== */

//     const storedStateCookie =
//       request.cookies.get(
//         "google_business_oauth_state"
//       )?.value;

//     debug(
//       "OAUTH STATE COOKIE",
//       {
//         exists:
//           Boolean(
//             storedStateCookie
//           ),

//         length:
//           storedStateCookie
//             ?.length ||
//           0,
//       }
//     );

//     if (
//       oauthError
//     ) {
//       console.error(
//         "GOOGLE_BUSINESS_OAUTH_ERROR:",
//         oauthError
//       );

//       return NextResponse.redirect(
//         new URL(
//           `/dashboard?google_error=${encodeURIComponent(
//             oauthError
//           )}`,
//           request.url
//         )
//       );
//     }

//     if (
//       !returnedState ||
//       !storedStateCookie
//     ) {
//       console.error(
//         "GOOGLE_BUSINESS_OAUTH_STATE_MISSING"
//       );

//       return NextResponse.redirect(
//         new URL(
//           "/dashboard?google_error=state_missing",
//           request.url
//         )
//       );
//     }

//     /* =====================================================
//        DECODE STATE
//     ====================================================== */

//     let stateData;

//     try {
//       stateData =
//         JSON.parse(
//           Buffer.from(
//             storedStateCookie,
//             "base64url"
//           ).toString(
//             "utf8"
//           )
//         );

//       debug(
//         "STATE DECODED",
//         {
//           state:
//             stateData?.state ||
//             null,

//           businessId:
//             stateData?.businessId ||
//             null,
//         }
//       );
//     } catch (error) {
//       console.error(
//         "GOOGLE_BUSINESS_STATE_PARSE_ERROR:",
//         error
//       );

//       return NextResponse.redirect(
//         new URL(
//           "/dashboard?google_error=invalid_state",
//           request.url
//         )
//       );
//     }

//     /* =====================================================
//        VERIFY STATE
//     ====================================================== */

//     const stateMatches =
//       Boolean(
//         stateData?.state &&
//           stateData.state ===
//             returnedState
//       );

//     debug(
//       "STATE VERIFICATION",
//       {
//         stateMatches,
//       }
//     );

//     if (!stateMatches) {
//       console.error(
//         "GOOGLE_BUSINESS_OAUTH_STATE_MISMATCH"
//       );

//       return NextResponse.redirect(
//         new URL(
//           "/dashboard?google_error=state_mismatch",
//           request.url
//         )
//       );
//     }

//     /* =====================================================
//        BUSINESS ID
//     ====================================================== */

//     const businessId =
//       Number(
//         stateData.businessId
//       );

//     debug(
//       "BUSINESS ID FROM OAUTH STATE",
//       {
//         businessId,
//       }
//     );

//     if (
//       !Number.isInteger(
//         businessId
//       ) ||
//       businessId <= 0
//     ) {
//       console.error(
//         "INVALID_ACTIVE_BUSINESS_ID:",
//         stateData.businessId
//       );

//       return NextResponse.redirect(
//         new URL(
//           "/dashboard?google_error=business_not_selected",
//           request.url
//         )
//       );
//     }

//     if (!code) {
//       return NextResponse.redirect(
//         new URL(
//           "/dashboard?google_error=missing_code",
//           request.url
//         )
//       );
//     }

//     /* =====================================================
//        GOOGLE OAUTH CONFIG
//     ====================================================== */

//     const clientId =
//       process.env.GOOGLE_CLIENT_ID;

//     const clientSecret =
//       process.env.GOOGLE_CLIENT_SECRET;

//     const redirectUri =
//       process.env
//         .GOOGLE_BUSINESS_PROFILE_REDIRECT_URI;

//     debug(
//       "GOOGLE OAUTH CONFIG",
//       {
//         hasClientId:
//           Boolean(
//             clientId
//           ),

//         hasClientSecret:
//           Boolean(
//             clientSecret
//           ),

//         redirectUri:
//           redirectUri ||
//           null,
//       }
//     );

//     if (
//       !clientId ||
//       !clientSecret ||
//       !redirectUri
//     ) {
//       console.error(
//         "GOOGLE_BUSINESS_OAUTH_CONFIG_MISSING"
//       );

//       return NextResponse.redirect(
//         new URL(
//           "/dashboard?google_error=config",
//           request.url
//         )
//       );
//     }

//     /* =====================================================
//        EXCHANGE GOOGLE AUTHORIZATION CODE
//     ====================================================== */

//     debug(
//       "TOKEN EXCHANGE START"
//     );

//     const tokenResponse =
//       await fetch(
//         "https://oauth2.googleapis.com/token",
//         {
//           method: "POST",

//           headers: {
//             "Content-Type":
//               "application/x-www-form-urlencoded",
//           },

//           body:
//             new URLSearchParams({
//               code,

//               client_id:
//                 clientId,

//               client_secret:
//                 clientSecret,

//               redirect_uri:
//                 redirectUri,

//               grant_type:
//                 "authorization_code",
//             }).toString(),

//           cache:
//             "no-store",
//         }
//       );

//     const tokenData =
//       await tokenResponse
//         .json()
//         .catch(
//           () => null
//         );

//     debug(
//       "TOKEN EXCHANGE RESPONSE",
//       {
//         status:
//           tokenResponse.status,

//         ok:
//           tokenResponse.ok,

//         hasAccessToken:
//           Boolean(
//             tokenData?.access_token
//           ),

//         hasRefreshToken:
//           Boolean(
//             tokenData?.refresh_token
//           ),

//         tokenType:
//           tokenData?.token_type ||
//           null,

//         expiresIn:
//           tokenData?.expires_in ||
//           null,

//         scope:
//           tokenData?.scope ||
//           null,
//       }
//     );

//     if (
//       !tokenResponse.ok ||
//       !tokenData?.access_token
//     ) {
//       console.error(
//         "GOOGLE_TOKEN_EXCHANGE_ERROR:",
//         tokenData
//       );

//       return NextResponse.redirect(
//         new URL(
//           "/dashboard?google_error=token_exchange",
//           request.url
//         )
//       );
//     }

//     /* =====================================================
//        VERIFY BRANDSYNC BUSINESS OWNERSHIP
//     ====================================================== */

//     debug(
//       "BUSINESS OWNERSHIP CHECK START",
//       {
//         businessId,
//         userId:
//           session.user.id,
//       }
//     );

//     const [
//       business,
//     ] = await db
//       .select({
//         id:
//           businesses.id,

//         userId:
//           businesses.userId,

//         businessName:
//           businesses.businessName,
//       })
//       .from(
//         businesses
//       )
//       .where(
//         and(
//           eq(
//             businesses.id,
//             businessId
//           ),

//           eq(
//             businesses.userId,
//             session.user.id
//           )
//         )
//       )
//       .limit(1);

//     debug(
//       "BUSINESS OWNERSHIP RESULT",
//       {
//         found:
//           Boolean(
//             business
//           ),

//         business:
//           business ||
//           null,
//       }
//     );

//     if (!business) {
//       console.error(
//         "GOOGLE_BUSINESS_OWNERSHIP_CHECK_FAILED",
//         {
//           businessId,

//           userId:
//             session.user.id,
//         }
//       );

//       return NextResponse.redirect(
//         new URL(
//           "/dashboard?google_error=business_not_found",
//           request.url
//         )
//       );
//     }

//     /* =====================================================
//        GOOGLE USER INFO
//     ====================================================== */

//     const {
//       googleEmail,
//     } =
//       await getGoogleUserInfo(
//         tokenData.access_token
//       );

//     debug(
//       "GOOGLE ACCOUNT IDENTITY",
//       {
//         googleEmail,
//       }
//     );

//     /* =====================================================
//        CHECK BUSINESS PROFILE SCOPE
//     ====================================================== */

//     const scopes =
//       String(
//         tokenData.scope ||
//           ""
//       )
//         .split(/\s+/)
//         .filter(Boolean);

//     const hasBusinessScope =
//       scopes.includes(
//         BUSINESS_SCOPE
//       );

//     debug(
//       "BUSINESS PROFILE SCOPE",
//       {
//         hasBusinessScope,

//         scopes,
//       }
//     );

//     if (
//       !hasBusinessScope
//     ) {
//       console.error(
//         "GOOGLE_BUSINESS_SCOPE_MISSING",
//         {
//           scope:
//             tokenData.scope,
//         }
//       );

//       return NextResponse.redirect(
//         new URL(
//           "/dashboard?google_error=business_scope_missing",
//           request.url
//         )
//       );
//     }

//     /* =====================================================
//        TOKEN EXPIRY
//     ====================================================== */

//     const expiresAt =
//       tokenData.expires_in
//         ? new Date(
//             Date.now() +
//               Number(
//                 tokenData.expires_in
//               ) *
//                 1000
//           )
//         : null;

//     debug(
//       "TOKEN EXPIRY",
//       {
//         expiresAt,
//       }
//     );

//     /* =====================================================
//        EXISTING GOOGLE CONNECTION
//     ====================================================== */

//     debug(
//       "GOOGLE CONNECTION LOOKUP",
//       {
//         businessId:
//           business.id,
//       }
//     );

//     const [
//       existingConnection,
//     ] = await db
//       .select({
//         id:
//           googleBusinessConnections.id,

//         googleAccountId:
//           googleBusinessConnections
//             .googleAccountId,

//         googleEmail:
//           googleBusinessConnections
//             .googleEmail,

//         status:
//           googleBusinessConnections
//             .status,

//         connected:
//           googleBusinessConnections
//             .connected,
//       })
//       .from(
//         googleBusinessConnections
//       )
//       .where(
//         eq(
//           googleBusinessConnections.businessId,
//           business.id
//         )
//       )
//       .limit(1);

//     debug(
//       "EXISTING GOOGLE CONNECTION RESULT",
//       {
//         exists:
//           Boolean(
//             existingConnection
//           ),

//         connection:
//           existingConnection ||
//           null,
//       }
//     );

//     /* =====================================================
//        SAVE GOOGLE OAUTH CONNECTION
//     ====================================================== */

//     if (
//       existingConnection
//     ) {
//       debug(
//         "UPDATING GOOGLE CONNECTION"
//       );

//       await db
//         .update(
//           googleBusinessConnections
//         )
//         .set({
//           /*
//            * Don't overwrite the Business Profile
//            * account resource until discovery succeeds.
//            */
//           googleAccountId:
//             existingConnection
//               .googleAccountId,

//           googleEmail,

//           accessToken:
//             tokenData.access_token,

//           ...(tokenData.refresh_token
//             ? {
//                 refreshToken:
//                   tokenData.refresh_token,
//               }
//             : {}),

//           tokenType:
//             tokenData.token_type ||
//             "Bearer",

//           scope:
//             tokenData.scope ||
//             null,

//           expiresAt,

//           status:
//             "connected",

//           connected:
//             true,

//           updatedAt:
//             new Date(),
//         })
//         .where(
//           eq(
//             googleBusinessConnections.id,
//             existingConnection.id
//           )
//         );

//       debug(
//         "GOOGLE CONNECTION UPDATED"
//       );
//     } else {
//       debug(
//         "INSERTING GOOGLE CONNECTION"
//       );

//       await db
//         .insert(
//           googleBusinessConnections
//         )
//         .values({
//           businessId:
//             business.id,

//           /*
//            * Will be populated after Business Profile
//            * account discovery.
//            */
//           googleAccountId:
//             null,

//           googleEmail,

//           accessToken:
//             tokenData.access_token,

//           refreshToken:
//             tokenData.refresh_token ||
//             null,

//           tokenType:
//             tokenData.token_type ||
//             "Bearer",

//           scope:
//             tokenData.scope ||
//             null,

//           expiresAt,

//           status:
//             "connected",

//           connected:
//             true,
//         });

//       debug(
//         "GOOGLE CONNECTION INSERTED"
//       );
//     }

//     /* =====================================================
//        VERIFY DATABASE CONNECTION AFTER SAVE
//     ====================================================== */

//     const [
//       savedConnection,
//     ] = await db
//       .select({
//         businessId:
//           googleBusinessConnections.businessId,

//         googleAccountId:
//           googleBusinessConnections
//             .googleAccountId,

//         googleEmail:
//           googleBusinessConnections
//             .googleEmail,

//         status:
//           googleBusinessConnections
//             .status,

//         connected:
//           googleBusinessConnections
//             .connected,

//         scope:
//           googleBusinessConnections
//             .scope,

//         expiresAt:
//           googleBusinessConnections
//             .expiresAt,
//       })
//       .from(
//         googleBusinessConnections
//       )
//       .where(
//         eq(
//           googleBusinessConnections.businessId,
//           business.id
//         )
//       )
//       .limit(1);

//     debug(
//       "DATABASE GOOGLE CONNECTION AFTER SAVE",
//       {
//         savedConnection:
//           savedConnection ||
//           null,
//       }
//     );

//     /* =====================================================
//        BRANDSYNC LOCATIONS
//     ====================================================== */

//     debug(
//       "BRANDSYNC LOCATION QUERY START",
//       {
//         businessId:
//           business.id,
//       }
//     );

//     const brandSyncLocations =
//       await db
//         .select({
//           id:
//             locations.id,

//           businessId:
//             locations.businessId,

//           name:
//             locations.name,

//           googlePlaceId:
//             locations.googlePlaceId,

//           googleLocationId:
//             locations.googleLocationId,

//           googleAccountId:
//             locations.googleAccountId,

//           googleConnected:
//             locations.googleConnected,

//           googleReviewLink:
//             locations.googleReviewLink,
//         })
//         .from(
//           locations
//         )
//         .where(
//           eq(
//             locations.businessId,
//             business.id
//           )
//         );

//     debug(
//       "BRANDSYNC LOCATIONS RESULT",
//       {
//         count:
//           brandSyncLocations.length,

//         locations:
//           brandSyncLocations,
//       }
//     );

//     /* =====================================================
//        GOOGLE BUSINESS PROFILE LOCATION DISCOVERY
//     ====================================================== */

//     debug(
//       "STARTING GOOGLE LOCATION DISCOVERY",
//       {
//         businessId:
//           business.id,

//         googleEmail,

//         tokenScope:
//           tokenData.scope,

//         accountApi:
//           ACCOUNT_API_BASE,

//         businessInfoApi:
//           BUSINESS_INFO_API_BASE,
//       }
//     );

//     let googleLocations =
//       [];

//     try {
//       googleLocations =
//         await fetchGoogleBusinessLocations(
//           tokenData.access_token
//         );

//       debug(
//         "GOOGLE LOCATION DISCOVERY RETURNED",
//         {
//           count:
//             googleLocations.length,

//           locations:
//             googleLocations,
//         }
//       );
//     } catch (error) {
//       console.error(
//         "GOOGLE_LOCATION_DISCOVERY_ERROR",
//         safeError(
//           error
//         )
//       );

//       /*
//        * IMPORTANT:
//        * OAuth connection is valid, but location
//        * discovery failed.
//        */
//       const response =
//         NextResponse.redirect(
//           new URL(
//             "/dashboard?google_connected=1&google_location_sync=error",
//             request.url
//           )
//         );

//       response.cookies.set(
//         "google_business_oauth_state",
//         "",
//         {
//           httpOnly: true,

//           secure:
//             process.env.NODE_ENV ===
//             "production",

//           sameSite:
//             "lax",

//           path: "/",

//           maxAge: 0,
//         }
//       );

//       return response;
//     }

//     /* =====================================================
//        NO GOOGLE LOCATIONS
//     ====================================================== */

//     if (
//       googleLocations.length ===
//       0
//     ) {
//       console.warn(
//         "NO_GOOGLE_BUSINESS_LOCATIONS_FOUND",
//         {
//           businessId:
//             business.id,

//           googleEmail,

//           googleLocations,
//         }
//       );

//       const response =
//         NextResponse.redirect(
//           new URL(
//             "/dashboard?google_connected=1&google_location_sync=empty",
//             request.url
//           )
//         );

//       response.cookies.set(
//         "google_business_oauth_state",
//         "",
//         {
//           httpOnly: true,

//           secure:
//             process.env.NODE_ENV ===
//             "production",

//           sameSite:
//             "lax",

//           path: "/",

//           maxAge: 0,
//         }
//       );

//       return response;
//     }

//     /* =====================================================
//        SELECT GOOGLE LOCATION
//     ====================================================== */

//     /*
//      * As requested:
//      * Use the first returned Google location and
//      * apply it to every BrandSync location for this
//      * business.
//      */

//     const googleLocation =
//       googleLocations[0];

//     const googleAccountId =
//       googleLocation.accountId ||
//       null;

//     const googleLocationId =
//       googleLocation.id ||
//       null;

//     const googlePlaceId =
//       googleLocation.placeId ||
//       null;

//     debug(
//       "SELECTED GOOGLE LOCATION",
//       {
//         googleLocation,

//         googleAccountId,

//         googleLocationId,

//         googlePlaceId,
//       }
//     );

//     if (
//       !googleAccountId ||
//       !googleLocationId
//     ) {
//       console.error(
//         "GOOGLE_LOCATION_REQUIRED_DATA_MISSING",
//         {
//           googleLocation,

//           googleAccountId,

//           googleLocationId,

//           googlePlaceId,
//         }
//       );

//       const response =
//         NextResponse.redirect(
//           new URL(
//             "/dashboard?google_connected=1&google_location_sync=incomplete",
//             request.url
//           )
//         );

//       response.cookies.set(
//         "google_business_oauth_state",
//         "",
//         {
//           httpOnly: true,

//           secure:
//             process.env.NODE_ENV ===
//             "production",

//           sameSite:
//             "lax",

//           path: "/",

//           maxAge: 0,
//         }
//       );

//       return response;
//     }

//     /* =====================================================
//        UPDATE ALL BRANDSYNC LOCATIONS
//     ====================================================== */

//     debug(
//       "UPDATING ALL BRANDSYNC LOCATIONS",
//       {
//         businessId:
//           business.id,

//         locationCount:
//           brandSyncLocations.length,

//         googleAccountId,

//         googleLocationId,

//         googlePlaceId,
//       }
//     );

//     const updatedLocations =
//       await db
//         .update(
//           locations
//         )
//         .set({
//           googleAccountId,

//           googleLocationId,

//           googleConnected:
//             true,

//           ...(googlePlaceId
//             ? {
//                 googlePlaceId,
//               }
//             : {}),

//           ...(googleLocation.mapsUrl
//             ? {
//                 googleReviewLink:
//                   googleLocation.mapsUrl,
//               }
//             : {}),
//         })
//         .where(
//           eq(
//             locations.businessId,
//             business.id
//           )
//         )
//         .returning({
//           id:
//             locations.id,

//           businessId:
//             locations.businessId,

//           name:
//             locations.name,

//           googleAccountId:
//             locations.googleAccountId,

//           googleLocationId:
//             locations.googleLocationId,

//           googlePlaceId:
//             locations.googlePlaceId,

//           googleConnected:
//             locations.googleConnected,
//         });

//     debug(
//       "BRANDSYNC LOCATION UPDATE RESULT",
//       {
//         updatedCount:
//           updatedLocations.length,

//         updatedLocations,
//       }
//     );

//     /* =====================================================
//        UPDATE GOOGLE BUSINESS CONNECTION
//     ====================================================== */

//     debug(
//       "UPDATING GOOGLE CONNECTION ACCOUNT ID",
//       {
//         businessId:
//           business.id,

//         googleAccountId,
//       }
//     );

//     const updatedConnections =
//       await db
//         .update(
//           googleBusinessConnections
//         )
//         .set({
//           /*
//            * This is the Business Profile account
//            * resource, e.g. accounts/123456789.
//            */
//           googleAccountId,

//           updatedAt:
//             new Date(),
//         })
//         .where(
//           eq(
//             googleBusinessConnections.businessId,
//             business.id
//           )
//         )
//         .returning({
//           businessId:
//             googleBusinessConnections
//               .businessId,

//           googleAccountId:
//             googleBusinessConnections
//               .googleAccountId,

//           googleEmail:
//             googleBusinessConnections
//               .googleEmail,

//           connected:
//             googleBusinessConnections
//               .connected,

//           status:
//             googleBusinessConnections
//               .status,
//         });

//     debug(
//       "GOOGLE CONNECTION UPDATE RESULT",
//       {
//         updatedConnections,
//       }
//     );

//     /* =====================================================
//        FINAL DATABASE VERIFICATION
//     ====================================================== */

//     debug(
//       "FINAL DATABASE VERIFICATION START",
//       {
//         businessId:
//           business.id,
//       }
//     );

//     const finalLocations =
//       await db
//         .select({
//           id:
//             locations.id,

//           businessId:
//             locations.businessId,

//           name:
//             locations.name,

//           googleAccountId:
//             locations.googleAccountId,

//           googleLocationId:
//             locations.googleLocationId,

//           googlePlaceId:
//             locations.googlePlaceId,

//           googleConnected:
//             locations.googleConnected,

//           googleReviewLink:
//             locations.googleReviewLink,
//         })
//         .from(
//           locations
//         )
//         .where(
//           eq(
//             locations.businessId,
//             business.id
//           )
//         );

//     const [
//       finalConnection,
//     ] = await db
//       .select({
//         businessId:
//           googleBusinessConnections
//             .businessId,

//         googleAccountId:
//           googleBusinessConnections
//             .googleAccountId,

//         googleEmail:
//           googleBusinessConnections
//             .googleEmail,

//         status:
//           googleBusinessConnections
//             .status,

//         connected:
//           googleBusinessConnections
//             .connected,
//       })
//       .from(
//         googleBusinessConnections
//       )
//       .where(
//         eq(
//           googleBusinessConnections.businessId,
//           business.id
//         )
//       )
//       .limit(1);

//     debug(
//       "FINAL DATABASE VERIFICATION RESULT",
//       {
//         businessId:
//           business.id,

//         googleConnection:
//           finalConnection ||
//           null,

//         locations:
//           finalLocations,

//         expected: {
//           googleAccountId,
//           googleLocationId,
//           googlePlaceId,
//           googleConnected:
//             true,
//         },
//       }
//     );

//     debug(
//       "================ GOOGLE CALLBACK SUCCESS ================"
//     );

//     /* =====================================================
//        SUCCESS REDIRECT
//     ====================================================== */

//     const response =
//       NextResponse.redirect(
//         new URL(
//           "/dashboard?google_connected=1",
//           request.url
//         )
//       );

//     response.cookies.set(
//       "google_business_oauth_state",
//       "",
//       {
//         httpOnly: true,

//         secure:
//           process.env.NODE_ENV ===
//           "production",

//         sameSite:
//           "lax",

//         path: "/",

//         maxAge: 0,
//       }
//     );

//     return response;
//   } catch (error) {
//     console.error(
//       "================ GOOGLE CALLBACK FATAL ERROR ================"
//     );

//     console.error(
//       "GOOGLE_BUSINESS_CALLBACK_ERROR",
//       safeError(
//         error
//       )
//     );

//     console.error(
//       "FULL_ERROR_OBJECT",
//       error
//     );

//     return NextResponse.redirect(
//       new URL(
//         "/dashboard?google_error=callback",
//         request.url
//       )
//     );
//   }
// }



import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import {
  businesses,
  googleBusinessConnections,
} from "@/db/schema";
import {
  and,
  eq,
} from "drizzle-orm";

export const dynamic =
  "force-dynamic";

export const runtime =
  "nodejs";

/* =========================================================
   GOOGLE BUSINESS PROFILE API
========================================================= */

const ACCOUNT_API_BASE =
  "https://mybusinessaccountmanagement.googleapis.com/v1";

const BUSINESS_INFO_API_BASE =
  "https://mybusinessbusinessinformation.googleapis.com/v1";

const BUSINESS_SCOPE =
  "https://www.googleapis.com/auth/business.manage";

/*
 * This is a Google Business Profile API read mask.
 *
 * Important:
 * This refers to Google's API "location" resource.
 * It does NOT refer to your deleted database locations table.
 */
const GOOGLE_LOCATION_READ_MASK = [
  "name",
  "title",
  "storefrontAddress",
  "phoneNumbers",
  "websiteUri",
  "metadata",
].join(",");

/* =========================================================
   DEBUG HELPERS
========================================================= */

function debug(
  label,
  data = {}
) {
  console.log(
    `[GOOGLE DEBUG] ${label}`,
    data
  );
}

function safeError(
  error
) {
  return {
    message:
      error?.message ||
      null,

    status:
      error?.status ||
      null,

    api:
      error?.api ||
      null,

    url:
      error?.url ||
      null,

    google:
      error?.google ||
      null,
  };
}

/* =========================================================
   GOOGLE GET
========================================================= */

async function googleGet(
  url,
  accessToken,
  stage
) {
  debug(
    "GOOGLE API REQUEST",
    {
      stage,
      url,
    }
  );

  const startedAt =
    Date.now();

  let response;

  try {
    response =
      await fetch(url, {
        method: "GET",

        headers: {
          Authorization:
            `Bearer ${accessToken}`,

          Accept:
            "application/json",
        },

        cache:
          "no-store",
      });
  } catch (error) {
    error.api =
      stage;

    error.url =
      url;

    throw error;
  }

  const elapsedMs =
    Date.now() -
    startedAt;

  const rawText =
    await response
      .text()
      .catch(() => "");

  let data = null;

  try {
    data = rawText
      ? JSON.parse(
          rawText
        )
      : null;
  } catch {
    data = {
      raw: rawText,
    };
  }

  debug(
    "GOOGLE API RESPONSE",
    {
      stage,

      status:
        response.status,

      ok:
        response.ok,

      elapsedMs,

      data,
    }
  );

  return {
    response,
    data,
  };
}

/* =========================================================
   GOOGLE BUSINESS PROFILE ACCOUNTS
========================================================= */

async function fetchGoogleAccounts(
  accessToken
) {
  const stage =
    "ACCOUNT_MANAGEMENT";

  const accounts = [];

  let pageToken =
    "";

  debug(
    "ACCOUNT DISCOVERY START"
  );

  for (
    let page = 0;
    page < 20;
    page++
  ) {
    const params =
      new URLSearchParams({
        pageSize: "100",
      });

    if (pageToken) {
      params.set(
        "pageToken",
        pageToken
      );
    }

    const url =
      `${ACCOUNT_API_BASE}/accounts?${params.toString()}`;

    const {
      response,
      data,
    } =
      await googleGet(
        url,
        accessToken,
        stage
      );

    if (!response.ok) {
      const error =
        new Error(
          data?.error?.message ||
            `Google Account Management API returned ${response.status}.`
        );

      error.status =
        response.status;

      error.google =
        data;

      error.api =
        stage;

      error.url =
        url;

      debug(
        "ACCOUNT DISCOVERY FAILED",
        safeError(
          error
        )
      );

      throw error;
    }

    const returnedAccounts =
      Array.isArray(
        data?.accounts
      )
        ? data.accounts
        : [];

    debug(
      "ACCOUNT PAGE RECEIVED",
      {
        page,

        count:
          returnedAccounts.length,

        nextPageToken:
          Boolean(
            data?.nextPageToken
          ),
      }
    );

    accounts.push(
      ...returnedAccounts
    );

    pageToken =
      data?.nextPageToken ||
      "";

    if (!pageToken) {
      break;
    }
  }

  debug(
    "ACCOUNT DISCOVERY COMPLETE",
    {
      count:
        accounts.length,

      accounts:
        accounts.map(
          (account) => ({
            name:
              account?.name ||
              null,

            accountName:
              account?.accountName ||
              null,

            type:
              account?.type ||
              null,

            role:
              account?.role ||
              null,
          })
        ),
    }
  );

  return accounts;
}

/* =========================================================
   GOOGLE BUSINESS PROFILE LISTINGS

   These are Google's locations. They are NOT stored
   in your database.
========================================================= */

async function fetchGoogleLocationsForAccount(
  account,
  accessToken
) {
  const stage =
    "BUSINESS_INFORMATION";

  const results = [];

  const accountName =
    account?.name;

  debug(
    "GOOGLE LISTINGS DISCOVERY FOR ACCOUNT",
    {
      accountName:
        accountName ||
        null,
    }
  );

  if (!accountName) {
    debug(
      "ACCOUNT HAS NO RESOURCE NAME",
      {
        account,
      }
    );

    return results;
  }

  let pageToken =
    "";

  for (
    let page = 0;
    page < 50;
    page++
  ) {
    const params =
      new URLSearchParams({
        readMask:
          GOOGLE_LOCATION_READ_MASK,

        pageSize:
          "100",
      });

    if (pageToken) {
      params.set(
        "pageToken",
        pageToken
      );
    }

    const url =
      `${BUSINESS_INFO_API_BASE}/${accountName}/locations?${params.toString()}`;

    const {
      response,
      data,
    } =
      await googleGet(
        url,
        accessToken,
        stage
      );

    if (!response.ok) {
      const error =
        new Error(
          data?.error?.message ||
            `Google Business Information API returned ${response.status}.`
        );

      error.status =
        response.status;

      error.google =
        data;

      error.api =
        stage;

      error.url =
        url;

      debug(
        "GOOGLE LISTING DISCOVERY FAILED",
        safeError(
          error
        )
      );

      throw error;
    }

    const returnedLocations =
      Array.isArray(
        data?.locations
      )
        ? data.locations
        : [];

    debug(
      "GOOGLE LISTING PAGE RECEIVED",
      {
        accountName,

        page,

        count:
          returnedLocations.length,

        nextPageToken:
          Boolean(
            data?.nextPageToken
          ),

        listings:
          returnedLocations.map(
            (location) => ({
              name:
                location?.name ||
                null,

              title:
                location?.title ||
                null,

              placeId:
                location?.metadata
                  ?.placeId ||
                null,

              mapsUri:
                location?.metadata
                  ?.mapsUri ||
                null,
            })
          ),
      }
    );

    results.push(
      ...returnedLocations.map(
        (location) => ({
          accountId:
            account?.name ||
            null,

          accountName:
            account?.accountName ||
            null,

          resourceName:
            location?.name ||
            null,

          title:
            location?.title ||
            "",

          placeId:
            location?.metadata
              ?.placeId ||
            null,

          mapsUrl:
            location?.metadata
              ?.mapsUri ||
            null,

          storefrontAddress:
            location?.storefrontAddress ||
            null,

          phoneNumbers:
            location?.phoneNumbers ||
            null,

          websiteUri:
            location?.websiteUri ||
            null,
        })
      )
    );

    pageToken =
      data?.nextPageToken ||
      "";

    if (!pageToken) {
      break;
    }
  }

  debug(
    "GOOGLE LISTING DISCOVERY ACCOUNT COMPLETE",
    {
      accountName,

      count:
        results.length,
    }
  );

  return results;
}

/* =========================================================
   GET ALL GOOGLE LISTINGS
========================================================= */

async function fetchGoogleBusinessListings(
  accessToken
) {
  debug(
    "GOOGLE BUSINESS LISTING DISCOVERY START"
  );

  const accounts =
    await fetchGoogleAccounts(
      accessToken
    );

  debug(
    "GOOGLE BUSINESS ACCOUNTS FOUND",
    {
      count:
        accounts.length,

      accounts:
        accounts.map(
          (account) => ({
            name:
              account?.name ||
              null,

            accountName:
              account?.accountName ||
              null,
          })
        ),
    }
  );

  const allListings =
    [];

  for (
    const account of accounts
  ) {
    const accountListings =
      await fetchGoogleLocationsForAccount(
        account,
        accessToken
      );

    allListings.push(
      ...accountListings
    );
  }

  /*
   * Deduplicate Google's resource names.
   */
  const unique =
    new Map();

  for (
    const listing of allListings
  ) {
    const key =
      listing?.resourceName ||
      listing?.placeId ||
      `${listing?.accountId}:${listing?.title}`;

    if (key) {
      unique.set(
        key,
        listing
      );
    }
  }

  const result =
    Array.from(
      unique.values()
    );

  debug(
    "GOOGLE BUSINESS LISTING DISCOVERY COMPLETE",
    {
      totalBeforeDedup:
        allListings.length,

      totalAfterDedup:
        result.length,

      listings:
        result,
    }
  );

  return result;
}

/* =========================================================
   GOOGLE USER INFO
========================================================= */

async function getGoogleUserInfo(
  accessToken
) {
  debug(
    "GOOGLE USERINFO START"
  );

  try {
    const response =
      await fetch(
        "https://openidconnect.googleapis.com/v1/userinfo",
        {
          method: "GET",

          headers: {
            Authorization:
              `Bearer ${accessToken}`,
          },

          cache:
            "no-store",
        }
      );

    const data =
      await response
        .json()
        .catch(
          () => null
        );

    debug(
      "GOOGLE USERINFO RESPONSE",
      {
        status:
          response.status,

        ok:
          response.ok,

        email:
          data?.email ||
          null,

        sub:
          data?.sub ||
          null,
      }
    );

    if (!response.ok) {
      return {
        googleEmail:
          null,

        googleSub:
          null,
      };
    }

    return {
      googleEmail:
        data?.email ||
        null,

      googleSub:
        data?.sub ||
        null,
    };
  } catch (error) {
    console.error(
      "GOOGLE_USERINFO_ERROR:",
      error
    );

    return {
      googleEmail:
        null,

      googleSub:
        null,
    };
  }
}

/* =========================================================
   BUILD GOOGLE REVIEW URL
========================================================= */

function buildGoogleReviewUrl(
  placeId
) {
  if (!placeId) {
    return null;
  }

  return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(
    placeId
  )}`;
}

/* =========================================================
   CALLBACK
========================================================= */

export async function GET(
  request
) {
  try {
    debug(
      "================ GOOGLE CALLBACK START ================"
    );

    /* =====================================================
       1. BRANDSYNC AUTH
    ====================================================== */

    const session =
      await auth();

    debug(
      "BRANDSYNC SESSION",
      {
        authenticated:
          Boolean(
            session?.user?.id
          ),

        userId:
          session?.user?.id ||
          null,

        email:
          session?.user?.email ||
          null,
      }
    );

    if (
      !session?.user?.id
    ) {
      return NextResponse.redirect(
        new URL(
          "/?google_error=unauthorized",
          request.url
        )
      );
    }

    /* =====================================================
       2. OAUTH PARAMS
    ====================================================== */

    const url =
      new URL(request.url);

    const code =
      url.searchParams.get(
        "code"
      );

    const returnedState =
      url.searchParams.get(
        "state"
      );

    const oauthError =
      url.searchParams.get(
        "error"
      );

    debug(
      "OAUTH CALLBACK PARAMS",
      {
        hasCode:
          Boolean(code),

        hasState:
          Boolean(
            returnedState
          ),

        oauthError:
          oauthError ||
          null,

        scope:
          url.searchParams.get(
            "scope"
          ),

        authuser:
          url.searchParams.get(
            "authuser"
          ),

        prompt:
          url.searchParams.get(
            "prompt"
          ),
      }
    );

    /* =====================================================
       3. STATE COOKIE
    ====================================================== */

    const storedStateCookie =
      request.cookies.get(
        "google_business_oauth_state"
      )?.value;

    debug(
      "OAUTH STATE COOKIE",
      {
        exists:
          Boolean(
            storedStateCookie
          ),

        length:
          storedStateCookie
            ?.length ||
          0,
      }
    );

    if (
      oauthError
    ) {
      console.error(
        "GOOGLE_BUSINESS_OAUTH_ERROR:",
        oauthError
      );

      return NextResponse.redirect(
        new URL(
          `/dashboard?google_error=${encodeURIComponent(
            oauthError
          )}`,
          request.url
        )
      );
    }

    if (
      !returnedState ||
      !storedStateCookie
    ) {
      console.error(
        "GOOGLE_BUSINESS_OAUTH_STATE_MISSING"
      );

      return NextResponse.redirect(
        new URL(
          "/dashboard?google_error=state_missing",
          request.url
        )
      );
    }

    /* =====================================================
       4. DECODE STATE
    ====================================================== */

    let stateData;

    try {
      stateData =
        JSON.parse(
          Buffer.from(
            storedStateCookie,
            "base64url"
          ).toString(
            "utf8"
          )
        );

      debug(
        "STATE DECODED",
        {
          state:
            stateData?.state ||
            null,

          businessId:
            stateData?.businessId ||
            null,
        }
      );
    } catch (error) {
      console.error(
        "GOOGLE_BUSINESS_STATE_PARSE_ERROR:",
        error
      );

      return NextResponse.redirect(
        new URL(
          "/dashboard?google_error=invalid_state",
          request.url
        )
      );
    }

    /* =====================================================
       5. VERIFY STATE
    ====================================================== */

    const stateMatches =
      Boolean(
        stateData?.state &&
          stateData.state ===
            returnedState
      );

    debug(
      "STATE VERIFICATION",
      {
        stateMatches,
      }
    );

    if (!stateMatches) {
      console.error(
        "GOOGLE_BUSINESS_OAUTH_STATE_MISMATCH"
      );

      return NextResponse.redirect(
        new URL(
          "/dashboard?google_error=state_mismatch",
          request.url
        )
      );
    }

    /* =====================================================
       6. BUSINESS ID
    ====================================================== */

    const businessId =
      Number(
        stateData.businessId
      );

    debug(
      "BUSINESS ID FROM OAUTH STATE",
      {
        businessId,
      }
    );

    if (
      !Number.isInteger(
        businessId
      ) ||
      businessId <= 0
    ) {
      console.error(
        "INVALID_ACTIVE_BUSINESS_ID:",
        stateData.businessId
      );

      return NextResponse.redirect(
        new URL(
          "/dashboard?google_error=business_not_selected",
          request.url
        )
      );
    }

    if (!code) {
      return NextResponse.redirect(
        new URL(
          "/dashboard?google_error=missing_code",
          request.url
        )
      );
    }

    /* =====================================================
       7. GOOGLE OAUTH CONFIG
    ====================================================== */

    const clientId =
      process.env.GOOGLE_CLIENT_ID;

    const clientSecret =
      process.env.GOOGLE_CLIENT_SECRET;

    const redirectUri =
      process.env
        .GOOGLE_BUSINESS_PROFILE_REDIRECT_URI;

    debug(
      "GOOGLE OAUTH CONFIG",
      {
        hasClientId:
          Boolean(
            clientId
          ),

        hasClientSecret:
          Boolean(
            clientSecret
          ),

        redirectUri:
          redirectUri ||
          null,
      }
    );

    if (
      !clientId ||
      !clientSecret ||
      !redirectUri
    ) {
      console.error(
        "GOOGLE_BUSINESS_OAUTH_CONFIG_MISSING"
      );

      return NextResponse.redirect(
        new URL(
          "/dashboard?google_error=config",
          request.url
        )
      );
    }

    /* =====================================================
       8. TOKEN EXCHANGE
    ====================================================== */

    debug(
      "TOKEN EXCHANGE START"
    );

    const tokenResponse =
      await fetch(
        "https://oauth2.googleapis.com/token",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/x-www-form-urlencoded",
          },

          body:
            new URLSearchParams({
              code,

              client_id:
                clientId,

              client_secret:
                clientSecret,

              redirect_uri:
                redirectUri,

              grant_type:
                "authorization_code",
            }).toString(),

          cache:
            "no-store",
        }
      );

    const tokenData =
      await tokenResponse
        .json()
        .catch(
          () => null
        );

    debug(
      "TOKEN EXCHANGE RESPONSE",
      {
        status:
          tokenResponse.status,

        ok:
          tokenResponse.ok,

        hasAccessToken:
          Boolean(
            tokenData?.access_token
          ),

        hasRefreshToken:
          Boolean(
            tokenData?.refresh_token
          ),

        tokenType:
          tokenData?.token_type ||
          null,

        expiresIn:
          tokenData?.expires_in ||
          null,

        scope:
          tokenData?.scope ||
          null,
      }
    );

    if (
      !tokenResponse.ok ||
      !tokenData?.access_token
    ) {
      console.error(
        "GOOGLE_TOKEN_EXCHANGE_ERROR:",
        tokenData
      );

      return NextResponse.redirect(
        new URL(
          "/dashboard?google_error=token_exchange",
          request.url
        )
      );
    }

    /* =====================================================
       9. VERIFY BRANDSYNC BUSINESS OWNERSHIP
    ====================================================== */

    debug(
      "BUSINESS OWNERSHIP CHECK START",
      {
        businessId,

        userId:
          session.user.id,
      }
    );

    const [
      business,
    ] = await db
      .select({
        id:
          businesses.id,

        userId:
          businesses.userId,

        businessName:
          businesses.businessName,

        googlePlaceId:
          businesses.googlePlaceId,

        googleMapsUrl:
          businesses.googleMapsUrl,

        googleReviewUrl:
          businesses.googleReviewUrl,
      })
      .from(
        businesses
      )
      .where(
        and(
          eq(
            businesses.id,
            businessId
          ),

          eq(
            businesses.userId,
            session.user.id
          )
        )
      )
      .limit(1);

    debug(
      "BUSINESS OWNERSHIP RESULT",
      {
        found:
          Boolean(
            business
          ),

        business:
          business ||
          null,
      }
    );

    if (!business) {
      console.error(
        "GOOGLE_BUSINESS_OWNERSHIP_CHECK_FAILED",
        {
          businessId,

          userId:
            session.user.id,
        }
      );

      return NextResponse.redirect(
        new URL(
          "/dashboard?google_error=business_not_found",
          request.url
        )
      );
    }

    /* =====================================================
       10. GOOGLE USER INFO
    ====================================================== */

    const {
      googleEmail,
      googleSub,
    } =
      await getGoogleUserInfo(
        tokenData.access_token
      );

    debug(
      "GOOGLE ACCOUNT IDENTITY",
      {
        googleEmail,
        googleSub,
      }
    );

    /* =====================================================
       11. BUSINESS PROFILE SCOPE
    ====================================================== */

    const scopes =
      String(
        tokenData.scope ||
          ""
      )
        .split(/\s+/)
        .filter(Boolean);

    const hasBusinessScope =
      scopes.includes(
        BUSINESS_SCOPE
      );

    debug(
      "BUSINESS PROFILE SCOPE",
      {
        hasBusinessScope,

        scopes,
      }
    );

    if (
      !hasBusinessScope
    ) {
      console.error(
        "GOOGLE_BUSINESS_SCOPE_MISSING",
        {
          scope:
            tokenData.scope,
        }
      );

      return NextResponse.redirect(
        new URL(
          "/dashboard?google_error=business_scope_missing",
          request.url
        )
      );
    }

    /* =====================================================
       12. TOKEN EXPIRY
    ====================================================== */

    const expiresAt =
      tokenData.expires_in
        ? new Date(
            Date.now() +
              Number(
                tokenData.expires_in
              ) *
                1000
          )
        : null;

    debug(
      "TOKEN EXPIRY",
      {
        expiresAt,
      }
    );

    /* =====================================================
       13. EXISTING GOOGLE CONNECTION
    ====================================================== */

    debug(
      "GOOGLE CONNECTION LOOKUP",
      {
        businessId:
          business.id,
      }
    );

    const [
      existingConnection,
    ] = await db
      .select({
        id:
          googleBusinessConnections.id,

        googleAccountId:
          googleBusinessConnections
            .googleAccountId,

        googleEmail:
          googleBusinessConnections
            .googleEmail,

        status:
          googleBusinessConnections
            .status,

        connected:
          googleBusinessConnections
            .connected,
      })
      .from(
        googleBusinessConnections
      )
      .where(
        eq(
          googleBusinessConnections.businessId,
          business.id
        )
      )
      .limit(1);

    debug(
      "EXISTING GOOGLE CONNECTION RESULT",
      {
        exists:
          Boolean(
            existingConnection
          ),

        connection:
          existingConnection ||
          null,
      }
    );

    /* =====================================================
       14. SAVE GOOGLE OAUTH CONNECTION
    ====================================================== */

    if (
      existingConnection
    ) {
      debug(
        "UPDATING GOOGLE CONNECTION"
      );

      await db
        .update(
          googleBusinessConnections
        )
        .set({
          googleEmail,

          accessToken:
            tokenData.access_token,

          ...(tokenData.refresh_token
            ? {
                refreshToken:
                  tokenData.refresh_token,
              }
            : {}),

          tokenType:
            tokenData.token_type ||
            "Bearer",

          scope:
            tokenData.scope ||
            null,

          expiresAt,

          status:
            "connected",

          connected:
            true,

          updatedAt:
            new Date(),
        })
        .where(
          eq(
            googleBusinessConnections.id,
            existingConnection.id
          )
        );

      debug(
        "GOOGLE CONNECTION UPDATED"
      );
    } else {
      debug(
        "INSERTING GOOGLE CONNECTION"
      );

      await db
        .insert(
          googleBusinessConnections
        )
        .values({
          businessId:
            business.id,

          googleAccountId:
            null,

          googleEmail,

          accessToken:
            tokenData.access_token,

          refreshToken:
            tokenData.refresh_token ||
            null,

          tokenType:
            tokenData.token_type ||
            "Bearer",

          scope:
            tokenData.scope ||
            null,

          expiresAt,

          status:
            "connected",

          connected:
            true,
        });

      debug(
        "GOOGLE CONNECTION INSERTED"
      );
    }

    /* =====================================================
       15. GOOGLE BUSINESS LISTING DISCOVERY
       
       Google API only.
       No BrandSync locations table.
    ====================================================== */

    debug(
      "STARTING GOOGLE BUSINESS LISTING DISCOVERY",
      {
        businessId:
          business.id,

        googleEmail,

        tokenScope:
          tokenData.scope,

        accountApi:
          ACCOUNT_API_BASE,

        businessInfoApi:
          BUSINESS_INFO_API_BASE,
      }
    );

    let googleListings =
      [];

    try {
      googleListings =
        await fetchGoogleBusinessListings(
          tokenData.access_token
        );

      debug(
        "GOOGLE BUSINESS LISTING DISCOVERY RETURNED",
        {
          count:
            googleListings.length,

          listings:
            googleListings,
        }
      );
    } catch (error) {
      console.error(
        "GOOGLE_BUSINESS_LISTING_DISCOVERY_ERROR",
        safeError(
          error
        )
      );

      /*
       * OAuth connection is valid,
       * but Google listing discovery failed.
       */
      const response =
        NextResponse.redirect(
          new URL(
            "/dashboard?google_connected=1&google_listing_sync=error",
            request.url
          )
        );

      response.cookies.set(
        "google_business_oauth_state",
        "",
        {
          httpOnly: true,

          secure:
            process.env.NODE_ENV ===
            "production",

          sameSite:
            "lax",

          path: "/",

          maxAge: 0,
        }
      );

      return response;
    }

    /* =====================================================
       16. NO GOOGLE LISTINGS
    ====================================================== */

    if (
      googleListings.length ===
      0
    ) {
      console.warn(
        "NO_GOOGLE_BUSINESS_LISTINGS_FOUND",
        {
          businessId:
            business.id,

          googleEmail,
        }
      );

      const response =
        NextResponse.redirect(
          new URL(
            "/dashboard?google_connected=1&google_listing_sync=empty",
            request.url
          )
        );

      response.cookies.set(
        "google_business_oauth_state",
        "",
        {
          httpOnly: true,

          secure:
            process.env.NODE_ENV ===
            "production",

          sameSite:
            "lax",

          path: "/",

          maxAge: 0,
        }
      );

      return response;
    }

    /* =====================================================
       17. SELECT GOOGLE LISTING
       
       For now, use first returned listing.
       
       Later you can improve this to compare:
       businessName + address + city + state.
    ====================================================== */

    const googleListing =
      googleListings[0];

    const googleAccountId =
      googleListing.accountId ||
      null;

    const googleLocationId =
      googleListing.resourceName ||
      null;

    const googlePlaceId =
      googleListing.placeId ||
      null;

    const googleMapsUrl =
      googleListing.mapsUrl ||
      null;

    debug(
      "SELECTED GOOGLE LISTING",
      {
        googleListing,

        googleAccountId,

        googleLocationId,

        googlePlaceId,

        googleMapsUrl,
      }
    );

    if (
      !googleAccountId ||
      !googleLocationId
    ) {
      console.error(
        "GOOGLE_LISTING_REQUIRED_DATA_MISSING",
        {
          googleListing,

          googleAccountId,

          googleLocationId,

          googlePlaceId,
        }
      );

      const response =
        NextResponse.redirect(
          new URL(
            "/dashboard?google_connected=1&google_listing_sync=incomplete",
            request.url
          )
        );

      response.cookies.set(
        "google_business_oauth_state",
        "",
        {
          httpOnly: true,

          secure:
            process.env.NODE_ENV ===
            "production",

          sameSite:
            "lax",

          path: "/",

          maxAge: 0,
        }
      );

      return response;
    }

    /* =====================================================
       18. BUILD GOOGLE REVIEW URL
    ====================================================== */

    const googleReviewUrl =
      buildGoogleReviewUrl(
        googlePlaceId
      );

    /* =====================================================
       19. SAVE GOOGLE DATA DIRECTLY TO BUSINESS
       
       This replaces ALL old BrandSync locations updates.
    ====================================================== */

    await db
      .update(
        businesses
      )
      .set({
        googlePlaceId,

        googleMapsUrl:
          googleMapsUrl ||
          business.googleMapsUrl ||
          null,

        ...(googleReviewUrl
          ? {
              googleReviewUrl,
            }
          : {}),

        isVerified:
          true,

        updatedAt:
          new Date(),
      })
      .where(
        eq(
          businesses.id,
          business.id
        )
      );

    debug(
      "BUSINESS GOOGLE DATA SAVED",
      {
        businessId:
          business.id,

        googlePlaceId,

        googleMapsUrl,

        googleReviewUrl,

        isVerified:
          true,
      }
    );

    /* =====================================================
       20. UPDATE GOOGLE CONNECTION ACCOUNT ID
    ====================================================== */

    await db
      .update(
        googleBusinessConnections
      )
      .set({
        googleAccountId,

        //added by aditya salokhe for review sync and review reply
        googleLocationId,

        updatedAt:
          new Date(),
      })
      .where(
        eq(
          googleBusinessConnections.businessId,
          business.id
        )
      );

    debug(
      "GOOGLE CONNECTION ACCOUNT ID SAVED",
      {
        businessId:
          business.id,

        googleAccountId,
      }
    );

    /* =====================================================
       21. FINAL BUSINESS VERIFICATION
    ====================================================== */

    const [
      finalBusiness,
    ] = await db
      .select({
        id:
          businesses.id,

        businessName:
          businesses.businessName,

        googlePlaceId:
          businesses.googlePlaceId,

        googleMapsUrl:
          businesses.googleMapsUrl,

        googleReviewUrl:
          businesses.googleReviewUrl,

        isVerified:
          businesses.isVerified,
      })
      .from(
        businesses
      )
      .where(
        eq(
          businesses.id,
          business.id
        )
      )
      .limit(1);

    /* =====================================================
       22. FINAL CONNECTION VERIFICATION
    ====================================================== */

    const [
      finalConnection,
    ] = await db
      .select({
        businessId:
          googleBusinessConnections.businessId,

        googleAccountId:
          googleBusinessConnections
            .googleAccountId,

        googleEmail:
          googleBusinessConnections
            .googleEmail,

        status:
          googleBusinessConnections
            .status,

        connected:
          googleBusinessConnections
            .connected,

        expiresAt:
          googleBusinessConnections
            .expiresAt,
      })
      .from(
        googleBusinessConnections
      )
      .where(
        eq(
          googleBusinessConnections.businessId,
          business.id
        )
      )
      .limit(1);

    debug(
      "FINAL DATABASE VERIFICATION RESULT",
      {
        business:
          finalBusiness ||
          null,

        googleConnection:
          finalConnection ||
          null,

        expected: {
          googleAccountId,

          googleLocationId,

          googlePlaceId,

          googleMapsUrl,

          googleReviewUrl,

          googleConnected:
            true,
        },
      }
    );

    debug(
      "================ GOOGLE CALLBACK SUCCESS ================"
    );

    /* =====================================================
       23. SUCCESS REDIRECT
    ====================================================== */

    const response =
      NextResponse.redirect(
        new URL(
          "/dashboard?google_connected=1",
          request.url
        )
      );

    response.cookies.set(
      "google_business_oauth_state",
      "",
      {
        httpOnly: true,

        secure:
          process.env.NODE_ENV ===
          "production",

        sameSite:
          "lax",

        path: "/",

        maxAge: 0,
      }
    );

    return response;
  } catch (error) {
    console.error(
      "================ GOOGLE CALLBACK FATAL ERROR ================"
    );

    console.error(
      "GOOGLE_BUSINESS_CALLBACK_ERROR",
      safeError(
        error
      )
    );

    console.error(
      "FULL_ERROR_OBJECT",
      error
    );

    return NextResponse.redirect(
      new URL(
        "/dashboard?google_error=callback",
        request.url
      )
    );
  }
}