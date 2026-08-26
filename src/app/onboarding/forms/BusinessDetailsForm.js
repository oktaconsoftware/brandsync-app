// "use client";

// import {
//   Suspense,
//   useCallback,
//   useEffect,
//   useRef,
//   useState,
// } from "react";
// import { signIn } from "next-auth/react";
// import { useSearchParams } from "next/navigation";
// import { AnimatePresence, motion } from "framer-motion";
// import toast, { Toaster } from "react-hot-toast";

// import {
//   Loader2,
//   Zap,
//   Tags,ShieldCheck ,
//   Youtube,
//   RefreshCw,
//   ArrowRight,
//   Check ,
//   QrCode,
//   Globe,
//   ImageIcon,
//   ChevronDown,
//   MessageSquare,
//   Sparkles,
//   MapPin,
//   Building2,
//   User,
//   Phone,
//   Mail,
//   Briefcase,
//   AlignLeft,
//   Star,
//   CheckCircle2,
//   Lock,
//   PartyPopper,
//   Clock,
// } from "lucide-react";

// import CategorySelector from "../../components/common/CategorySelector";

// /* =========================================================
//    Brand icons
// ========================================================= */

// function InstagramGlyph({ size = 14, className = "" }) {
//   return (
//     <svg
//       width={size}
//       height={size}
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       className={className}
//       aria-hidden="true"
//     >
//       <rect width="20" height="20" x="2" y="2" rx="5" />
//       <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
//       <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
//     </svg>
//   );
// }

// function FacebookGlyph({ size = 14, className = "" }) {
//   return (
//     <svg
//       width={size}
//       height={size}
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       className={className}
//       aria-hidden="true"
//     >
//       <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
//     </svg>
//   );
// }

// /* =========================================================
//    Motion
// ========================================================= */

// const EASE = [0.22, 0.61, 0.36, 1];

// const itemVariants = {
//   hidden: {
//     opacity: 0,
//     y: 18,
//   },
//   show: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.45,
//       ease: EASE,
//     },
//   },
// };

// function Reveal({ children, className = "" }) {
//   return (
//     <motion.div variants={itemVariants} className={className}>
//       {children}
//     </motion.div>
//   );
// }

// /* =========================================================
//    Configuration
// ========================================================= */

// const DRAFT_KEY = "brandsync:onboarding:draft:v1";

// const REQUIRED_FIELDS = {
//   businessName: "Business name",
//   ownerName: "Owner name",
//   category: "Business category",
//   businessType: "Business type",
//   whatsappNumber: "WhatsApp number",
//   shippingAddress: "Business address",
//   city: "City",
//   state: "State",
//   shippingPincode: "Pincode",
// };

// /* =========================================================
//    Main form
// ========================================================= */

// export function BusinessForm({
//   plan = "smart",
//   hasGoogle = false,
//   initialGoogleLink = "",
// }) {
//   const [loading, setLoading] = useState(false);
//   const [completed, setCompleted] = useState(false);
//   const [lastSaved, setLastSaved] = useState("Saved");
//   const [isFetchingGoogle, setIsFetchingGoogle] = useState(false);

//   const [dbCategories, setDbCategories] = useState([]);
//   const [dbSubcategories, setDbSubcategories] = useState([]);
//   const [isLoadingCategories, setIsLoadingCategories] = useState(true);

//   const hydrated = useRef(false);
//   const lastFetchedUrl = useRef("");
//   const fieldRefs = useRef({});

//   const [form, setForm] = useState({
//     businessName: "",
//     ownerName: "",
//     category: "",
//     categoryId: "",      // NEW
//     subcategoryIds: [],  // NEW
//     businessType: "",

//     logoUrl: "",

//     instagramUrl: "",
//     facebookUrl: "",
//     youtubeUrl: "",
//     websiteUrl: "",

//     whatsappNumber: "",
//     emailAddress: "",

//     googleReviewUrl: initialGoogleLink || "",
//     shippingAddress: "",
//     city: "",
//     state: "",
//     shippingPincode: "",

//     description: "",
//     openTime: "",
//     closeTime: "",
//     weeklyOff: "",
//   });

//   /* =========================================================
//      Field helpers
//   ========================================================= */

//   // const set = useCallback((key, value) => {
//   //   setForm((previous) => ({
//   //     ...previous,
//   //     [key]: value,
//   //   }));
//   // }, []);

//    // 1. new Add this useEffect right below your state declarations:
//   useEffect(() => {
//     async function fetchTaxonomy() {
//       try {
//         setIsLoadingCategories(true);
//         const res = await fetch("/api/categories");
//         const data = await res.json();
        
//         if (data.categories) setDbCategories(data.categories);
//         if (data.subcategories) setDbSubcategories(data.subcategories);
//       } catch (error) {
//         console.error("Failed to load categories:", error);
//       } finally {
//         setIsLoadingCategories(false);
//       }
//     }
//     fetchTaxonomy();
//   }, []);

//   // 2. new Update your `set` useCallback to look like this:
//   const set = useCallback((key, value) => {
//     setForm((previous) => {
//       const updated = { ...previous, [key]: value };
      
//       // Auto-clear subcategories if main category changes
//       if (key === "categoryId" && previous.categoryId !== value) {
//         updated.subcategoryIds = [];
//       }
//       return updated;
//     });
//   }, []);

//   const focusField = (key) => {
//     const element = fieldRefs.current[key];

//     if (!element) return;

//     element.focus({
//       preventScroll: true,
//     });

//     setTimeout(() => {
//       element.scrollIntoView({
//         behavior: "smooth",
//         block: "center",
//       });
//     }, 50);
//   };

//   const validateUrl = (value) => {
//     if (!value?.trim()) return true;

//     try {
//       const normalized = /^https?:\/\//i.test(value.trim())
//         ? value.trim()
//         : `https://${value.trim()}`;

//       new URL(normalized);

//       return true;
//     } catch {
//       return false;
//     }
//   };

//   const validateEmail = (value) => {
//     if (!value?.trim()) return true;

//     return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
//       value.trim()
//     );
//   };

//   const validatePhone = (value) => {
//     const digits = String(value || "").replace(/\D/g, "");

//     return digits.length >= 10 && digits.length <= 15;
//   };

//   const validatePincode = (value) => {
//     return /^\d{6}$/.test(String(value || "").trim());
//   };

// //   const validateForm = () => {
// //     const errors = [];

// //     const businessName = form.businessName.trim();
// //     const ownerName = form.ownerName.trim();
// //     const category = form.category.trim();
// //     const businessType = form.businessType.trim();
// //     const whatsappNumber = form.whatsappNumber.trim();
// //     const emailAddress = form.emailAddress.trim();
// //     const shippingAddress = form.shippingAddress.trim();
// //     const city = form.city.trim();
// //     const state = form.state.trim();
// //     const pincode = form.shippingPincode.trim();

// //     if (!businessName || businessName.length < 2) {
// //       errors.push({
// //         key: "businessName",
// //         message: "Please enter your business name.",
// //       });
// //     }

// //     if (!ownerName || ownerName.length < 2) {
// //       errors.push({
// //         key: "ownerName",
// //         message: "Please enter the owner's name.",
// //       });
// //     }

// //     if (!category) {
// //       errors.push({
// //         key: "category",
// //         message: "Please select a business category.",
// //       });
// //     }

// //     // new Inside validateForm(), replace the old `const category = form.category.trim();` validation with this:
// // // 1. First, check if they selected a main category
// //     if (!form.categoryId) {
// //       errors.push({ key: "categoryId", message: "Please select a business category." });
// //     } else {
// //       // 2. Check if this specific category actually HAS subcategories in the database
// //       const availableSubcategories = dbSubcategories.filter(
// //         (sub) => String(sub.categoryId) === String(form.categoryId)
// //       );

// //       // 3. ONLY throw an error if subcategories exist, but the user didn't pick one
// //       if (availableSubcategories.length > 0 && (!form.subcategoryIds || form.subcategoryIds.length === 0)) {
// //         errors.push({ key: "subcategoryIds", message: "Please select at least one subcategory." });
// //       }
// //     }

// //     if (!businessType) {
// //       errors.push({
// //         key: "businessType",
// //         message: "Please select your business type.",
// //       });
// //     }

// //     if (!whatsappNumber) {
// //       errors.push({
// //         key: "whatsappNumber",
// //         message: "Please enter a WhatsApp number.",
// //       });
// //     } else if (!validatePhone(whatsappNumber)) {
// //       errors.push({
// //         key: "whatsappNumber",
// //         message: "Please enter a valid WhatsApp number.",
// //       });
// //     }

// //     if (emailAddress && !validateEmail(emailAddress)) {
// //       errors.push({
// //         key: "emailAddress",
// //         message: "Please enter a valid email address.",
// //       });
// //     }

// //     if (!shippingAddress || shippingAddress.length < 8) {
// //       errors.push({
// //         key: "shippingAddress",
// //         message: "Please enter your complete business address.",
// //       });
// //     }

// //     if (!city) {
// //       errors.push({
// //         key: "city",
// //         message: "Please enter your city.",
// //       });
// //     }

// //     if (!state) {
// //       errors.push({
// //         key: "state",
// //         message: "Please enter your state.",
// //       });
// //     }

// //     if (!pincode) {
// //       errors.push({
// //         key: "shippingPincode",
// //         message: "Please enter your 6-digit pincode.",
// //       });
// //     } else if (!validatePincode(pincode)) {
// //       errors.push({
// //         key: "shippingPincode",
// //         message: "Please enter a valid 6-digit pincode.",
// //       });
// //     }

// //     const optionalUrls = [
// //       ["instagramUrl", form.instagramUrl, "Instagram link"],
// //       ["facebookUrl", form.facebookUrl, "Facebook link"],
// //       ["youtubeUrl", form.youtubeUrl, "YouTube link"],
// //       ["websiteUrl", form.websiteUrl, "Website link"],
// //     ];

// //     for (const [key, value, label] of optionalUrls) {
// //       if (value?.trim() && !validateUrl(value)) {
// //         errors.push({
// //           key,
// //           message: `Please enter a valid ${label}.`,
// //         });
// //       }
// //     }

// //     if (
// //       form.googleReviewUrl?.trim() &&
// //       !validateUrl(form.googleReviewUrl)
// //     ) {
// //       errors.push({
// //         key: "googleReviewUrl",
// //         message: "Please enter a valid Google review link.",
// //       });
// //     }

// //     if (errors.length > 0) {
// //       const first = errors[0];

// //       toast.error(first.message, {
// //         duration: 4000,
// //       });

// //       focusField(first.key);

// //       return false;
// //     }

// //     return true;
// //   };

 
// const validateForm = () => {
//     console.log("2. STARTING VALIDATION. Current form state:", form);
//     const errors = [];

//     const businessName = (form.businessName || "").trim();
//     const ownerName = (form.ownerName || "").trim();
//     const businessType = (form.businessType || "").trim();
//     const whatsappNumber = (form.whatsappNumber || "").trim();
//     const emailAddress = (form.emailAddress || "").trim();
//     const shippingAddress = (form.shippingAddress || "").trim();
//     const city = (form.city || "").trim();
//     const state = (form.state || "").trim();
//     const pincode = String(form.shippingPincode || "").trim();

//     if (!businessName || businessName.length < 2) {
//       errors.push({ key: "businessName", message: "Please enter your business name." });
//     }

//     if (!ownerName || ownerName.length < 2) {
//       errors.push({ key: "ownerName", message: "Please enter the owner's name." });
//     }

//     if (!form.categoryId) {
//       errors.push({ key: "categoryId", message: "Please select a business category." });
//     } else {
//       const availableSubcategories = dbSubcategories.filter(
//         (sub) => String(sub.categoryId) === String(form.categoryId)
//       );
//       if (availableSubcategories.length > 0 && (!form.subcategoryIds || form.subcategoryIds.length === 0)) {
//         errors.push({ key: "subcategoryIds", message: "Please select at least one subcategory." });
//       }
//     }

//     if (!businessType) {
//       errors.push({ key: "businessType", message: "Please select your business type." });
//     }

//     if (!whatsappNumber) {
//       errors.push({ key: "whatsappNumber", message: "Please enter a WhatsApp number." });
//     } else if (!validatePhone(whatsappNumber)) {
//       errors.push({ key: "whatsappNumber", message: "Please enter a valid WhatsApp number." });
//     }

//     if (emailAddress && !validateEmail(emailAddress)) {
//       errors.push({ key: "emailAddress", message: "Please enter a valid email address." });
//     }

//     if (!shippingAddress || shippingAddress.length < 8) {
//       errors.push({ key: "shippingAddress", message: "Please enter your complete business address." });
//     }

//     if (!city) {
//       errors.push({ key: "city", message: "Please enter your city." });
//     }

//     if (!state) {
//       errors.push({ key: "state", message: "Please enter your state." });
//     }

//     if (!pincode) {
//       errors.push({ key: "shippingPincode", message: "Please enter your 6-digit pincode." });
//     } else if (!validatePincode(pincode)) {
//       errors.push({ key: "shippingPincode", message: "Please enter a valid 6-digit pincode." });
//     }

//     const optionalUrls = [
//       ["instagramUrl", form.instagramUrl, "Instagram link"],
//       ["facebookUrl", form.facebookUrl, "Facebook link"],
//       ["youtubeUrl", form.youtubeUrl, "YouTube link"],
//       ["websiteUrl", form.websiteUrl, "Website link"],
//     ];

