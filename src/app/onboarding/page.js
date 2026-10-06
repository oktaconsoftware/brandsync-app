

// "use client";

// import {
//   useEffect,
//   useState,
//   Suspense,
// } from "react";

// import { BusinessForm } from "./forms/BusinessDetailsForm";

// const DRAFT_KEY =
//   "brandsync:onboarding:draft:v1";

// function OnboardingContent() {
//   const [googleLink, setGoogleLink] =
//     useState("");

//   const [hasGoogle, setHasGoogle] =
//     useState(false);

//   /* =========================================================
//      RESTORE EXISTING DRAFT
//   ========================================================= */

//   useEffect(() => {
//     try {
//       const raw =
//         window.localStorage.getItem(
//           DRAFT_KEY
//         );

//       if (!raw) {
//         return;
//       }

//       const draft =
//         JSON.parse(raw);

//       if (draft?.googleReviewUrl) {
//         setGoogleLink(
//           draft.googleReviewUrl
//         );
//       }

//       setHasGoogle(
//         Boolean(
//           draft?.isGoogleRegistered
//         )
//       );
//     } catch (error) {
//       console.warn(
//         "ONBOARDING_DRAFT_READ_ERROR:",
//         error
//       );
//     }
//   }, []);



//   return (
//     <div
//       className="
//         min-h-[100dvh]
//         w-full
//         bg-[#f8fafc]
//         font-['Inter',sans-serif]
//         text-[#0f172a]
//       "
//     >

//       <main className="w-full">
//         <div
//           className="
//             mx-auto
//             w-full
//             max-w-7xl
//             px-3
//             py-5
//             sm:px-5
//             sm:py-7
//             md:px-6
//             md:py-8
//             lg:px-8
//             lg:py-10
//           "
//         >
//           <BusinessForm
//             hasGoogle={
//               hasGoogle
//             }
//             initialGoogleLink={
//               googleLink
//             }
//           />
//         </div>
//       </main>
//     </div>
//   );
// }

// export default function OnboardingPage() {
//   return (
//     <Suspense
//       fallback={
//         <div className="flex min-h-[100dvh] items-center justify-center bg-[#f8fafc]">
//           <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-b-[#3b82f6]" />
//         </div>
//       }
//     >
//       <OnboardingContent />
//     </Suspense>
//   );
// }

"use client";

import {
  useEffect,
  useState,
  Suspense,
} from "react";

import { BusinessForm } from "./forms/BusinessDetailsForm";

const DRAFT_KEY =
  "brandsync:onboarding:draft:v1";

function OnboardingContent() {
  const [googleLink, setGoogleLink] =
    useState("");

  const [hasGoogle, setHasGoogle] =
    useState(false);

  /* =========================================================
     RESTORE EXISTING DRAFT
  ========================================================= */

  useEffect(() => {
    try {
      const raw =
        window.localStorage.getItem(
          DRAFT_KEY
        );

      if (!raw) {
        return;
      }

      const draft =
        JSON.parse(raw);

      if (draft?.googleReviewUrl) {
        setGoogleLink(
          draft.googleReviewUrl
        );
      }

      setHasGoogle(
        Boolean(
          draft?.isGoogleRegistered
        )
      );
    } catch (error) {
      console.warn(
        "ONBOARDING_DRAFT_READ_ERROR:",
        error
      );
    }
  }, []);

  /* =========================================================
     RESTORE REFERRAL

     /auth?ref=CODE
          ↓
     pending_ref
          ↓
     pending_signup.marketingCode
  ========================================================= */

  useEffect(() => {
    try {
      const pendingRefRaw =
        window.sessionStorage.getItem(
          "pending_ref"
        );

      const pendingSignupRaw =
        window.sessionStorage.getItem(
          "pending_signup"
        );

      const cleanRef =
        typeof pendingRefRaw === "string"
          ? pendingRefRaw.trim()
          : "";

      let pendingSignup = {};

      if (pendingSignupRaw) {
        try {
          const parsed =
            JSON.parse(
              pendingSignupRaw
            );

          if (
            parsed &&
            typeof parsed === "object" &&
            !Array.isArray(parsed)
          ) {
            pendingSignup = parsed;
          }
        } catch (error) {
          console.warn(
            "PENDING_SIGNUP_PARSE_ERROR:",
            error
          );
        }
      }

      const existingMarketingCode =
        typeof pendingSignup?.marketingCode ===
        "string"
          ? pendingSignup.marketingCode.trim()
          : "";

      /*
       * Existing signup referral wins.
       * Otherwise restore from pending_ref.
       */
      const finalMarketingCode =
        existingMarketingCode ||
        cleanRef;

      /*
       * No referral:
       * Do not create or invent one.
       */
      if (!finalMarketingCode) {
        return;
      }

      /*
       * Preserve the actual referral value.
       * Backend performs case-insensitive validation.
       */
      const updatedSignup = {
        ...pendingSignup,
        marketingCode:
          finalMarketingCode,
      };

      window.sessionStorage.setItem(
        "pending_signup",
        JSON.stringify(
          updatedSignup
        )
      );

      console.log(
        "ONBOARDING REFERRAL RESTORED:",
        finalMarketingCode
      );
    } catch (error) {
      console.warn(
        "ONBOARDING_REFERRAL_RESTORE_ERROR:",
        error
      );
    }
  }, []);

  return (
    <div
      className="
        min-h-[100dvh]
        w-full
        bg-[#f8fafc]
        font-['Inter',sans-serif]
        text-[#0f172a]
      "
    >
      <main className="w-full pt-[var(--safe-area-top)]">
        <div
          className="
            mx-auto
            w-full
            max-w-7xl
            px-3
            py-5
            sm:px-5
            sm:py-7
            md:px-6
            md:py-8
            lg:px-8
            lg:py-10
          "
        >
          <BusinessForm
            hasGoogle={hasGoogle}
            initialGoogleLink={
              googleLink
            }
          />
        </div>
      </main>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100dvh] items-center justify-center bg-[#f8fafc]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-b-[#3b82f6]" />
        </div>
      }
    >
      <OnboardingContent />
    </Suspense>
  );
}