//     for (const [key, value, label] of optionalUrls) {
//       if (value?.trim() && !validateUrl(value)) {
//         errors.push({ key, message: `Please enter a valid ${label}.` });
//       }
//     }

//     if (form.googleReviewUrl?.trim() && !validateUrl(form.googleReviewUrl)) {
//       errors.push({ key: "googleReviewUrl", message: "Please enter a valid Google review link." });
//     }

//     if (errors.length > 0) {
//       console.warn("3. VALIDATION FAILED! Errors found:", errors);
//       const first = errors[0];
//       toast.error(first.message, { duration: 4000 });
//       focusField(first.key);
//       return false;
//     }

//     console.log("3. VALIDATION PASSED!");
//     return true;
//   };


//   /* =========================================================
//      Google auto-fill
//   ========================================================= */

//   useEffect(() => {
//     const url = form.googleReviewUrl?.trim();

//     if (!url) return;

//     if (!url.includes("google") && !url.includes("g.page")) {
//       return;
//     }

//     if (url === lastFetchedUrl.current) {
//       return;
//     }

//     const timer = setTimeout(async () => {
//       setIsFetchingGoogle(true);
//       lastFetchedUrl.current = url;

//       try {
//         const res = await fetch("/api/fetch-google-place", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             url,
//           }),
//         });

//         const data = await res.json();

//         if (data.success) {
//           set(
//             "shippingAddress",
//             data.address || form.shippingAddress
//           );

//           set(
//             "city",
//             data.city || form.city
//           );

//           set(
//             "state",
//             data.state || form.state
//           );

//           set(
//             "shippingPincode",
//             data.pincode ||
//               form.shippingPincode
//           );

//           if (data.description) {
//             set(
//               "description",
//               data.description
//             );
//           }

//           if (
//             Array.isArray(data.hours) &&
//             data.hours.length > 0
//           ) {
//             let parsedOpen = "";
//             let parsedClose = "";
//             let closedDay = "";

//             const formatTo24Hr = (time12h) => {
//               const match = time12h.match(
//                 /(\d+)(?::(\d+))?\s*(AM|PM)/i
//               );

//               if (!match) return "";

//               let [, hours, minutes, period] =
//                 match;

//               hours = parseInt(hours, 10);
//               minutes = minutes || "00";

//               if (
//                 period.toUpperCase() === "PM" &&
//                 hours !== 12
//               ) {
//                 hours += 12;
//               }

//               if (
//                 period.toUpperCase() === "AM" &&
//                 hours === 12
//               ) {
//                 hours = 0;
//               }

//               return `${hours
//                 .toString()
//                 .padStart(2, "0")}:${minutes}`;
//             };

//             data.hours.forEach((dayStr) => {
//               const parts = dayStr.split(/:\s(.+)/);

//               if (parts.length < 2) return;

//               const day = parts[0].trim();
//               const timeText = parts[1].trim();

//               if (
//                 timeText.toLowerCase() ===
//                 "closed"
//               ) {
//                 closedDay = day;
//                 return;
//               }

//               if (!parsedOpen) {
//                 const times = timeText
//                   .split(/[-–—]/)
//                   .map((item) => item.trim());

//                 if (times.length >= 2) {
//                   parsedOpen =
//                     formatTo24Hr(times[0]);

//                   parsedClose =
//                     formatTo24Hr(times[1]);
//                 }
//               }
//             });

//             if (parsedOpen) {
//               set("openTime", parsedOpen);
//             }

//             if (parsedClose) {
//               set("closeTime", parsedClose);
//             }

//             if (closedDay) {
//               set("weeklyOff", closedDay);
//             }
//           }

//           toast.success(
//             "Business details imported from Google."
//           );
//         }
//       } catch (error) {
//         console.error(
//           "Google auto-fill error:",
//           error
//         );
//       } finally {
//         setIsFetchingGoogle(false);
//       }
//     }, 900);

//     return () => clearTimeout(timer);
//   }, [form.googleReviewUrl, set]);

//   /* =========================================================
//      Restore draft/signup information
//   ========================================================= */

//   useEffect(() => {
//     let mergedData = {};

//     try {
//       const raw =
//         window.localStorage.getItem(DRAFT_KEY);

//       if (raw) {
//         mergedData = JSON.parse(raw);
//         setLastSaved("Draft restored");
//       }
//     } catch (error) {
//       console.error(
//         "Draft restore failed:",
//         error
//       );
//     }

//     try {
//       const pendingRaw =
//         window.sessionStorage.getItem(
//           "pending_signup"
//         );

//       if (pendingRaw) {
//         const pending =
//           JSON.parse(pendingRaw);

//         if (!mergedData.ownerName) {
//           mergedData.ownerName =
//             pending.ownerName || "";
//         }

//         if (!mergedData.businessName) {
//           mergedData.businessName =
//             pending.businessName || "";
//         }

//         if (!mergedData.emailAddress) {
//           mergedData.emailAddress =
//             pending.email || "";
//         }
//       }
//     } catch (error) {
//       console.error(
//         "Signup data restore failed:",
//         error
//       );
//     }

//     if (initialGoogleLink) {
//       mergedData.googleReviewUrl =
//         initialGoogleLink;

//       mergedData.googleMapsUrl =
//         initialGoogleLink;

//       mergedData.isGoogleRegistered =
//         hasGoogle;
//     }

//     if (
//       Object.keys(mergedData).length > 0
//     ) {
//       setForm((previous) => ({
//         ...previous,
//         ...mergedData,
//       }));
//     }

//     hydrated.current = true;
//   }, [initialGoogleLink, hasGoogle]);

//   /* =========================================================
//      Auto save
//   ========================================================= */

//   useEffect(() => {
//     if (!hydrated.current) return;

//     setLastSaved("Saving...");

//     const timeout = setTimeout(() => {
//       try {
//         window.localStorage.setItem(
//           DRAFT_KEY,
//           JSON.stringify(form)
//         );

//         setLastSaved("Saved");
//       } catch (error) {
//         console.error(
//           "Draft save failed:",
//           error
//         );
//       }
//     }, 800);

//     return () => clearTimeout(timeout);
//   }, [form]);

// const handleFinalSubmit = async () => {
//     console.log("1. Submit process started!");
    
//     if (loading) {
//       console.log("Process stopped: already loading.");
//       return;
//     }

//     console.log("2. Running form validation...");
//     if (!validateForm()) {
//       console.log("Process stopped: Validation failed.");
//       return;
//     }

//     console.log("3. Validation passed! Starting API request...");
//     setLoading(true);

//     const toastId = toast.loading("Saving your business setup...");

//     try {
//       const sanitizeUrl = (url) => {
//         if (!url) return "";
//         const trimmed = String(url).trim();
//         if (/^javascript:/i.test(trimmed)) return "";
//         if (!/^https?:\/\//i.test(trimmed)) return `https://${trimmed}`;
//         return trimmed;
//       };

//       const pendingSignupRaw = window.sessionStorage.getItem("pending_signup");
//       let pendingSignup = null;

//       try {
//         if (pendingSignupRaw) {
//           pendingSignup = JSON.parse(pendingSignupRaw);
//         }
//       } catch (error) {
//         console.error("Pending signup parse failed:", error);
//       }

//       console.log("4. Building payload securely...");
      
//       // CRASH-PROOF PAYLOAD: Wrapped everything in String( ... || "")
//       const safePayload = {
//         businessName: String(form.businessName || "").replace(/[<>]/g, "").trim(),
//         ownerName: String(form.ownerName || "").replace(/[<>]/g, "").trim(),

//         // NEW: Database IDs mapped correctly
//         categoryId: Number(form.categoryId),
//         subcategoryIds: (form.subcategoryIds || []).map(Number),

//         businessType: form.businessType || "Service Based",
        
//         description: form.description ? String(form.description).replace(/[<>]/g, "").trim() : "",
//         logoUrl: form.logoUrl || "",
//         whatsappNumber: String(form.whatsappNumber || "").trim(),
//         emailAddress: String(form.emailAddress || "").trim(),
//         instagramUrl: sanitizeUrl(form.instagramUrl),
//         facebookUrl: sanitizeUrl(form.facebookUrl),
//         youtubeUrl: sanitizeUrl(form.youtubeUrl),
//         websiteUrl: sanitizeUrl(form.websiteUrl),
//         shippingAddress: String(form.shippingAddress || "").trim(),
//         city: String(form.city || "").trim(),
//         state: String(form.state || "").trim(),
//         shippingPincode: String(form.shippingPincode || "").trim(),
//         googleReviewUrl: sanitizeUrl(form.googleReviewUrl),
//         googleMapsUrl: sanitizeUrl(form.googleReviewUrl),
//         openTime: form.openTime || "10:00",
//         closeTime: form.closeTime || "21:00",
//         weeklyOff: form.weeklyOff || "",
//         signupData: pendingSignup,
//         hasGoogle: Boolean(form.googleReviewUrl),
//       };

//       console.log("5. Payload built successfully:", safePayload);

//       const res = await fetch("/api/onboarding/complete", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(safePayload),
//       });

//       console.log("6. API response received, status:", res.status);

//       const data = await res.json().catch(() => ({}));

//       if (!res.ok) {
//         throw new Error(data.error || "Unable to complete your setup.");
//       }

//       console.log("7. Success! Cleaning up...");
//       window.sessionStorage.removeItem("pending_signup");

//       try {
//         window.localStorage.removeItem(DRAFT_KEY);
//       } catch {}

//       toast.dismiss(toastId);
//       toast.success("Setup complete. Redirecting to pricing...", {
//         duration: 2500,
//       });

//       setCompleted(true);

//       if (pendingSignup) {
//         await signIn("credentials", {
//           email: pendingSignup.email,
//           password: pendingSignup.password,
//           redirect: false,
//         }).catch(() => {});
//       }

//       setTimeout(() => {
//         window.location.href = "/pricing";
//       }, 800);
      
//     } catch (error) {
//       console.error("X. ONBOARDING_SUBMIT_ERROR:", error);
//       toast.dismiss(toastId);
//       toast.error(error.message || "Something went wrong while saving your setup.", {
//         duration: 5000,
//       });
//       setLoading(false);
//     }
//   };

// //new Add this right above `return (`
//   const activeSubcategories = dbSubcategories.filter(
//     (sub) => String(sub.categoryId) === String(form.categoryId)
//   );

//   /* =========================================================
//      Main UI
//   ========================================================= */

//   return (
//     <div
//       className="w-full font-['Poppins',sans-serif]"
//       style={{
//         fontFamily:
//           "Poppins, ui-sans-serif, system-ui, sans-serif",
//       }}
//     >
//       <div className="mx-auto w-full max-w-8xl">
//         <div className="grid min-h-[calc(100dvh-32px)] overflow-hidden  border border-slate-200/70 bg-white shadow-[0_25px_80px_-30px_rgba(15,23,42,0.18)] lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)]">
//           {/* ===================================================
//               SIDEBAR
//           ==================================================== */}
//           <aside className="relative overflow-hidden border-b border-slate-200 bg-slate-50/70 lg:border-b-0 lg:border-r">
//             <div className="relative flex h-full flex-col p-5 sm:p-6 lg:sticky lg:top-0 lg:h-screen lg:p-7 xl:p-8">
//               <div className="pointer-events-none absolute inset-0">
//                 <div
//                   className="absolute inset-0 opacity-70"
//                   style={{
//                     backgroundImage:
//                       "radial-gradient(circle at 20% 0%, rgba(59,130,246,0.08), transparent 55%), radial-gradient(circle at 90% 100%, rgba(234,179,8,0.05), transparent 55%)",
//                   }}
//                 />
//               </div>

//               <div className="relative z-10">
//                 <div className="flex items-center justify-between gap-4 lg:block">
//                   <img
//                     src="/whitebglogo.png"
//                     alt="BrandSync"
//                     className="h-9 w-auto object-contain sm:h-10 lg:h-12"
//                   />

                  
//                 </div>

//                 <div className="mt-8 hidden lg:block">
//                   <div className="flex items-center gap-2 text-xs font-semibold text-[#3956BC]">
//                     <Sparkles size={14} />
//                     BrandSync onboarding
//                   </div>

//                   <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">
//                     Complete your business profile
//                   </h2>

//                   <p className="mt-3 text-sm leading-6 text-slate-500">
//                     Add the information BrandSync needs to build your
//                     AI-powered digital presence, review engine and
//                     marketing workspace.
//                   </p>
//                 </div>

//                 {/* Benefits */}
//                 <div className="mt-8 hidden space-y-3 lg:block">
//                   <SideCheck
//                     label={
//                       hasGoogle
//                         ? "Google is connected"
//                         : "Google connection can be added"
//                     }
//                   />

//                   <SideCheck label="AI website and digital card ready" />

//                   <SideCheck label="Brand Studio setup ready" />

//                   <SideCheck label="WhatsApp customer tools ready" />
//                 </div>
//               </div>

//             </div>
//           </aside>

//           {/* ===================================================
//               FORM CONTENT
//           ==================================================== */}
//           <section className="flex min-w-0 flex-col bg-white px-3 md:px-1">
//             {/* Status */}
//             <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-100 bg-white/90 px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-8">
//               <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
//                 <span className="relative flex h-2 w-2">
//                   {lastSaved === "Saving..." ? (
//                     <>
//                       <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-60" />
//                       <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
//                     </>
//                   ) : (
//                     <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
//                   )}
//                 </span>

//                 <span>{lastSaved}</span>
//               </div>

//               <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
//                 <Lock size={12} />
//                 Your draft is saved
//               </div>
//             </div>

//       {/* Form */}
//             <form
//               noValidate // <--- ADD THIS LINE HERE
//               onSubmit={(event) => {
//                 event.preventDefault();
//                 handleFinalSubmit();
//               }}
//               className="flex min-h-0 flex-1 flex-col"
//             >
//               <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-9 xl:px-10">
//                 <div className="mx-auto w-full max-w-[1000px] space-y-8">
//                   {/* Intro */}
//                   <motion.div
//                     initial={{
//                       opacity: 0,
//                       y: 12,
//                     }}
//                     animate={{
//                       opacity: 1,
//                       y: 0,
//                     }}
//                     transition={{
//                       duration: 0.45,
//                       ease: EASE,
//                     }}
//                   >
              

//                     <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
//                       Tell us about your business
//                     </h1>

//                     <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
//                       Add your core business information first. We'll use it
//                       across your BrandSync workspace, digital card,
//                       reputation tools and AI marketing features.
//                     </p>
//                   </motion.div>

// {/* Business info */}
//                   <Reveal>
//                     <SectionLabel
//                       icon={<Building2 size={14} />}
//                       label="Business details"
//                       badge="Required"
//                       desc="Tell us how customers identify and understand your business."
//                     />

//                     {/* CHANGED: Fixed the grid to 2 columns on desktop with better spacing */}
//                     <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
                      
//                       {/* Row 1: Left */}
//                       <InputField
//                         fieldKey="businessName"
//                         label="Business name"
//                         leftIcon={<Building2 size={14} />}
//                         value={form.businessName}
//                         onChange={(value) => set("businessName", value)}
//                         placeholder="Example: ABB Corp"
//                         required
//                         refObject={fieldRefs}
//                       />

//                       {/* Row 1: Right */}
//                       <InputField
//                         fieldKey="ownerName"
//                         label="Owner name"
//                         leftIcon={<User size={14} />}
//                         value={form.ownerName}
//                         onChange={(value) => set("ownerName", value)}
//                         placeholder="Your full name"
//                         required
//                         refObject={fieldRefs}
//                       />

//                       {/* Row 2: Left (Category) */}
//                       <div className="flex w-full flex-col gap-2.5">
//                         <label className="px-1 text-sm font-semibold text-slate-700">
//                           Business category <span className="ml-1 text-red-500">*</span>
//                         </label>
//                         <div className="group relative">
//                           <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
//                             {isLoadingCategories ? <Loader2 size={14} className="animate-spin" /> : <Building2 size={14} />}
//                           </span>
//                           <select
//                             required
//                             ref={(el) => { if (fieldRefs.current) fieldRefs.current["categoryId"] = el; }}
//                             value={form.categoryId}
//                             onChange={(e) => set("categoryId", e.target.value)}
//                             className="w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pl-10 pr-10 text-sm font-semibold text-slate-900 outline-none transition-all focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 lg:py-3.5 lg:text-base capitalize"
//                             disabled={isLoadingCategories}
//                           >
//                             <option value="">Select a category</option>
//                             {dbCategories.map((cat) => (
//                               <option key={cat.id} value={cat.id}>
//                                 {cat.name}
//                               </option>
//                             ))}
//                           </select>
//                           <ChevronDown size={15} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
//                         </div>
//                       </div>

//                       {/* Row 2: Right (Business Type) */}
//                       <SelectField
//                         fieldKey="businessType"
//                         label="Business type"
//                         leftIcon={<Briefcase size={14} />}
//                         value={form.businessType}
//                         onChange={(value) => set("businessType", value)}
//                         options={[
//                           "",
//                           "Product Based",
//                           "Service Based",
//                           "Product & Service Based",
//                         ]}
//                         required
//                         refObject={fieldRefs}
//                         className="lg:mt-0.5" // Minor alignment fix for desktop
//                       />

//                       {/* Row 3: Full Width Subcategories */}
//                       {form.categoryId && activeSubcategories.length > 0 && (
//                         <motion.div 
//                           initial={{ opacity: 0, y: -10 }} 
//                           animate={{ opacity: 1, y: 0 }} 
//                           // CHANGED: md:col-span-2 makes this box span the full width of the desktop layout!
//                           className="md:col-span-2 mt-2 rounded-2xl border border-blue-100 bg-gradient-to-b from-blue-50/50 to-transparent p-4 sm:p-5 lg:p-6 lg:shadow-sm"
//                         >
//                           <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
//                             <div>
//                               <div className="flex items-center gap-2 mb-1.5">
//                                 <Tags size={15} className="text-[#3956BC]" />
//                                 <h3 className="text-sm font-semibold text-slate-900">
//                                   Select subcategories <span className="text-red-500">*</span>
//                                 </h3>
//                               </div>
//                               <p className="text-xs text-slate-500 ml-6">Select all that apply to your business.</p>
//                             </div>

//                             {/* Desktop Selection Counter */}
//                             <div className="ml-6 sm:ml-0 shrink-0">
//                               <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
//                                 form.subcategoryIds.length > 0 
//                                   ? "bg-blue-100 text-[#3956BC]" 
//                                   : "bg-slate-100 text-slate-500"
//                               }`}>
//                                 {form.subcategoryIds.length} selected
//                               </span>
//                             </div>
//                           </div>
                          
//                           <div 
//                             className="flex flex-wrap gap-2.5 ml-0 sm:ml-6"
//                             ref={(el) => { if (fieldRefs.current) fieldRefs.current["subcategoryIds"] = el; }}
//                             tabIndex={-1} 
//                           >
//                             {activeSubcategories.map((sub) => {
//                               const isSelected = form.subcategoryIds.includes(sub.id);
//                               return (
//                                 <button
//                                   key={sub.id}
//                                   type="button"
//                                   onClick={() => {
//                                     const next = isSelected
//                                       ? form.subcategoryIds.filter((id) => id !== sub.id)
//                                       : [...form.subcategoryIds, sub.id];
//                                     set("subcategoryIds", next);
//                                   }}
//                                   className={`group relative inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all duration-200 lg:px-4 lg:py-2.5 ${
//                                     isSelected
//                                       ? "border-[#3956BC] bg-[#3956BC] text-white shadow-md shadow-[#3956BC]/20 ring-2 ring-[#3956BC]/20 ring-offset-1"
//                                       : "border-slate-200 bg-white text-slate-600 hover:border-[#3956BC]/40 hover:bg-blue-50/30 hover:text-slate-900"
//                                   }`}
//                                 >
//                                   {isSelected ? (
//                                     <Check size={15} strokeWidth={3} className="text-white shrink-0" />
//                                   ) : (
//                                     <div className="h-3.5 w-3.5 shrink-0 rounded border border-slate-300 bg-slate-50 transition-colors group-hover:border-[#3956BC]/50 group-hover:bg-white" />
//                                   )}
//                                   <span className="capitalize">{sub.name}</span>
//                                 </button>
//                               );
//                             })}
//                           </div>
//                         </motion.div>
//                       )}

//                     </div>
//                   </Reveal>

//                   {/* Brand */}
//                   <Reveal>
//                     <SectionLabel
//                       icon={<Sparkles size={14} />}
//                       label="Brand identity"
//                       desc="Your logo will be used across your digital brand experience."
//                     />

//                     <ImageUpload
//                       label="Brand logo"
//                       value={form.logoUrl}
//                       onChange={(value) =>
//                         set(
//                           "logoUrl",
//                           value
//                         )
//                       }
//                     />
//                   </Reveal>

//                   {/* Social */}
//                   <Reveal>
//                     <SectionLabel
//                       icon={<Globe size={14} />}
//                       label="Social presence"
//                       desc="Connect your website and social profiles so your customers can find you easily."
//                     />

//                     <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
//                       <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//                         <InputField
//                           label="Instagram"
//                           leftIcon={
//                             <InstagramGlyph size={14} />
//                           }
//                           value={
//                             form.instagramUrl
//                           }
//                           onChange={(value) =>
//                             set(
//                               "instagramUrl",
//                               value
//                             )
//                           }
//                           placeholder="instagram.com/yourbusiness"
//                         />

//                         <InputField
//                           label="Facebook"
//                           leftIcon={
//                             <FacebookGlyph size={14} />
//                           }
//                           value={
//                             form.facebookUrl
//                           }
//                           onChange={(value) =>
//                             set(
//                               "facebookUrl",
//                               value
//                             )
//                           }
//                           placeholder="facebook.com/yourbusiness"
//                         />

//                         <InputField
//                           label="YouTube"
//                           leftIcon={
//                             <Youtube
//                               size={14}
//                             />
//                           }
//                           value={
//                             form.youtubeUrl
//                           }
//                           onChange={(value) =>
//                             set(
//                               "youtubeUrl",
//                               value
//                             )
//                           }
//                           placeholder="youtube.com/@yourbusiness"
//                         />

//                         <InputField
//                           label="Website"
//                           leftIcon={
//                             <Globe size={14} />
//                           }
//                           value={
//                             form.websiteUrl
//                           }
//                           onChange={(value) =>
//                             set(
//                               "websiteUrl",
//                               value
//                             )
//                           }
//                           placeholder="yourbusiness.com"
//                         />
//                       </div>
//                     </div>
//                   </Reveal>

//                   {/* Contact */}
//                   <Reveal>
//                     <SectionLabel
//                       icon={<Phone size={14} />}
//                       label="Primary contact"
//                       badge="Required"
//                       desc="We'll use this information for account communication and customer workflows."
//                     />

//                     <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//                       <InputField
//                         fieldKey="whatsappNumber"
//                         label="WhatsApp number"
//                         leftIcon={
//                           <MessageSquare size={14} />
//                         }
//                         value={
//                           form.whatsappNumber
//                         }
//                         onChange={(value) =>
//                           set(
//                             "whatsappNumber",
//                             value
//                           )
//                         }
//                         placeholder="+91 98765 43210"
//                         required
//                         refObject={fieldRefs}
//                         inputMode="tel"
//                       />

//                       <InputField
//                         fieldKey="emailAddress"
//                         label="Email address"
//                         leftIcon={<Mail size={14} />}
//                         type="email"
//                         value={
//                           form.emailAddress
//                         }
//                         onChange={(value) =>
//                           set(
//                             "emailAddress",
//                             value
//                           )
//                         }
//                         placeholder="hello@yourbusiness.com"
//                         refObject={fieldRefs}
//                       />
//                     </div>
//                   </Reveal>

//                   {/* Location */}
//                   <Reveal>
//                     <SectionLabel
//                       icon={<MapPin size={14} />}
//                       label="Location details"
//                       badge="Required"
//                       desc="Your location helps BrandSync build local marketing and review experiences."
//                     />

//                     {/* Google */}
//                     <div className="mb-5 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 sm:p-5">
//                       <div className="mb-4 flex items-start gap-3">
//                         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#3956BC] shadow-sm">
//                           <Sparkles size={17} />
//                         </div>

//                         <div>
//                           <h3 className="text-sm font-semibold text-slate-900">
//                             Google review link
//                           </h3>

//                           <p className="mt-1 text-xs leading-5 text-slate-500">
//                             Paste your Google review link and BrandSync can
//                             automatically fetch available business details.
//                           </p>
//                         </div>
//                       </div>

//                       <InputField
//                         fieldKey="googleReviewUrl"
//                         label="Google review link"
//                         leftIcon={
//                           <Sparkles
//                             size={14}
//                             className={
//                               isFetchingGoogle
//                                 ? "animate-pulse text-blue-500"
//                                 : "text-[#3956BC]"
//                             }
//                           />
//                         }
//                         value={
//                           form.googleReviewUrl
//                         }
//                         onChange={(value) =>
//                           set(
//                             "googleReviewUrl",
//                             value
//                           )
//                         }
//                         placeholder="https://g.page/r/..."
//                         refObject={fieldRefs}
//                       />

//                       <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
//                         <p className="text-xs font-medium text-[#3956BC]">
//                           Paste your link to auto-fill address, city,
//                           description and hours.
//                         </p>

//                         {isFetchingGoogle && (
//                           <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
//                             <RefreshCw
//                               size={12}
//                               className="animate-spin"
//                             />
//                             Fetching details
//                           </span>
//                         )}
//                       </div>
//                     </div>

//                     <TextAreaField
//                       fieldKey="shippingAddress"
//                       label="Business address"
//                       value={
//                         form.shippingAddress
//                       }
//                       onChange={(value) =>
//                         set(
//                           "shippingAddress",
//                           value
//                         )
//                       }
//                       placeholder="Building, street, area, landmark"
//                       required
//                       maxLength={220}
//                       refObject={fieldRefs}
//                     />

//                     <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
//                       <InputField
//                         fieldKey="city"
//                         label="City"
//                         value={form.city}
//                         onChange={(value) =>
//                           set(
//                             "city",
//                             value
//                           )
//                         }
//                         placeholder="Mumbai"
//                         required
//                         refObject={fieldRefs}
//                       />

//                       <InputField
//                         fieldKey="state"
//                         label="State"
//                         value={form.state}
//                         onChange={(value) =>
//                           set(
//                             "state",
//                             value
//                           )
//                         }
//                         placeholder="Maharashtra"
//                         required
//                         refObject={fieldRefs}
//                       />

//                       <InputField
//                         fieldKey="shippingPincode"
//                         label="Pincode"
//                         leftIcon={
//                           <MapPin size={14} />
//                         }
//                         value={
//                           form.shippingPincode
//                         }
//                         onChange={(value) =>
//                           set(
//                             "shippingPincode",
//                             value.replace(
//                               /\D/g,
//                               ""
//                             ).slice(0, 6)
//                           )
//                         }
//                         placeholder="400001"
//                         required
//                         inputMode="numeric"
//                         maxLength={6}
//                         refObject={fieldRefs}
//                       />
//                     </div>
//                   </Reveal>

//                   {/* Description and hours */}
//                   <Reveal>
//                     <SectionLabel
//                       icon={<AlignLeft size={14} />}
//                       label="Business description"
//                       desc="This helps BrandSync create relevant AI content for your business."
//                     />

//                     <TextAreaField
//                       label="About your business"
//                       value={form.description}
//                       onChange={(value) =>
//                         set(
//                           "description",
//                           value
//                         )
//                       }
//                       placeholder="Tell customers what you offer, who you serve and what makes your business different."
//                       maxLength={500}
//                     />

//                     <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
//                       <div className="mb-4 flex items-center gap-2">
//                         <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-slate-700 shadow-sm">
//                           <Clock size={15} />
//                         </div>

//                         <div>
//                           <h3 className="text-sm font-semibold text-slate-900">
//                             Operating hours
//                           </h3>

//                           <p className="mt-0.5 text-xs text-slate-500">
//                             Help customers understand when you're available.
//                           </p>
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
//                         <InputField
//                           type="time"
//                           label="Opening time"
//                           value={
//                             form.openTime
//                           }
//                           onChange={(value) =>
//                             set(
//                               "openTime",
//                               value
//                             )
//                           }
//                         />

//                         <InputField
//                           type="time"
//                           label="Closing time"
//                           value={
//                             form.closeTime
//                           }
//                           onChange={(value) =>
//                             set(
//                               "closeTime",
//                               value
//                             )
//                           }
//                         />

//                         <SelectField
//                           label="Weekly off"
//                           value={
//                             form.weeklyOff
//                           }
//                           onChange={(value) =>
//                             set(
//                               "weeklyOff",
//                               value
//                             )
//                           }
//                           options={[
//                             "",
//                             "Monday",
//                             "Tuesday",
//                             "Wednesday",
//                             "Thursday",
//                             "Friday",
//                             "Saturday",
//                             "Sunday",
//                           ]}
//                         />
//                       </div>
//                     </div>
//                   </Reveal>

//                   {/* Submit */}
//                   <Reveal>
//                     <div className="border-t border-slate-100 pt-6">
//                       <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
//                         <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//                           <div className="flex items-start gap-3">
//                             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#3956BC] shadow-sm">
//                               <ShieldCheck size={17} />
//                             </div>

//                             <div>
//                               <p className="text-sm font-semibold text-slate-900">
//                                 Ready to finish your setup?
//                               </p>

//                               <p className="mt-1 text-xs leading-5 text-slate-500">
//                                 Your information is saved securely and can be
//                                 used to personalize your BrandSync workspace.
//                               </p>
//                             </div>
//                           </div>

//                           {/* <button
//                             type="submit"
//                             disabled={loading}
//                             className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f172a] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition-all hover:bg-black active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
//                           >
//                             {loading ? (
//                               <>
//                                 <Loader2
//                                   size={16}
//                                   className="animate-spin"
//                                 />
//                                 Setting up
//                               </>
//                             ) : (
//                               <>
//                                 <Zap
//                                   size={15}
//                                   fill="currentColor"
//                                   className="text-amber-400"
//                                 />
//                                 Finish setup
//                                 <ArrowRight
//                                   size={15}
//                                   className="transition-transform group-hover:translate-x-0.5"
//                                 />
//                               </>
//                             )}
//                           </button> */}

// <button
//   type="button"
//   onClick={(e) => {
//     e.preventDefault();
//     console.log("1. FINISH BUTTON CLICKED!");
//     handleFinalSubmit();
//   }}
//   disabled={loading}
//   className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f172a] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition-all hover:bg-black active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
// >
//   {loading ? (
//     <>
//       <Loader2 size={16} className="animate-spin" />
//       Setting up
//     </>
//   ) : (
//     <>
//       <Zap size={15} fill="currentColor" className="text-amber-400" />
//       Finish setup
//       <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
//     </>
//   )}
// </button>

//                         </div>

//                         <div className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold text-slate-400">
//                           <Lock size={11} />
//                           Your information is stored securely
//                         </div>
//                       </div>
//                     </div>
//                   </Reveal>
//                 </div>
//               </div>
//             </form>
//           </section>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* =========================================================
//    Section label
// ========================================================= */

// function SectionLabel({
//   icon,
//   label,
//   badge,
//   desc,
// }) {
//   return (
//     <div className="mb-4">
//       <div className="flex flex-wrap items-center gap-2.5">
//         <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#3956BC]/20 bg-[#3956BC]/10 text-[#3956BC]">
//           {icon}
//         </span>

//         <h3 className="text-base font-semibold tracking-tight text-slate-900">
//           {label}
//         </h3>

//         {badge && (
//           <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-600">
//             {badge}
//           </span>
//         )}
//       </div>

//       {desc && (
//         <p className="ml-10 mt-2 max-w-2xl text-sm leading-6 text-slate-500">
//           {desc}
//         </p>
//       )}
//     </div>
//   );
// }

// /* =========================================================
//    Sidebar check
// ========================================================= */

// function SideCheck({ label }) {
//   return (
//     <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
//       <CheckCircle2
//         size={15}
//         className="shrink-0 text-emerald-500"
//       />
//       {label}
//     </div>
//   );
// }

// /* =========================================================
//    Input
// ========================================================= */

// function InputField({
//   fieldKey,
//   label,
//   placeholder,
//   value,
//   onChange,
//   type = "text",
//   required = false,
//   leftIcon,
//   className = "",
//   refObject,
//   inputMode,
//   maxLength,
// }) {
//   const hasValue = Boolean(value);

//   return (
//     <div
//       className={`flex w-full flex-col gap-2 ${className}`}
//     >
//       {label && (
//         <label className="px-1 text-sm font-semibold text-slate-700">
//           {label}
//           {required && (
//             <span className="ml-1 text-red-500">
//               *
//             </span>
//           )}
//         </label>
//       )}

//       <div className="group relative">
//         {leftIcon && (
//           <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#3956BC]">
//             {leftIcon}
//           </span>
//         )}

//         <input
//           ref={(element) => {
//             if (
//               fieldKey &&
//               refObject
//             ) {
//               refObject.current[fieldKey] =
//                 element;
//             }
//           }}
//           type={type}
//           value={value}
//           required={required}
//           inputMode={inputMode}
//           maxLength={maxLength}
//           onChange={(event) =>
//             onChange(event.target.value)
//           }
//           placeholder={placeholder}
//           className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 ${
//             leftIcon ? "pl-10" : ""
//           } ${
//             hasValue
//               ? "border-slate-300"
//               : ""
//           }`}
//         />
//       </div>
//     </div>
//   );
// }

// /* =========================================================
//    Textarea
// ========================================================= */

// function TextAreaField({
//   fieldKey,
//   label,
//   value,
//   onChange,
//   placeholder,
//   required = false,
//   maxLength = 400,
//   refObject,
// }) {
//   return (
//     <div className="flex flex-col gap-2">
//       {label && (
//         <label className="px-1 text-sm font-semibold text-slate-700">
//           {label}
//           {required && (
//             <span className="ml-1 text-red-500">
//               *
//             </span>
//           )}
//         </label>
//       )}

//       <textarea
//         ref={(element) => {
//           if (
//             fieldKey &&
//             refObject
//           ) {
//             refObject.current[fieldKey] =
//               element;
//           }
//         }}
//         required={required}
//         value={value}
//         maxLength={maxLength}
//         onChange={(event) =>
//           onChange(event.target.value)
//         }
//         placeholder={placeholder}
//         className="min-h-[120px] w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold leading-6 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10"
//       />

//       <div className="flex items-center justify-between px-1 text-xs font-medium text-slate-400">
//         <span className="flex items-center gap-1.5">
//           <AlignLeft size={11} />
//           Plain text
//         </span>

//         <span>
//           {(value || "").length}/{maxLength}
//         </span>
//       </div>
//     </div>
//   );
// }

// /* =========================================================
//    Select
// ========================================================= */

// function SelectField({
//   fieldKey,
//   label,
//   value,
//   onChange,
//   options,
//   suffix = "",
//   leftIcon,
//   className = "",
//   required = false,
//   refObject,
// }) {
//   return (
//     <div
//       className={`flex w-full flex-col gap-2 ${className}`}
//     >
//       {label && (
//         <label className="px-1 text-sm font-semibold text-slate-700">
//           {label}
//           {required && (
//             <span className="ml-1 text-red-500">
//               *
//             </span>
//           )}
//         </label>
//       )}

//       <div className="group relative">
//         {leftIcon && (
//           <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#3956BC]">
//             {leftIcon}
//           </span>
//         )}

//         <select
//           ref={(element) => {
//             if (
//               fieldKey &&
//               refObject
//             ) {
//               refObject.current[fieldKey] =
//                 element;
//             }
//           }}
//           value={value}
//           required={required}
//           onChange={(event) =>
//             onChange(event.target.value)
//           }
//           className={`w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 text-sm font-semibold text-slate-900 outline-none transition-all focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 ${
//             leftIcon ? "pl-10" : ""
//           }`}
//         >
//           {options.map((option) => (
//             <option
//               key={option}
//               value={option}
//             >
//               {option || `Select ${label.toLowerCase()}`}
//               {suffix}
//             </option>
//           ))}
//         </select>

//         <ChevronDown
//           size={15}
//           className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#3956BC]"
//         />
//       </div>
//     </div>
//   );
// }


// /* =========================================================
//    Logo upload (Auto-compressing) new
// ========================================================= */

// function ImageUpload({
//   label,
//   value,
//   onChange,
// }) {
//   const handleFile = (event) => {
//     const file = event.target.files?.[0];
    
//     // Clear the input so the user can select the same file again if needed
//     event.target.value = "";

//     if (!file) return;

//     if (!["image/jpeg", "image/png", "image/jpg", "image/webp"].includes(file.type)) {
//       toast.error("Please upload a PNG, JPG, or WEBP image.");
//       return;
//     }

//     // A generous 10MB upper limit just to prevent the user's browser tab from freezing
//     if (file.size > 10 * 1024 * 1024) {
//       toast.error("File is too massive. Please choose an image under 10MB.");
//       return;
//     }

//     const reader = new FileReader();

//     reader.onload = (e) => {
//       const img = new Image();
      
//       img.onload = () => {
//         const canvas = document.createElement("canvas");
//         let { width, height } = img;
        
//         // Resize logic: Max width/height of 500px (perfect for logos)
//         const MAX_SIZE = 500;
        
//         if (width > MAX_SIZE || height > MAX_SIZE) {
//           if (width > height) {
//             height = Math.round((height / width) * MAX_SIZE);
//             width = MAX_SIZE;
//           } else {
//             width = Math.round((width / height) * MAX_SIZE);
//             height = MAX_SIZE;
//           }
//         }

//         canvas.width = width;
//         canvas.height = height;
        
//         const ctx = canvas.getContext("2d");
        
//         // Draw the resized image onto the canvas
//         ctx.drawImage(img, 0, 0, width, height);
        
//         // Compress to WebP format at 70% quality. 
//         // This keeps PNG-like transparency but drastically shrinks file size (usually < 50KB).
//         const compressedBase64 = canvas.toDataURL("image/webp", 0.7);
        
//         onChange(compressedBase64);
//       };
      
//       img.onerror = () => {
//         toast.error("Failed to process the image. Try a different file.");
//       };
      
//       img.src = e.target.result;
//     };

//     reader.readAsDataURL(file);
//   };

//   return (
//     <div className="flex flex-col gap-2">
//       {label && (
//         <label className="px-1 text-sm font-semibold text-slate-700">
//           {label}
//         </label>
//       )}

//       <label className="group flex cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center transition-all hover:border-[#3956BC] hover:bg-blue-50/40 active:scale-[0.99] sm:p-8">
//         {value ? (
//           <img
//             src={value}
//             className="h-24 w-24 object-contain shadow-sm transition-transform duration-300 group-hover:scale-105"
//             alt="Business logo preview"
//           />
//         ) : (
//           <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#3956BC]/20 bg-[#3956BC]/10 text-[#3956BC] transition-transform duration-300 group-hover:scale-105">
//             <ImageIcon size={24} />
//           </span>
//         )}

//         <span className="flex flex-col items-center gap-1">
//           <span className="text-sm font-semibold text-slate-900 group-hover:text-[#3956BC]">
//             {value ? "Change your logo" : "Upload your brand logo"}
//           </span>

//           <span className="text-xs font-medium text-slate-400">
//             PNG or JPG · Auto-compressed for fast loading
//           </span>
//         </span>

//         <input
//           type="file"
//           accept=".jpg,.jpeg,.png,.webp"
//           onChange={handleFile}
//           className="hidden"
//         />
//       </label>
//     </div>
//   );
// }

// /* =========================================================
//    Onboarding experience wrapper
// ========================================================= */

// function OnboardingExperience() {
//   const searchParams =
//     useSearchParams();

//   const plan =
//     searchParams.get("plan") === "pro"
//       ? "pro"
//       : "smart";

//   const hasGoogle =
//     searchParams.get("google") === "1" ||
//     searchParams.get("google") ===
//       "true";

//   const initialGoogleLink =
//     searchParams.get("g") || "";

//   return (
//     <BusinessForm
//       plan={plan}
//       hasGoogle={hasGoogle}
//       initialGoogleLink={
//         initialGoogleLink
//       }
//     />
//   );
// }

// /* =========================================================
//    Loading skeleton
// ========================================================= */

// function ConsoleSkeleton() {
//   return (
//     <div className="mx-auto flex min-h-[520px] w-full max-w-[1400px] items-center justify-center rounded-[2rem] border border-slate-200/70 bg-white shadow-sm">
//       <div className="flex flex-col items-center gap-3">
//         <Loader2
//           size={24}
//           className="animate-spin text-[#3956BC]"
//         />

//         <p className="text-sm font-semibold text-slate-400">
//           Loading your setup
//         </p>
//       </div>
//     </div>
//   );
// }

// /* =========================================================
//    Page
// ========================================================= */

// export default function Page() {
//   return (
//     <main
//       className="relative min-h-screen w-full overflow-x-hidden bg-[#f8fafc] px-3 py-4 sm:px-5 sm:py-6 lg:px-8 lg:py-8"
//       style={{
//         fontFamily:
//           "Poppins, ui-sans-serif, system-ui, sans-serif",
//       }}
//     >
//       <div
//         aria-hidden
//         className="pointer-events-none fixed inset-0 -z-10"
//       >
//         <div
//           className="absolute inset-0"
//           style={{
//             backgroundImage:
//               "radial-gradient(circle at 12% 6%, rgba(59,130,246,0.09), transparent 50%), radial-gradient(circle at 88% 4%, rgba(234,179,8,0.05), transparent 48%), radial-gradient(circle at 50% 100%, rgba(59,130,246,0.05), transparent 60%)",
//           }}
//         />
//       </div>

//       <Toaster
//         position="top-center"
//         toastOptions={{
//           style: {
//             background:
//               "rgba(255,255,255,0.96)",
//             backdropFilter:
//               "blur(12px)",
//             border:
//               "1px solid rgba(226,232,240,0.9)",
//             color: "#0f172a",
//             fontSize: "14px",
//             fontWeight: 600,
//             borderRadius: "14px",
//             boxShadow:
//               "0 20px 60px -15px rgba(15,23,42,0.16)",
//           },
//         }}
//       />

//       <Suspense fallback={<ConsoleSkeleton />}>
//         <OnboardingExperience />
//       </Suspense>
//     </main>
//   );
// }



"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

import {
  Loader2,
  Zap,
  Tags,ShieldCheck ,
  Youtube,
  RefreshCw,
  ArrowRight,
  Check ,
  QrCode,
  Globe,
  ImageIcon,
  ChevronDown,
  MessageSquare,
  Sparkles,
  MapPin,
  Building2,
  User,
  Phone,
  Mail,
  Briefcase,
  AlignLeft,
  Star,
  CheckCircle2,
  Lock,
  PartyPopper,
  Clock,
} from "lucide-react";

import CategorySelector from "../../components/common/CategorySelector";

/* =========================================================
   Brand icons
========================================================= */

function InstagramGlyph({ size = 14, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookGlyph({ size = 14, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

/* =========================================================
   Motion
========================================================= */

const EASE = [0.22, 0.61, 0.36, 1];

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: EASE,
    },
  },
};

function Reveal({ children, className = "mt-5" }) {
  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

/* =========================================================
   Configuration
========================================================= */

const DRAFT_KEY = "brandsync:onboarding:draft:v1";


/* =========================================================
   Main form
========================================================= */

export function BusinessForm({
  plan = "smart",
  hasGoogle = false,
  initialGoogleLink = "",
}) {
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [lastSaved, setLastSaved] = useState("Saved");
  const [isFetchingGoogle, setIsFetchingGoogle] = useState(false);

  const [dbCategories, setDbCategories] = useState([]);
  const [dbSubcategories, setDbSubcategories] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);

  const hydrated = useRef(false);
  const lastFetchedUrl = useRef("");
  const fieldRefs = useRef({});

  const [form, setForm] = useState({
    businessName: "",
    ownerName: "",
    category: "",
    categoryId: "",      // NEW
    subcategoryIds: [],  // NEW
    businessType: "",

    logoUrl: "",

    instagramUrl: "",
    facebookUrl: "",
    youtubeUrl: "",
    websiteUrl: "",

    whatsappNumber: "",
    emailAddress: "",

    googleMapsUrl: "",
    googlePlaceId: "",
    googleReviewUrl: initialGoogleLink || "",
    shippingAddress: "",
    city: "",
    state: "",
    shippingPincode: "",

    description: "",
    openTime: "",
    closeTime: "",
    weeklyOff: "",
  });

  /* =========================================================
     Field helpers
  ========================================================= */

  // const set = useCallback((key, value) => {
  //   setForm((previous) => ({
  //     ...previous,
  //     [key]: value,
  //   }));
  // }, []);

   // 1. new Add this useEffect right below your state declarations:
  useEffect(() => {
    async function fetchTaxonomy() {
      try {
        setIsLoadingCategories(true);
        const res = await fetch("/api/categories");
        const data = await res.json();
        
        if (data.categories) setDbCategories(data.categories);
        if (data.subcategories) setDbSubcategories(data.subcategories);
      } catch (error) {
        console.error("Failed to load categories:", error);
      } finally {
        setIsLoadingCategories(false);
      }
    }
    fetchTaxonomy();
  }, []);

  // 2. new Update your `set` useCallback to look like this:
  const set = useCallback((key, value) => {
    setForm((previous) => {
      const updated = { ...previous, [key]: value };

      // Auto-clear subcategories if main category changes
      if (key === "categoryId" && previous.categoryId !== value) {
        updated.subcategoryIds = [];
      }

      // Google Maps link is the source of truth for business data.
      // When it changes, clear the verified Place ID so the rest of
      // the form locks until the new Google business is successfully
      // resolved.
      if (
        key === "googleMapsUrl" &&
        previous.googleMapsUrl !== value
      ) {
        updated.googlePlaceId = "";
      }

      return updated;
    });
  }, []);

  const focusField = (key) => {
    const element = fieldRefs.current[key];

    if (!element) return;

    element.focus({
      preventScroll: true,
    });

    setTimeout(() => {
      element.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 50);
  };

  const validateUrl = (value) => {
    if (!value?.trim()) return true;

    try {
      const normalized = /^https?:\/\//i.test(value.trim())
        ? value.trim()
        : `https://${value.trim()}`;

      new URL(normalized);

      return true;
    } catch {
      return false;
    }
  };

  const validateEmail = (value) => {
    if (!value?.trim()) return true;

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      value.trim()
    );
  };

  const validatePhone = (value) => {
    const digits = String(value || "").replace(/\D/g, "");

    return digits.length >= 10 && digits.length <= 15;
  };

  const validatePincode = (value) => {
    return /^\d{6}$/.test(String(value || "").trim());
  };

//   const validateForm = () => {
//     const errors = [];

//     const businessName = form.businessName.trim();
//     const ownerName = form.ownerName.trim();
//     const category = form.category.trim();
//     const businessType = form.businessType.trim();
//     const whatsappNumber = form.whatsappNumber.trim();
//     const emailAddress = form.emailAddress.trim();
//     const shippingAddress = form.shippingAddress.trim();
//     const city = form.city.trim();
//     const state = form.state.trim();
//     const pincode = form.shippingPincode.trim();

//     if (!businessName || businessName.length < 2) {
//       errors.push({
//         key: "businessName",
//         message: "Please enter your business name.",
//       });
//     }

//     if (!ownerName || ownerName.length < 2) {
//       errors.push({
//         key: "ownerName",
//         message: "Please enter the owner's name.",
//       });
//     }

//     if (!category) {
//       errors.push({
//         key: "category",
//         message: "Please select a business category.",
//       });
//     }

//     // new Inside validateForm(), replace the old `const category = form.category.trim();` validation with this:
// // 1. First, check if they selected a main category
//     if (!form.categoryId) {
//       errors.push({ key: "categoryId", message: "Please select a business category." });
//     } else {
//       // 2. Check if this specific category actually HAS subcategories in the database
//       const availableSubcategories = dbSubcategories.filter(
//         (sub) => String(sub.categoryId) === String(form.categoryId)
//       );

//       // 3. ONLY throw an error if subcategories exist, but the user didn't pick one
//       if (availableSubcategories.length > 0 && (!form.subcategoryIds || form.subcategoryIds.length === 0)) {
//         errors.push({ key: "subcategoryIds", message: "Please select at least one subcategory." });
//       }
//     }

//     if (!businessType) {
//       errors.push({
//         key: "businessType",
//         message: "Please select your business type.",
//       });
//     }

//     if (!whatsappNumber) {
//       errors.push({
//         key: "whatsappNumber",
//         message: "Please enter a WhatsApp number.",
//       });
//     } else if (!validatePhone(whatsappNumber)) {
//       errors.push({
//         key: "whatsappNumber",
//         message: "Please enter a valid WhatsApp number.",
//       });
//     }

//     if (emailAddress && !validateEmail(emailAddress)) {
//       errors.push({
//         key: "emailAddress",
//         message: "Please enter a valid email address.",
//       });
//     }

//     if (!shippingAddress || shippingAddress.length < 8) {
//       errors.push({
//         key: "shippingAddress",
//         message: "Please enter your complete business address.",
//       });
//     }

//     if (!city) {
//       errors.push({
//         key: "city",
//         message: "Please enter your city.",
//       });
//     }

//     if (!state) {
//       errors.push({
//         key: "state",
//         message: "Please enter your state.",
//       });
//     }

//     if (!pincode) {
//       errors.push({
//         key: "shippingPincode",
//         message: "Please enter your 6-digit pincode.",
//       });
//     } else if (!validatePincode(pincode)) {
//       errors.push({
//         key: "shippingPincode",
//         message: "Please enter a valid 6-digit pincode.",
//       });
//     }

//     const optionalUrls = [
//       ["instagramUrl", form.instagramUrl, "Instagram link"],
//       ["facebookUrl", form.facebookUrl, "Facebook link"],
//       ["youtubeUrl", form.youtubeUrl, "YouTube link"],
//       ["websiteUrl", form.websiteUrl, "Website link"],
//     ];

//     for (const [key, value, label] of optionalUrls) {
//       if (value?.trim() && !validateUrl(value)) {
//         errors.push({
//           key,
//           message: `Please enter a valid ${label}.`,
//         });
//       }
//     }

//     if (
//       form.googleReviewUrl?.trim() &&
//       !validateUrl(form.googleReviewUrl)
//     ) {
//       errors.push({
//         key: "googleReviewUrl",
//         message: "Please enter a valid Google review link.",
//       });
//     }

//     if (errors.length > 0) {
//       const first = errors[0];

//       toast.error(first.message, {
//         duration: 4000,
//       });

//       focusField(first.key);

//       return false;
//     }

//     return true;
//   };

 
const validateForm = () => {
    console.log("2. STARTING VALIDATION. Current form state:", form);
    const errors = [];

    const businessName = (form.businessName || "").trim();
    const ownerName = (form.ownerName || "").trim();
    const businessType = (form.businessType || "").trim();
    const whatsappNumber = (form.whatsappNumber || "").trim();
    const emailAddress = (form.emailAddress || "").trim();
    const shippingAddress = (form.shippingAddress || "").trim();
    const city = (form.city || "").trim();
    const state = (form.state || "").trim();
    const pincode = String(form.shippingPincode || "").trim();

    if (!businessName || businessName.length < 2) {
      errors.push({ key: "businessName", message: "Please enter your business name." });
    }

    if (!ownerName || ownerName.length < 2) {
      errors.push({ key: "ownerName", message: "Please enter the owner's name." });
    }

    if (!form.categoryId) {
      errors.push({ key: "categoryId", message: "Please select a business category." });
    } else {
      const availableSubcategories = dbSubcategories.filter(
        (sub) => String(sub.categoryId) === String(form.categoryId)
      );
      if (availableSubcategories.length > 0 && (!form.subcategoryIds || form.subcategoryIds.length === 0)) {
        errors.push({ key: "subcategoryIds", message: "Please select at least one subcategory." });
      }
    }

    if (!businessType) {
      errors.push({ key: "businessType", message: "Please select your business type." });
    }

    if (!whatsappNumber) {
      errors.push({ key: "whatsappNumber", message: "Please enter a WhatsApp number." });
    } else if (!validatePhone(whatsappNumber)) {
      errors.push({ key: "whatsappNumber", message: "Please enter a valid WhatsApp number." });
    }

    if (emailAddress && !validateEmail(emailAddress)) {
      errors.push({ key: "emailAddress", message: "Please enter a valid email address." });
    }

    if (!shippingAddress || shippingAddress.length < 8) {
      errors.push({ key: "shippingAddress", message: "Please enter your complete business address." });
    }

    if (!city) {
      errors.push({ key: "city", message: "Please enter your city." });
    }

    if (!state) {
      errors.push({ key: "state", message: "Please enter your state." });
    }

    if (!pincode) {
      errors.push({ key: "shippingPincode", message: "Please enter your 6-digit pincode." });
    } else if (!validatePincode(pincode)) {
      errors.push({ key: "shippingPincode", message: "Please enter a valid 6-digit pincode." });
    }

    const optionalUrls = [
      ["instagramUrl", form.instagramUrl, "Instagram link"],
      ["facebookUrl", form.facebookUrl, "Facebook link"],
      ["youtubeUrl", form.youtubeUrl, "YouTube link"],
      ["websiteUrl", form.websiteUrl, "Website link"],
    ];

    for (const [key, value, label] of optionalUrls) {
      if (value?.trim() && !validateUrl(value)) {
        errors.push({ key, message: `Please enter a valid ${label}.` });
      }
    }

    const googleMapsUrl =
      String(form.googleMapsUrl || "").trim();

    if (!googleMapsUrl) {
      errors.push({
        key: "googleMapsUrl",
        message:
          "Please paste your Google Maps business link first.",
      });
    } else if (!validateUrl(googleMapsUrl)) {
      errors.push({
        key: "googleMapsUrl",
        message:
          "Please enter a valid Google Maps business link.",
      });
    } else if (!form.googlePlaceId?.trim()) {
      errors.push({
        key: "googleMapsUrl",
        message:
          "Please wait for Google business details to load before continuing.",
      });
    }

    if (form.googleReviewUrl?.trim() && !validateUrl(form.googleReviewUrl)) {
      errors.push({ key: "googleReviewUrl", message: "Please enter a valid Google review link." });
    }

    if (errors.length > 0) {
      console.warn("3. VALIDATION FAILED! Errors found:", errors);
      const first = errors[0];
      toast.error(first.message, { duration: 4000 });
      focusField(first.key);
      return false;
    }

    console.log("3. VALIDATION PASSED!");
    return true;
  };


  /* =========================================================
     Google Maps business auto-fill

     Paste a Google Maps business link such as:
     https://maps.app.goo.gl/...

     The business-details API returns:
     - placeId
     - businessName
     - address
     - city
     - state
     - pincode
     - website

     Those values are automatically written into the form.
  ========================================================= */

  useEffect(() => {
    const mapLink = form.googleMapsUrl?.trim();

    if (!mapLink) return;

    const isGoogleMapsLink =
      mapLink.includes("maps") ||
      mapLink.includes("g.page") ||
      mapLink.includes("google.com");

    if (!isGoogleMapsLink) return;

    if (mapLink === lastFetchedUrl.current) {
      return;
    }

    const timer = setTimeout(async () => {
      setIsFetchingGoogle(true);
      lastFetchedUrl.current = mapLink;

      try {
        const res = await fetch(
          "/api/test/business-details",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              mapLink,
            }),
          }
        );

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          throw new Error(
            data?.error ||
              "Unable to fetch business details from Google."
          );
        }

        setForm((previous) => ({
          ...previous,
          googleMapsUrl: mapLink,
          googlePlaceId:
            data.placeId || previous.googlePlaceId || "",
          googleReviewUrl:
            data.googleReviewUrl || previous.googleReviewUrl || "",
          businessName:
            data.businessName || previous.businessName || "",
          shippingAddress:
            data.address || previous.shippingAddress || "",
          city:
            data.city || previous.city || "",
          state:
            data.state || previous.state || "",
          shippingPincode:
            data.pincode || previous.shippingPincode || "",
          websiteUrl:
            data.website || previous.websiteUrl || "",
        }));

        toast.success(
          "Business details imported from Google.",
          { duration: 3000 }
        );
      } catch (error) {
        console.error(
          "GOOGLE_MAP_AUTO_FILL_ERROR:",
          error
        );

        toast.error(
          error?.message ||
            "Could not fetch business details from Google.",
          { duration: 3500 }
        );
      } finally {
        setIsFetchingGoogle(false);
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [form.googleMapsUrl]);

  /* =========================================================
     Existing Google review-link auto-fill

     Keep the existing functionality so an existing review
     link can still populate address/hours when the legacy
     endpoint is available.
  ========================================================= */

  useEffect(() => {
    const url = form.googleReviewUrl?.trim();

    if (!url) return;

    if (!url.includes("google") && !url.includes("g.page")) {
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await fetch("/api/fetch-google-place", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            url,
          }),
        });

        const data = await res.json().catch(() => ({}));

        if (data.success) {
          setForm((previous) => ({
            ...previous,
            shippingAddress:
              data.address || previous.shippingAddress,
            city:
              data.city || previous.city,
            state:
              data.state || previous.state,
            shippingPincode:
              data.pincode || previous.shippingPincode,
            description:
              data.description || previous.description,
          }));

          if (
            Array.isArray(data.hours) &&
            data.hours.length > 0
          ) {
            let parsedOpen = "";
            let parsedClose = "";
            let closedDay = "";

            const formatTo24Hr = (time12h) => {
              const match = time12h.match(
                /(\d+)(?::(\d+))?\s*(AM|PM)/i
              );

              if (!match) return "";

              let [, hours, minutes, period] = match;

              hours = parseInt(hours, 10);
              minutes = minutes || "00";

              if (
                period.toUpperCase() === "PM" &&
                hours !== 12
              ) {
                hours += 12;
              }

              if (
                period.toUpperCase() === "AM" &&
                hours === 12
              ) {
                hours = 0;
              }

              return `${hours.toString().padStart(2, "0")}:${minutes}`;
            };

            data.hours.forEach((dayStr) => {
              const parts = dayStr.split(/:\s(.+)/);

              if (parts.length < 2) return;

              const day = parts[0].trim();
              const timeText = parts[1].trim();

              if (timeText.toLowerCase() === "closed") {
                closedDay = day;
                return;
              }

              if (!parsedOpen) {
                const times = timeText
                  .split(/[-–—]/)
                  .map((item) => item.trim());

                if (times.length >= 2) {
                  parsedOpen = formatTo24Hr(times[0]);
                  parsedClose = formatTo24Hr(times[1]);
                }
              }
            });

            setForm((previous) => ({
              ...previous,
              openTime:
                parsedOpen || previous.openTime,
              closeTime:
                parsedClose || previous.closeTime,
              weeklyOff:
                closedDay || previous.weeklyOff,
            }));
          }

          toast.success(
            "Business details imported from Google.",
            { duration: 3000 }
          );
        }
      } catch (error) {
        console.error(
          "Google review auto-fill error:",
          error
        );
      }
    }, 900);

    return () => clearTimeout(timer);
  }, [form.googleReviewUrl]);

  /* =========================================================
     Restore draft/signup information
  ========================================================= */

  useEffect(() => {
    let mergedData = {};

    try {
      const raw =
        window.localStorage.getItem(DRAFT_KEY);

      if (raw) {
        mergedData = JSON.parse(raw);
        setLastSaved("Draft restored");
      }
    } catch (error) {
      console.error(
        "Draft restore failed:",
        error
      );
    }

    try {
      const pendingRaw =
        window.sessionStorage.getItem(
          "pending_signup"
        );

      if (pendingRaw) {
        const pending =
          JSON.parse(pendingRaw);

        if (!mergedData.ownerName) {
          mergedData.ownerName =
            pending.ownerName || "";
        }

        if (!mergedData.businessName) {
          mergedData.businessName =
            pending.businessName || "";
        }

        if (!mergedData.emailAddress) {
          mergedData.emailAddress =
            pending.email || "";
        }
      }
    } catch (error) {
      console.error(
        "Signup data restore failed:",
        error
      );
    }

    if (initialGoogleLink) {
      mergedData.googleReviewUrl =
        initialGoogleLink;

      mergedData.isGoogleRegistered =
        hasGoogle;
    }

    if (
      Object.keys(mergedData).length > 0
    ) {
      setForm((previous) => ({
        ...previous,
        ...mergedData,
      }));
    }

    hydrated.current = true;
  }, [initialGoogleLink, hasGoogle]);

  /* =========================================================
     Auto save
  ========================================================= */

  useEffect(() => {
    if (!hydrated.current) return;

    setLastSaved("Saving...");

    const timeout = setTimeout(() => {
      try {
        window.localStorage.setItem(
          DRAFT_KEY,
          JSON.stringify(form)
        );

        setLastSaved("Saved");
      } catch (error) {
        console.error(
          "Draft save failed:",
          error
        );
      }
    }, 800);

    return () => clearTimeout(timeout);
  }, [form]);

const handleFinalSubmit = async () => {
    console.log("1. Submit process started!");
    
    if (loading) {
      console.log("Process stopped: already loading.");
      return;
    }

    console.log("2. Running form validation...");

    if (!form.googleMapsUrl?.trim() || !form.googlePlaceId?.trim()) {
      toast.error(
        "Please add and verify your Google Maps business link before continuing.",
        { duration: 4000 }
      );
      focusField("googleMapsUrl");
      return;
    }

    if (!validateForm()) {
      console.log("Process stopped: Validation failed.");
      return;
    }

    console.log("3. Validation passed! Starting API request...");
    setLoading(true);

    const toastId = toast.loading("Saving your business setup...");

    try {
      const sanitizeUrl = (url) => {
        if (!url) return "";
        const trimmed = String(url).trim();
        if (/^javascript:/i.test(trimmed)) return "";
        if (!/^https?:\/\//i.test(trimmed)) return `https://${trimmed}`;
        return trimmed;
      };

      const pendingSignupRaw = window.sessionStorage.getItem("pending_signup");
      let pendingSignup = null;

      try {
        if (pendingSignupRaw) {
          pendingSignup = JSON.parse(pendingSignupRaw);
        }
      } catch (error) {
        console.error("Pending signup parse failed:", error);
      }

      console.log("4. Building payload securely...");
      
      // CRASH-PROOF PAYLOAD: Wrapped everything in String( ... || "")
      const safePayload = {
        businessName: String(form.businessName || "").replace(/[<>]/g, "").trim(),
        ownerName: String(form.ownerName || "").replace(/[<>]/g, "").trim(),

        // NEW: Database IDs mapped correctly
        categoryId: Number(form.categoryId),
        subcategoryIds: (form.subcategoryIds || []).map(Number),

        businessType: form.businessType || "Service Based",
        
        description: form.description ? String(form.description).replace(/[<>]/g, "").trim() : "",
        logoUrl: form.logoUrl || "",
        whatsappNumber: String(form.whatsappNumber || "").trim(),
        emailAddress: String(form.emailAddress || "").trim(),
        instagramUrl: sanitizeUrl(form.instagramUrl),
        facebookUrl: sanitizeUrl(form.facebookUrl),
        youtubeUrl: sanitizeUrl(form.youtubeUrl),
        websiteUrl: sanitizeUrl(form.websiteUrl),
        shippingAddress: String(form.shippingAddress || "").trim(),
        city: String(form.city || "").trim(),
        state: String(form.state || "").trim(),
        shippingPincode: String(form.shippingPincode || "").trim(),
        googleMapsUrl: sanitizeUrl(form.googleMapsUrl),
        googlePlaceId: String(form.googlePlaceId || "").trim(),
        googleReviewUrl: sanitizeUrl(form.googleMapsUrl),
        openTime: form.openTime || "10:00",
        closeTime: form.closeTime || "21:00",
        weeklyOff: form.weeklyOff || "",
        signupData: pendingSignup,
        hasGoogle: Boolean(form.googleMapsUrl),
      };

      console.log("5. Payload built successfully:", safePayload);

      const res = await fetch("/api/onboarding/complete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(safePayload),
      });

      console.log("6. API response received, status:", res.status);

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Unable to complete your setup.");
      }

      console.log("7. Success! Cleaning up...");
      window.sessionStorage.removeItem("pending_signup");

      try {
        window.localStorage.removeItem(DRAFT_KEY);
      } catch {}

      toast.dismiss(toastId);
      toast.success("Setup complete. Redirecting to pricing...", {
        duration: 2500,
      });

      setCompleted(true);

      if (pendingSignup) {
        await signIn("credentials", {
          email: pendingSignup.email,
          password: pendingSignup.password,
          redirect: false,
        }).catch(() => {});
      }

      setTimeout(() => {
        window.location.href = "/pricing";
      }, 800);
      
    } catch (error) {
      console.error("X. ONBOARDING_SUBMIT_ERROR:", error);
      toast.dismiss(toastId);
      toast.error(error.message || "Something went wrong while saving your setup.", {
        duration: 5000,
      });
      setLoading(false);
    }
  };

//new Add this right above `return (`
  const activeSubcategories = dbSubcategories.filter(
    (sub) => String(sub.categoryId) === String(form.categoryId)
  );

  /* =========================================================
     Main UI
  ========================================================= */

  return (
    <div
      className="w-full font-['Poppins',sans-serif]"
      style={{
        fontFamily:
          "Poppins, ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <div className="mx-auto w-full max-w-8xl">
        <div className="grid min-h-[calc(100dvh-32px)] overflow-hidden  border border-slate-200/70 bg-white shadow-[0_25px_80px_-30px_rgba(15,23,42,0.18)] lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)]">
          {/* ===================================================
              SIDEBAR
          ==================================================== */}
          <aside className="relative overflow-hidden border-b border-slate-200 bg-slate-50/70 lg:border-b-0 lg:border-r">
            <div className="relative flex h-full flex-col p-5 sm:p-6 lg:sticky lg:top-0 lg:h-screen lg:p-7 xl:p-8">
              <div className="pointer-events-none absolute inset-0">
                <div
                  className="absolute inset-0 opacity-70"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 20% 0%, rgba(59,130,246,0.08), transparent 55%), radial-gradient(circle at 90% 100%, rgba(234,179,8,0.05), transparent 55%)",
                  }}
                />
              </div>

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4 lg:block">
                  <img
                    src="/whitebglogo.png"
                    alt="BrandSync"
                    className="h-9 w-auto object-contain sm:h-10 lg:h-12"
                  />

                  
                </div>

                <div className="mt-8 hidden lg:block">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#3956BC]">
                    <Sparkles size={14} />
                    BrandSync onboarding
                  </div>

                  <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">
                    Complete your business profile
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    Add the information BrandSync needs to build your
                    AI-powered digital presence, review engine and
                    marketing workspace.
                  </p>
                </div>

                {/* Benefits */}
                <div className="mt-8 hidden space-y-3 lg:block">
                  <SideCheck
                    label={
                      hasGoogle
                        ? "Google is connected"
                        : "Google connection can be added"
                    }
                  />

                  <SideCheck label="AI website and digital card ready" />

                  <SideCheck label="Brand Studio setup ready" />

                  <SideCheck label="WhatsApp customer tools ready" />
                </div>
              </div>

            </div>
          </aside>

          {/* ===================================================
              FORM CONTENT
          ==================================================== */}
          <section className="flex min-w-0 flex-col bg-white px-3 md:px-1">
            {/* Status */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-100 bg-white/90 px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                <span className="relative flex h-2 w-2">
                  {lastSaved === "Saving..." ? (
                    <>
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
                    </>
                  ) : (
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  )}
                </span>

                <span>{lastSaved}</span>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                <Lock size={12} />
                Your draft is saved
              </div>
            </div>

      {/* Form */}
            <form
              noValidate // <--- ADD THIS LINE HERE
              onSubmit={(event) => {
                event.preventDefault();
                handleFinalSubmit();
              }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-9 xl:px-10">
                <div className="mx-auto w-full max-w-[1000px] space-y-8">
                  {/* Intro */}
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 12,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: 0.45,
                      ease: EASE,
                    }}
                  >
              

                    <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                      Tell us about your business
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                      Add your core business information first. We'll use it
                      across your BrandSync workspace, digital card,
                      reputation tools and AI marketing features.
                    </p>
                  </motion.div>
                     {/* =====================================================
                        GOOGLE MAPS BUSINESS LINK
                    ===================================================== */}
                    <div className="mb-5 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 sm:p-5">
                      <div className="mb-4 flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
                          {isFetchingGoogle ? (
                            <RefreshCw
                              size={17}
                              className="animate-spin"
                            />
                          ) : (
                            <MapPin size={17} />
                          )}
                        </div>

                        <div>
                          <h3 className="text-sm font-semibold text-slate-900">
                            Google Maps business link
                          </h3>

                          <p className="mt-1 text-xs leading-5 text-slate-500">
                            Paste your Google Maps business link and BrandSync will automatically fill the business name, address, city, state, pincode and website.
                          </p>
                        </div>
                      </div>

                      <InputField
                        fieldKey="googleMapsUrl"
                        label="Google Maps link"
                        leftIcon={
                          <MapPin
                            size={14}
                            className="text-emerald-600"
                          />
                        }
                        value={form.googleMapsUrl}
                        onChange={(value) =>
                          set("googleMapsUrl", value)
                        }
                        placeholder="https://maps.app.goo.gl/..."
                        refObject={fieldRefs}
                      />

                      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs font-medium text-emerald-700">
                          Example: maps.app.goo.gl/your-business-link
                        </p>

                        {isFetchingGoogle && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                            <RefreshCw
                              size={12}
                              className="animate-spin"
                            />
                            Fetching business details
                          </span>
                        )}
                      </div>

                      {form.googlePlaceId ? (
                        <div className="mt-4 flex flex-col gap-2 rounded-xl border border-emerald-100 bg-white px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex min-w-0 items-center gap-2">
                            <CheckCircle2
                              size={15}
                              className="shrink-0 text-emerald-600"
                            />
                            <span className="text-xs font-semibold text-emerald-700">
                              Google business verified. The form is unlocked.
                            </span>
                          </div>

                          <span className="max-w-full truncate font-mono text-[10px] text-slate-400">
                            {form.googlePlaceId}
                          </span>
                        </div>
                      ) : (
                        <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-100 bg-amber-50 px-3 py-2.5 text-xs font-semibold text-amber-700">
                          <Lock size={13} className="shrink-0" />
                          Add a valid Google Maps business link above to unlock the rest of the form.
                        </div>
                      )}

                    </div>

                    <fieldset
                      disabled={!form.googlePlaceId}
                      className={`mt-8 min-w-0 transition-all duration-300 ${
                        form.googlePlaceId
                          ? "opacity-100"
                          : "pointer-events-none opacity-45"
                      }`}
                    >

{/* Business info */}
                  <Reveal>
                    <SectionLabel
                      icon={<Building2 size={14} />}
                      label="Business details"
                      badge="Required"
                      desc="Tell us how customers identify and understand your business."
                    />

                    {/* CHANGED: Fixed the grid to 2 columns on desktop with better spacing */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
                      
                      {/* Row 1: Left */}
                      <InputField
                        fieldKey="businessName"
                        label="Business name"
                        leftIcon={<Building2 size={14} />}
                        value={form.businessName}
                        onChange={(value) => set("businessName", value)}
                        placeholder="Example: ABB Corp"
                        required
                        refObject={fieldRefs}
                      />

                      {/* Row 1: Right */}
                      <InputField
                        fieldKey="ownerName"
                        label="Owner name"
                        leftIcon={<User size={14} />}
                        value={form.ownerName}
                        onChange={(value) => set("ownerName", value)}
                        placeholder="Your full name"
                        required
                        refObject={fieldRefs}
                      />

                      {/* Row 2: Left (Category) */}
                      <div className="flex w-full flex-col gap-2.5">
                        <label className="px-1 text-sm font-semibold text-slate-700">
                          Business category <span className="ml-1 text-red-500">*</span>
                        </label>
                        <div className="group relative">
                          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                            {isLoadingCategories ? <Loader2 size={14} className="animate-spin" /> : <Building2 size={14} />}
                          </span>
                          <select
                            required
                            ref={(el) => { if (fieldRefs.current) fieldRefs.current["categoryId"] = el; }}
                            value={form.categoryId}
                            onChange={(e) => set("categoryId", e.target.value)}
                            className="w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pl-10 pr-10 text-sm font-semibold text-slate-900 outline-none transition-all focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 lg:py-3.5 lg:text-base capitalize"
                            disabled={isLoadingCategories}
                          >
                            <option value="">Select a category</option>
                            {dbCategories.map((cat) => (
                              <option key={cat.id} value={cat.id}>
                                {cat.name}
                              </option>
                            ))}
                          </select>
                          <ChevronDown size={15} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        </div>
                      </div>

                      {/* Row 2: Right (Business Type) */}
                      <SelectField
                        fieldKey="businessType"
                        label="Business type"
                        leftIcon={<Briefcase size={14} />}
                        value={form.businessType}
                        onChange={(value) => set("businessType", value)}
                        options={[
                          "",
                          "Product Based",
                          "Service Based",
                          "Product & Service Based",
                        ]}
                        required
                        refObject={fieldRefs}
                        className="lg:mt-0.5" // Minor alignment fix for desktop
                      />

                      {/* Row 3: Full Width Subcategories */}
                      {form.categoryId && activeSubcategories.length > 0 && (
                        <motion.div 
                          initial={{ opacity: 0, y: -10 }} 
                          animate={{ opacity: 1, y: 0 }} 
                          // CHANGED: md:col-span-2 makes this box span the full width of the desktop layout!
                          className="md:col-span-2 mt-2 rounded-2xl border border-blue-100 bg-gradient-to-b from-blue-50/50 to-transparent p-4 sm:p-5 lg:p-6 lg:shadow-sm"
                        >
                          <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                            <div>
                              <div className="flex items-center gap-2 mb-1.5">
                                <Tags size={15} className="text-[#3956BC]" />
                                <h3 className="text-sm font-semibold text-slate-900">
                                  Select subcategories <span className="text-red-500">*</span>
                                </h3>
                              </div>
                              <p className="text-xs text-slate-500 ml-6">Select all that apply to your business.</p>
                            </div>

                            {/* Desktop Selection Counter */}
                            <div className="ml-6 sm:ml-0 shrink-0">
                              <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                                form.subcategoryIds.length > 0 
                                  ? "bg-blue-100 text-[#3956BC]" 
                                  : "bg-slate-100 text-slate-500"
                              }`}>
                                {form.subcategoryIds.length} selected
                              </span>
                            </div>
                          </div>
                          
                          <div 
                            className="flex flex-wrap gap-2.5 ml-0 sm:ml-6"
                            ref={(el) => { if (fieldRefs.current) fieldRefs.current["subcategoryIds"] = el; }}
                            tabIndex={-1} 
                          >
                            {activeSubcategories.map((sub) => {
                              const isSelected = form.subcategoryIds.includes(sub.id);
                              return (
                                <button
                                  key={sub.id}
                                  type="button"
                                  onClick={() => {
                                    const next = isSelected
                                      ? form.subcategoryIds.filter((id) => id !== sub.id)
                                      : [...form.subcategoryIds, sub.id];
                                    set("subcategoryIds", next);
                                  }}
                                  className={`group relative inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all duration-200 lg:px-4 lg:py-2.5 ${
                                    isSelected
                                      ? "border-[#3956BC] bg-[#3956BC] text-white shadow-md shadow-[#3956BC]/20 ring-2 ring-[#3956BC]/20 ring-offset-1"
                                      : "border-slate-200 bg-white text-slate-600 hover:border-[#3956BC]/40 hover:bg-blue-50/30 hover:text-slate-900"
                                  }`}
                                >
                                  {isSelected ? (
                                    <Check size={15} strokeWidth={3} className="text-white shrink-0" />
                                  ) : (
                                    <div className="h-3.5 w-3.5 shrink-0 rounded border border-slate-300 bg-slate-50 transition-colors group-hover:border-[#3956BC]/50 group-hover:bg-white" />
                                  )}
                                  <span className="capitalize">{sub.name}</span>
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}

                    </div>
                  </Reveal>

                  {/* Brand */}
                  <Reveal>
                    <SectionLabel
                      icon={<Sparkles size={14} />}
                      label="Brand identity"
                      desc="Your logo will be used across your digital brand experience."
                    />

                    <ImageUpload
                      label="Brand logo"
                      value={form.logoUrl}
                      onChange={(value) =>
                        set(
                          "logoUrl",
                          value
                        )
                      }
                    />
                  </Reveal>

                  {/* Social */}
                  <Reveal>
                    <SectionLabel
                      icon={<Globe size={14} />}
                      label="Social presence"
                      desc="Connect your website and social profiles so your customers can find you easily."
                    />

                    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <InputField
                          label="Instagram"
                          leftIcon={
                            <InstagramGlyph size={14} />
                          }
                          value={
                            form.instagramUrl
                          }
                          onChange={(value) =>
                            set(
                              "instagramUrl",
                              value
                            )
                          }
                          placeholder="instagram.com/yourbusiness"
                        />

                        <InputField
                          label="Facebook"
                          leftIcon={
                            <FacebookGlyph size={14} />
                          }
                          value={
                            form.facebookUrl
                          }
                          onChange={(value) =>
                            set(
                              "facebookUrl",
                              value
                            )
                          }
                          placeholder="facebook.com/yourbusiness"
                        />

                        <InputField
                          label="YouTube"
                          leftIcon={
                            <Youtube
                              size={14}
                            />
                          }
                          value={
                            form.youtubeUrl
                          }
                          onChange={(value) =>
                            set(
                              "youtubeUrl",
                              value
                            )
                          }
                          placeholder="youtube.com/@yourbusiness"
                        />

                        <InputField
                          label="Website"
                          leftIcon={
                            <Globe size={14} />
                          }
                          value={
                            form.websiteUrl
                          }
                          onChange={(value) =>
                            set(
                              "websiteUrl",
                              value
                            )
                          }
                          placeholder="yourbusiness.com"
                        />
                      </div>
                    </div>
                  </Reveal>

                  {/* Contact */}
                  <Reveal>
                    <SectionLabel
                      icon={<Phone size={14} />}
                      label="Primary contact"
                      badge="Required"
                      desc="We'll use this information for account communication and customer workflows."
                    />

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <InputField
                        fieldKey="whatsappNumber"
                        label="WhatsApp number"
                        leftIcon={
                          <MessageSquare size={14} />
                        }
                        value={
                          form.whatsappNumber
                        }
                        onChange={(value) =>
                          set(
                            "whatsappNumber",
                            value
                          )
                        }
                        placeholder="+91 98765 43210"
                        required
                        refObject={fieldRefs}
                        inputMode="tel"
                      />

                      <InputField
                        fieldKey="emailAddress"
                        label="Email address"
                        leftIcon={<Mail size={14} />}
                        type="email"
                        value={
                          form.emailAddress
                        }
                        onChange={(value) =>
                          set(
                            "emailAddress",
                            value
                          )
                        }
                        placeholder="hello@yourbusiness.com"
                        refObject={fieldRefs}
                      />
                    </div>
                  </Reveal>

                  {/* Location */}
                  <Reveal>
                    <SectionLabel
                      icon={<MapPin size={14} />}
                      label="Location details"
                      badge="Required"
                      desc="Your location helps BrandSync build local marketing and review experiences."
                    />

                    <TextAreaField
                      fieldKey="shippingAddress"
                      label="Business address"
                      value={
                        form.shippingAddress
                      }
                      onChange={(value) =>
                        set(
                          "shippingAddress",
                          value
                        )
                      }
                      placeholder="Building, street, area, landmark"
                      required
                      maxLength={220}
                      refObject={fieldRefs}
                    />

                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                      <InputField
                        fieldKey="city"
                        label="City"
                        value={form.city}
                        onChange={(value) =>
                          set(
                            "city",
                            value
                          )
                        }
                        placeholder="Mumbai"
                        required
                        refObject={fieldRefs}
                      />

                      <InputField
                        fieldKey="state"
                        label="State"
                        value={form.state}
                        onChange={(value) =>
                          set(
                            "state",
                            value
                          )
                        }
                        placeholder="Maharashtra"
                        required
                        refObject={fieldRefs}
                      />

                      <InputField
                        fieldKey="shippingPincode"
                        label="Pincode"
                        leftIcon={
                          <MapPin size={14} />
                        }
                        value={
                          form.shippingPincode
                        }
                        onChange={(value) =>
                          set(
                            "shippingPincode",
                            value.replace(
                              /\D/g,
                              ""
                            ).slice(0, 6)
                          )
                        }
                        placeholder="400001"
                        required
                        inputMode="numeric"
                        maxLength={6}
                        refObject={fieldRefs}
                      />
                    </div>
                  </Reveal>

                  {/* Description and hours */}
                  <Reveal>
                    <SectionLabel
                      icon={<AlignLeft size={14} />}
                      label="Business description"
                      desc="This helps BrandSync create relevant AI content for your business."
                    />

                    <TextAreaField
                      label="About your business"
                      value={form.description}
                      onChange={(value) =>
                        set(
                          "description",
                          value
                        )
                      }
                      placeholder="Tell customers what you offer, who you serve and what makes your business different."
                      maxLength={500}
                    />

                    <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                      <div className="mb-4 flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-slate-700 shadow-sm">
                          <Clock size={15} />
                        </div>

                        <div>
                          <h3 className="text-sm font-semibold text-slate-900">
                            Operating hours
                          </h3>

                          <p className="mt-0.5 text-xs text-slate-500">
                            Help customers understand when you're available.
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <InputField
                          type="time"
                          label="Opening time"
                          value={
                            form.openTime
                          }
                          onChange={(value) =>
                            set(
                              "openTime",
                              value
                            )
                          }
                        />

                        <InputField
                          type="time"
                          label="Closing time"
                          value={
                            form.closeTime
                          }
                          onChange={(value) =>
                            set(
                              "closeTime",
                              value
                            )
                          }
                        />

                        <SelectField
                          label="Weekly off"
                          value={
                            form.weeklyOff
                          }
                          onChange={(value) =>
                            set(
                              "weeklyOff",
                              value
                            )
                          }
                          options={[
                            "",
                            "Monday",
                            "Tuesday",
                            "Wednesday",
                            "Thursday",
                            "Friday",
                            "Saturday",
                            "Sunday",
                          ]}
                        />
                      </div>
                    </div>
                  </Reveal>

                  {/* Submit */}
                  <Reveal>
                    <div className="border-t border-slate-100 pt-6">
                      <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#3956BC] shadow-sm">
                              <ShieldCheck size={17} />
                            </div>

                            <div>
                              <p className="text-sm font-semibold text-slate-900">
                                Ready to finish your setup?
                              </p>

                              <p className="mt-1 text-xs leading-5 text-slate-500">
                                Your information is saved securely and can be
                                used to personalize your BrandSync workspace.
                              </p>
                            </div>
                          </div>

                          {/* <button
                            type="submit"
                            disabled={loading}
                            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f172a] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition-all hover:bg-black active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                          >
                            {loading ? (
                              <>
                                <Loader2
                                  size={16}
                                  className="animate-spin"
                                />
                                Setting up
                              </>
                            ) : (
                              <>
                                <Zap
                                  size={15}
                                  fill="currentColor"
                                  className="text-amber-400"
                                />
                                Finish setup
                                <ArrowRight
                                  size={15}
                                  className="transition-transform group-hover:translate-x-0.5"
                                />
                              </>
                            )}
                          </button> */}

<button
  type="button"
  onClick={(e) => {
    e.preventDefault();
    console.log("1. FINISH BUTTON CLICKED!");
    handleFinalSubmit();
  }}
  disabled={loading}
  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f172a] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition-all hover:bg-black active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
>
  {loading ? (
    <>
      <Loader2 size={16} className="animate-spin" />
      Setting up
    </>
  ) : (
    <>
      <Zap size={15} fill="currentColor" className="text-amber-400" />
      Finish setup
      <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
    </>
  )}
</button>

                        </div>

                        <div className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold text-slate-400">
                          <Lock size={11} />
                          Your information is stored securely
                        </div>
                      </div>
                    </div>
                  </Reveal>
                    </fieldset>
                </div>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   Section label
========================================================= */

function SectionLabel({
  icon,
  label,
  badge,
  desc,
}) {
  return (
    <div className="mb-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#3956BC]/20 bg-[#3956BC]/10 text-[#3956BC]">
          {icon}
        </span>

        <h3 className="text-base font-semibold tracking-tight text-slate-900">
          {label}
        </h3>

        {badge && (
          <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-600">
            {badge}
          </span>
        )}
      </div>

      {desc && (
        <p className="ml-10 mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          {desc}
        </p>
      )}
    </div>
  );
}

/* =========================================================
   Sidebar check
========================================================= */

function SideCheck({ label }) {
  return (
    <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
      <CheckCircle2
        size={15}
        className="shrink-0 text-emerald-500"
      />
      {label}
    </div>
  );
}

/* =========================================================
   Input
========================================================= */

function InputField({
  fieldKey,
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  required = false,
  leftIcon,
  className = "",
  refObject,
  inputMode,
  maxLength,
}) {
  const hasValue = Boolean(value);

  return (
    <div
      className={`flex w-full flex-col gap-2 ${className}`}
    >
      {label && (
        <label className="px-1 text-sm font-semibold text-slate-700">
          {label}
          {required && (
            <span className="ml-1 text-red-500">
              *
            </span>
          )}
        </label>
      )}

      <div className="group relative">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#3956BC]">
            {leftIcon}
          </span>
        )}

        <input
          ref={(element) => {
            if (
              fieldKey &&
              refObject
            ) {
              refObject.current[fieldKey] =
                element;
            }
          }}
          type={type}
          value={value}
          required={required}
          inputMode={inputMode}
          maxLength={maxLength}
          onChange={(event) =>
            onChange(event.target.value)
          }
          placeholder={placeholder}
          className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 ${
            leftIcon ? "pl-10" : ""
          } ${
            hasValue
              ? "border-slate-300"
              : ""
          }`}
        />
      </div>
    </div>
  );
}

/* =========================================================
   Textarea
========================================================= */

function TextAreaField({
  fieldKey,
  label,
  value,
  onChange,
  placeholder,
  required = false,
  maxLength = 400,
  refObject,
}) {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="px-1 text-sm font-semibold text-slate-700">
          {label}
          {required && (
            <span className="ml-1 text-red-500">
              *
            </span>
          )}
        </label>
      )}

      <textarea
        ref={(element) => {
          if (
            fieldKey &&
            refObject
          ) {
            refObject.current[fieldKey] =
              element;
          }
        }}
        required={required}
        value={value}
        maxLength={maxLength}
        onChange={(event) =>
          onChange(event.target.value)
        }
        placeholder={placeholder}
        className="min-h-[120px] w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold leading-6 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10"
      />

      <div className="flex items-center justify-between px-1 text-xs font-medium text-slate-400">
        <span className="flex items-center gap-1.5">
          <AlignLeft size={11} />
          Plain text
        </span>

        <span>
          {(value || "").length}/{maxLength}
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   Select
========================================================= */

function SelectField({
  fieldKey,
  label,
  value,
  onChange,
  options,
  suffix = "",
  leftIcon,
  className = "",
  required = false,
  refObject,
}) {
  return (
    <div
      className={`flex w-full flex-col gap-2 ${className}`}
    >
      {label && (
        <label className="px-1 text-sm font-semibold text-slate-700">
          {label}
          {required && (
            <span className="ml-1 text-red-500">
              *
            </span>
          )}
        </label>
      )}

      <div className="group relative">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#3956BC]">
            {leftIcon}
          </span>
        )}

        <select
          ref={(element) => {
            if (
              fieldKey &&
              refObject
            ) {
              refObject.current[fieldKey] =
                element;
            }
          }}
          value={value}
          required={required}
          onChange={(event) =>
            onChange(event.target.value)
          }
          className={`w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 text-sm font-semibold text-slate-900 outline-none transition-all focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 ${
            leftIcon ? "pl-10" : ""
          }`}
        >
          {options.map((option) => (
            <option
              key={option}
              value={option}
            >
              {option || `Select ${label.toLowerCase()}`}
              {suffix}
            </option>
          ))}
        </select>

        <ChevronDown
          size={15}
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#3956BC]"
        />
      </div>
    </div>
  );
}


/* =========================================================
   Logo upload (Auto-compressing) new
========================================================= */

function ImageUpload({
  label,
  value,
  onChange,
}) {
  const handleFile = (event) => {
    const file = event.target.files?.[0];
    
    // Clear the input so the user can select the same file again if needed
    event.target.value = "";

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/jpg", "image/webp"].includes(file.type)) {
      toast.error("Please upload a PNG, JPG, or WEBP image.");
      return;
    }

    // A generous 10MB upper limit just to prevent the user's browser tab from freezing
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File is too massive. Please choose an image under 10MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();
      
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let { width, height } = img;
        
        // Resize logic: Max width/height of 500px (perfect for logos)
        const MAX_SIZE = 500;
        
        if (width > MAX_SIZE || height > MAX_SIZE) {
          if (width > height) {
            height = Math.round((height / width) * MAX_SIZE);
            width = MAX_SIZE;
          } else {
            width = Math.round((width / height) * MAX_SIZE);
            height = MAX_SIZE;
          }
        }

        canvas.width = width;
        canvas.height = height;
        
        const ctx = canvas.getContext("2d");
        
        // Draw the resized image onto the canvas
        ctx.drawImage(img, 0, 0, width, height);
        
        // Compress to WebP format at 70% quality. 
        // This keeps PNG-like transparency but drastically shrinks file size (usually < 50KB).
        const compressedBase64 = canvas.toDataURL("image/webp", 0.7);
        
        onChange(compressedBase64);
      };
      
      img.onerror = () => {
        toast.error("Failed to process the image. Try a different file.");
      };
      
      img.src = e.target.result;
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="px-1 text-sm font-semibold text-slate-700">
          {label}
        </label>
      )}

      <label className="group flex cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center transition-all hover:border-[#3956BC] hover:bg-blue-50/40 active:scale-[0.99] sm:p-8">
        {value ? (
          <img
            src={value}
            className="h-24 w-24 object-contain shadow-sm transition-transform duration-300 group-hover:scale-105"
            alt="Business logo preview"
          />
        ) : (
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#3956BC]/20 bg-[#3956BC]/10 text-[#3956BC] transition-transform duration-300 group-hover:scale-105">
            <ImageIcon size={24} />
          </span>
        )}

        <span className="flex flex-col items-center gap-1">
          <span className="text-sm font-semibold text-slate-900 group-hover:text-[#3956BC]">
            {value ? "Change your logo" : "Upload your brand logo"}
          </span>

          <span className="text-xs font-medium text-slate-400">
            PNG or JPG · Auto-compressed for fast loading
          </span>
        </span>

        <input
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          onChange={handleFile}
          className="hidden"
        />
      </label>
    </div>
  );
}

/* =========================================================
   Onboarding experience wrapper
========================================================= */

function OnboardingExperience() {
  const searchParams =
    useSearchParams();

  const plan =
    searchParams.get("plan") === "pro"
      ? "pro"
      : "smart";

  const hasGoogle =
    searchParams.get("google") === "1" ||
    searchParams.get("google") ===
      "true";

  const initialGoogleLink =
    searchParams.get("g") || "";

  return (
    <BusinessForm
      plan={plan}
      hasGoogle={hasGoogle}
      initialGoogleLink={
        initialGoogleLink
      }
    />
  );
}

/* =========================================================
   Loading skeleton
========================================================= */

function ConsoleSkeleton() {
  return (
    <div className="mx-auto flex min-h-[520px] w-full max-w-[1400px] items-center justify-center rounded-[2rem] border border-slate-200/70 bg-white shadow-sm">
      <div className="flex flex-col items-center gap-3">
        <Loader2
          size={24}
          className="animate-spin text-[#3956BC]"
        />

        <p className="text-sm font-semibold text-slate-400">
          Loading your setup
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   Page
========================================================= */

export default function Page() {
  return (
    <main
      className="relative min-h-screen w-full overflow-x-hidden bg-[#f8fafc] px-3 py-4 sm:px-5 sm:py-6 lg:px-8 lg:py-8"
      style={{
        fontFamily:
          "Poppins, ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 6%, rgba(59,130,246,0.09), transparent 50%), radial-gradient(circle at 88% 4%, rgba(234,179,8,0.05), transparent 48%), radial-gradient(circle at 50% 100%, rgba(59,130,246,0.05), transparent 60%)",
          }}
        />
      </div>

      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background:
              "rgba(255,255,255,0.96)",
            backdropFilter:
              "blur(12px)",
            border:
              "1px solid rgba(226,232,240,0.9)",
            color: "#0f172a",
            fontSize: "14px",
            fontWeight: 600,
            borderRadius: "14px",
            boxShadow:
              "0 20px 60px -15px rgba(15,23,42,0.16)",
          },
        }}
      />

      <Suspense fallback={<ConsoleSkeleton />}>
        <OnboardingExperience />
      </Suspense>
    </main>
  );
}