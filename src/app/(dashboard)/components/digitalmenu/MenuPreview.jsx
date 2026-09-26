// "use client";

// import React, { useMemo, useState } from "react";
// import {
//   ArrowUpRight,
//   BadgeCheck,
//   Check,
//   CircleCheck,
//   Coffee,
//   Crown,
//   Flame,
//   Heart,
//   Leaf,
//   Minus,
//   Plus,
//   ShoppingBag,
//   Sparkles,
//   Star,
//   Utensils,
//   Waves,
//   X,
//   Zap,
// } from "lucide-react";

// import {
//   getTheme,
//   getNormalizedThemeId,
// } from "./themes/themeConfig";

// /* ============================================================
//    HELPERS
// ============================================================ */

// function toNumber(value) {
//   const number = Number.parseFloat(value);

//   return Number.isFinite(number) ? number : 0;
// }

// function formatPrice(value) {
//   const number = toNumber(value);

//   if (!number) {
//     return "0";
//   }

//   return Number.isInteger(number)
//     ? number.toLocaleString("en-IN")
//     : number.toFixed(2);
// }

// function safeText(value, fallback = "") {
//   if (value === null || value === undefined) {
//     return fallback;
//   }

//   return String(value);
// }

// function normalizeCategories(categories) {
//   if (!Array.isArray(categories)) {
//     return [];
//   }

//   return categories.map(
//     (category, categoryIndex) => ({
//       ...category,

//       menuId:
//         category?.menuId ??
//         categoryIndex + 1,

//       menuName:
//         category?.menuName ||
//         "Category",

//       items: Array.isArray(
//         category?.items,
//       )
//         ? category.items.map(
//             (item, itemIndex) => ({
//               ...item,

//               menuId:
//                 item?.menuId ??
//                 category?.menuId ??
//                 categoryIndex + 1,

//               submenuId:
//                 item?.submenuId ??
//                 itemIndex + 1,

//               submenuName:
//                 item?.submenuName ||
//                 "Menu Item",

//               price:
//                 item?.price ?? "",

//               description:
//                 item?.description || "",

//               imageUrl:
//                 item?.imageUrl || "",

//               isAvailable:
//                 item?.isAvailable !== false,

//               isActive:
//                 item?.isActive !== false,

//               addOns:
//                 Array.isArray(
//                   item?.addOns,
//                 )
//                   ? item.addOns
//                   : [],
//             }),
//           )
//         : [],
//     }),
//   );
// }

// /* ============================================================
//    THEME VARIANT MAP

//    This fallback map is important because older themeConfig
//    versions may not contain styleVariant.

//    Newer config:
//      theme.styleVariant

//    Older config:
//      theme1 -> lookies-pop
//      theme2 -> horangi-doodle
//      etc.
// ============================================================ */

// const THEME_VARIANTS = {
//   theme1: "lookies-pop",
//   theme2: "horangi-doodle",
//   theme3: "brewhaus-cobalt",
//   theme4: "little-joy-artisan",
//   theme5: "calmo-bistro",
//   theme6: "glass-studio",
//   theme7: "editorial",
//   theme8: "obsidian-gold",
//   theme9: "nordic-minimal",
//   theme10: "modern-gradient",
//   theme11: "executive",
//   theme12: "neon-food",
// };

// function getThemeVariant(themeId, theme) {
//   const configuredVariant =
//     theme?.styleVariant;

//   if (
//     typeof configuredVariant ===
//       "string" &&
//     configuredVariant.trim()
//   ) {
//     return configuredVariant
//       .trim()
//       .toLowerCase();
//   }

//   return (
//     THEME_VARIANTS[
//       themeId
//     ] ||
//     "executive"
//   );
// }

// /* ============================================================
//    FALLBACK PALETTES

//    Used when an older themeConfig does not contain preview
//    colors or when extra visual differentiation is needed.
// ============================================================ */

// const FALLBACK_PALETTES = {
//   theme1: {
//     background: "#FFF9F1",
//     surface: "#FFFFFF",
//     primary: "#E56717",
//     secondary: "#67BDB0",
//     text: "#2F241D",
//     muted: "#806F63",
//     border: "#F4D3B8",
//     dark: "#2F241D",
//   },

//   theme2: {
//     background: "#F7FBFF",
//     surface: "#FFFFFF",
//     primary: "#1153C2",
//     secondary: "#7AA7FF",
//     text: "#15223A",
//     muted: "#667085",
//     border: "#D6E4FF",
//     dark: "#103B91",
//   },

//   theme3: {
//     background: "#EEF2FF",
//     surface: "#FFFFFF",
//     primary: "#1E3B8A",
//     secondary: "#F9A8D4",
//     text: "#111827",
//     muted: "#6B7280",
//     border: "#CBD5E1",
//     dark: "#0B1635",
//   },

//   theme4: {
//     background: "#F3F8FA",
//     surface: "#FFFFFF",
//     primary: "#0E4E73",
//     secondary: "#76B4CE",
//     text: "#173042",
//     muted: "#6C7B86",
//     border: "#D7E8EF",
//     dark: "#0E4E73",
//   },

//   theme5: {
//     background: "#EFF7F7",
//     surface: "#FFFFFF",
//     primary: "#165D72",
//     secondary: "#41A7B9",
//     text: "#123343",
//     muted: "#657983",
//     border: "#D2E8E9",
//     dark: "#123D4C",
//   },

//   theme6: {
//     background: "#F5F2FF",
//     surface: "#FFFFFF",
//     primary: "#7558D6",
//     secondary: "#B7A3FF",
//     text: "#261E3C",
//     muted: "#756D86",
//     border: "#E3DBFF",
//     dark: "#201633",
//   },

//   theme7: {
//     background: "#FCFAF7",
//     surface: "#FFFFFF",
//     primary: "#171717",
//     secondary: "#8A8A8A",
//     text: "#171717",
//     muted: "#737373",
//     border: "#E6E1DA",
//     dark: "#111111",
//   },

//   theme8: {
//     background: "#111111",
//     surface: "#1B1B1B",
//     primary: "#D7B56D",
//     secondary: "#8F7A54",
//     text: "#F7F1E5",
//     muted: "#A8A19A",
//     border: "#3A342B",
//     dark: "#090909",
//   },

//   theme9: {
//     background: "#F7F7F2",
//     surface: "#FFFFFF",
//     primary: "#536A59",
//     secondary: "#A2B5A7",
//     text: "#243128",
//     muted: "#778178",
//     border: "#DCE2DC",
//     dark: "#243128",
//   },

//   theme10: {
//     background: "#F4F4FF",
//     surface: "#FFFFFF",
//     primary: "#6158E8",
//     secondary: "#D46EF2",
//     text: "#1D2040",
//     muted: "#72768E",
//     border: "#DDD8FF",
//     dark: "#201A53",
//   },

//   theme11: {
//     background: "#F8F8F6",
//     surface: "#FFFFFF",
//     primary: "#111827",
//     secondary: "#64748B",
//     text: "#0F172A",
//     muted: "#64748B",
//     border: "#E2E8F0",
//     dark: "#0F172A",
//   },

//   theme12: {
//     background: "#080A0C",
//     surface: "#111417",
//     primary: "#E9FF3B",
//     secondary: "#FF4DD2",
//     text: "#F8FAFC",
//     muted: "#94A3B8",
//     border: "#252A30",
//     dark: "#050608",
//   },
// };

// function getPalette(themeId, theme) {
//   const fallback =
//     FALLBACK_PALETTES[
//       themeId
//     ] ||
//     FALLBACK_PALETTES.theme11;

//   const configured =
//     theme?.preview || {};

//   return {
//     ...fallback,
//     ...configured,
//   };
// }

// /* ============================================================
//    MAIN COMPONENT
// ============================================================ */

// export default function MenuPreview({
//   themeId = "theme11",
//   businessName = "",
//   logoUrl = "",
//   categories = [],
// }) {
//   const normalizedThemeId =
//     getNormalizedThemeId(
//       themeId,
//     );

//   const normalizedCategories =
//     useMemo(
//       () =>
//         normalizeCategories(
//           categories,
//         ),
//       [categories],
//     );

//   const theme = useMemo(
//     () =>
//       getTheme(
//         normalizedThemeId,
//       ),
//     [normalizedThemeId],
//   );

//   const variant =
//     getThemeVariant(
//       normalizedThemeId,
//       theme,
//     );

//   const palette = useMemo(
//     () =>
//       getPalette(
//         normalizedThemeId,
//         theme,
//       ),
//     [normalizedThemeId, theme],
//   );

//   const [
//     selectedItem,
//     setSelectedItem,
//   ] = useState(null);

//   const [
//     cart,
//     setCart,
//   ] = useState([]);

//   const [
//     cartOpen,
//     setCartOpen,
//   ] = useState(false);

//   /* ==========================================================
//      CART
//   ========================================================== */

//   const addToCart = (
//     item,
//     selectedAddOns = [],
//   ) => {
//     if (
//       item?.isAvailable === false ||
//       item?.isActive === false
//     ) {
//       return;
//     }

//     const itemKey =
//       createCartKey(
//         item,
//         selectedAddOns,
//       );

//     const existingIndex =
//       cart.findIndex(
//         (entry) =>
//           entry.key ===
//           itemKey,
//       );

//     if (
//       existingIndex >= 0
//     ) {
//       setCart(
//         (previous) =>
//           previous.map(
//             (
//               entry,
//               index,
//             ) =>
//               index ===
//               existingIndex
//                 ? {
//                     ...entry,
//                     quantity:
//                       entry.quantity +
//                       1,
//                   }
//                 : entry,
//           ),
//       );
//     } else {
//       setCart(
//         (previous) => [
//           ...previous,
//           {
//             key: itemKey,
//             item,
//             quantity: 1,
//             selectedAddOns,
//           },
//         ],
//       );
//     }

//     setSelectedItem(null);
//   };

//   const updateCartQuantity = (
//     cartKey,
//     quantity,
//   ) => {
//     if (quantity <= 0) {
//       setCart(
//         (previous) =>
//           previous.filter(
//             (entry) =>
//               entry.key !==
//               cartKey,
//           ),
//       );

//       return;
//     }

//     setCart(
//       (previous) =>
//         previous.map(
//           (entry) =>
//             entry.key ===
//             cartKey
//               ? {
//                   ...entry,
//                   quantity,
//                 }
//               : entry,
//         ),
//     );
//   };

//   const removeFromCart = (
//     cartKey,
//   ) => {
//     setCart(
//       (previous) =>
//         previous.filter(
//           (entry) =>
//             entry.key !==
//             cartKey,
//         ),
//     );
//   };

//   const cartCount = useMemo(
//     () =>
//       cart.reduce(
//         (
//           total,
//           entry,
//         ) =>
//           total +
//           entry.quantity,
//         0,
//       ),
//     [cart],
//   );

//   const cartTotal = useMemo(
//     () =>
//       cart.reduce(
//         (
//           total,
//           entry,
//         ) => {
//           const itemPrice =
//             toNumber(
//               entry.item.price,
//             );

//           const addOnPrice =
//             entry.selectedAddOns.reduce(
//               (
//                 addOnTotal,
//                 addOn,
//               ) =>
//                 addOnTotal +
//                 toNumber(
//                   addOn.price,
//                 ),
//               0,
//             );

//           return (
//             total +
//             (
//               itemPrice +
//               addOnPrice
//             ) *
//               entry.quantity
//           );
//         },
//         0,
//       ),
//     [cart],
//   );

//   /* ==========================================================
//      CSS VARIABLES
//   ========================================================== */

//   const themeStyle = {
//     "--menu-bg":
//       palette.background,
//     "--menu-surface":
//       palette.surface,
//     "--menu-primary":
//       palette.primary,
//     "--menu-secondary":
//       palette.secondary,
//     "--menu-text":
//       palette.text,
//     "--menu-muted":
//       palette.muted,
//     "--menu-border":
//       palette.border,
//     "--menu-dark":
//       palette.dark,
//   };

//   /* ==========================================================
//      EMPTY PREVIEW
//   ========================================================== */

//   if (
//     normalizedCategories.length ===
//     0
//   ) {
//     return (
//       <div
//         className="w-full"
//         style={themeStyle}
//       >
//         <PreviewFrame>
//           <EmptyMenuPreview
//             variant={variant}
//             palette={palette}
//             businessName={
//               businessName
//             }
//             logoUrl={logoUrl}
//           />
//         </PreviewFrame>
//       </div>
//     );
//   }

//   /* ==========================================================
//      MAIN PREVIEW
//   ========================================================== */

//   return (
//     <div
//       className="w-full"
//       style={themeStyle}
//     >
//       <PreviewFrame>
//         <ThemeMenuPage
//           variant={variant}
//           theme={theme}
//           palette={palette}
//           businessName={
//             businessName
//           }
//           logoUrl={logoUrl}
//           categories={
//             normalizedCategories
//           }
//           onSelectItem={
//             setSelectedItem
//           }
//         />
//       </PreviewFrame>

//       {/* ======================================================
//           CART BUTTON
//       ====================================================== */}

//       {cartCount > 0 && (
//         <ThemeCartButton
//           variant={variant}
//           palette={palette}
//           cartCount={cartCount}
//           cartTotal={cartTotal}
//           onClick={() =>
//             setCartOpen(true)
//           }
//         />
//       )}

//       {/* ======================================================
//           ITEM MODAL
//       ====================================================== */}

//       {selectedItem && (
//         <ItemDetailModal
//           item={selectedItem}
//           variant={variant}
//           palette={palette}
//           onClose={() =>
//             setSelectedItem(null)
//           }
//           onAddToCart={
//             addToCart
//           }
//         />
//       )}

//       {/* ======================================================
//           CART MODAL
//       ====================================================== */}

//       {cartOpen && (
//         <CartModal
//           cart={cart}
//           total={cartTotal}
//           variant={variant}
//           palette={palette}
//           onClose={() =>
//             setCartOpen(false)
//           }
//           onUpdateQuantity={
//             updateCartQuantity
//           }
//           onRemove={
//             removeFromCart
//           }
//         />
//       )}
//     </div>
//   );
// }

// /* ============================================================
//    PREVIEW FRAME
// ============================================================ */

// function PreviewFrame({
//   children,
// }) {
//   return (
//     <div className="w-full">
//       <div className="w-full rounded-2xl border border-slate-200 bg-slate-100 p-2 sm:p-4 shadow-sm">
//         <div className="w-full overflow-visible rounded-xl bg-white shadow-sm">
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ============================================================
//    THEME MENU PAGE
// ============================================================ */

// function ThemeMenuPage({
//   variant,
//   theme,
//   palette,
//   businessName,
//   logoUrl,
//   categories,
//   onSelectItem,
// }) {
//   const pageClass =
//     variant ===
//     "obsidian-gold"
//       ? "bg-[#111111] text-white"
//       : variant ===
//           "neon-food"
//         ? "bg-[#080A0C] text-white"
//         : "";

//   return (
//     <div
//       className={`relative overflow-hidden ${pageClass}`}
//       style={{
//         background:
//           variant ===
//             "obsidian-gold" ||
//           variant ===
//             "neon-food"
//             ? palette.background
//             : undefined,
//         color:
//           variant ===
//             "obsidian-gold" ||
//           variant ===
//             "neon-food"
//             ? palette.text
//             : undefined,
//       }}
//     >
//       <ThemeTopArtwork
//         variant={variant}
//         palette={palette}
//       />

//       <ThemeHeader
//         variant={variant}
//         theme={theme}
//         palette={palette}
//         businessName={
//           businessName
//         }
//         logoUrl={logoUrl}
//       />

//       <main
//         className={
//           variant ===
//             "lookies-pop"
//             ? "px-4 sm:px-7 lg:px-9 py-8"
//             : variant ===
//                 "horangi-doodle"
//               ? "px-4 sm:px-7 lg:px-9 py-8"
//               : variant ===
//                   "brewhaus-cobalt"
//                 ? "px-5 sm:px-8 lg:px-10 py-9"
//                 : variant ===
//                     "little-joy-artisan"
//                   ? "px-4 sm:px-7 lg:px-9 py-8"
//                   : variant ===
//                       "calmo-bistro"
//                     ? "px-5 sm:px-8 lg:px-10 py-9"
//                     : variant ===
//                         "glass-studio"
//                       ? "px-4 sm:px-7 lg:px-9 py-8"
//                       : variant ===
//                           "editorial"
//                         ? "px-6 sm:px-10 lg:px-14 py-10"
//                         : variant ===
//                             "obsidian-gold"
//                           ? "px-4 sm:px-7 lg:px-9 py-9"
//                           : variant ===
//                               "nordic-minimal"
//                             ? "px-5 sm:px-8 lg:px-12 py-10"
//                             : variant ===
//                                 "modern-gradient"
//                               ? "px-4 sm:px-7 lg:px-9 py-8"
//                               : variant ===
//                                   "neon-food"
//                                 ? "px-4 sm:px-7 lg:px-9 py-9"
//                                 : "px-5 sm:px-8 lg:px-10 py-9"
//         }
//       >
//         {categories.map(
//           (
//             category,
//             index,
//           ) => (
//             <ThemeCategory
//               key={
//                 category.menuId ??
//                 index
//               }
//               variant={variant}
//               palette={
//                 palette
//               }
//               category={
//                 category
//               }
//               categoryIndex={
//                 index
//               }
//               onSelectItem={
//                 onSelectItem
//               }
//             />
//           ),
//         )}
//       </main>

//       <ThemeFooter
//         variant={variant}
//         palette={palette}
//         businessName={
//           businessName
//         }
//       />
//     </div>
//   );
// }

// /* ============================================================
//    TOP ARTWORK
// ============================================================ */

// function ThemeTopArtwork({
//   variant,
//   palette,
// }) {
//   if (
//     variant ===
//     "lookies-pop"
//   ) {
//     return (
//       <div
//         className="h-7 sm:h-9 flex items-center justify-center overflow-hidden"
//         style={{
//           backgroundImage:
//             `linear-gradient(45deg, ${palette.secondary} 25%, transparent 25%), linear-gradient(-45deg, ${palette.secondary} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${palette.secondary} 75%), linear-gradient(-45deg, transparent 75%, ${palette.secondary} 75%)`,
//           backgroundSize:
//             "22px 22px",
//           backgroundPosition:
//             "0 0, 0 11px, 11px -11px, -11px 0px",
//           backgroundColor:
//             "#FFFFFF",
//         }}
//       >
//         <span className="text-[8px] sm:text-[9px] font-black tracking-[0.26em] uppercase">
//           fresh · baked · happy
//         </span>
//       </div>
//     );
//   }

//   if (
//     variant ===
//     "horangi-doodle"
//   ) {
//     return (
//       <div className="h-10 flex items-center justify-between px-6 text-[11px] font-black">
//         <span
//           style={{
//             color:
//               palette.primary,
//           }}
//         >
//           ✦ ───── ✦
//         </span>

//         <span
//           style={{
//             color:
//               palette.primary,
//           }}
//         >
//           DAILY BAKED
//         </span>

//         <span
//           style={{
//             color:
//               palette.primary,
//           }}
//         >
//           ✦ ───── ✦
//         </span>
//       </div>
//     );
//   }

//   if (
//     variant ===
//     "brewhaus-cobalt"
//   ) {
//     return (
//       <div
//         className="h-3"
//         style={{
//           background:
//             palette.secondary,
//         }}
//       />
//     );
//   }

//   if (
//     variant ===
//     "calmo-bistro"
//   ) {
//     return (
//       <div className="h-4 flex">
//         <div
//           className="w-1/2"
//           style={{
//             background:
//               palette.primary,
//           }}
//         />
//         <div
//           className="w-1/2"
//           style={{
//             background:
//               palette.secondary,
//           }}
//         />
//       </div>
//     );
//   }

//   if (
//     variant ===
//     "modern-gradient"
//   ) {
//     return (
//       <div
//         className="h-2"
//         style={{
//           background:
//             `linear-gradient(90deg, ${palette.primary}, ${palette.secondary})`,
//         }}
//       />
//     );
//   }

//   if (
//     variant ===
//     "neon-food"
//   ) {
//     return (
//       <div
//         className="h-2"
//         style={{
//           background:
//             `linear-gradient(90deg, ${palette.primary}, ${palette.secondary}, ${palette.primary})`,
//           boxShadow:
//             `0 0 16px ${palette.primary}`,
//         }}
//       />
//     );
//   }

//   return null;
// }

// /* ============================================================
//    HEADER
// ============================================================ */

// function ThemeHeader({
//   variant,
//   theme,
//   palette,
//   businessName,
//   logoUrl,
// }) {
//   const displayName =
//     businessName ||
//     "Your Business";

//   if (
//     variant ===
//     "lookies-pop"
//   ) {
//     return (
//       <header
//         className="relative px-6 sm:px-10 py-9 sm:py-11 text-center overflow-hidden"
//         style={{
//           background:
//             palette.background,
//         }}
//       >
//         <div className="absolute left-5 top-5 text-xl rotate-[-10deg]">
//           ★
//         </div>

//         <div className="absolute right-7 top-6 text-sm rotate-[12deg]">
//           ✦
//         </div>

//         <LogoBubble
//           logoUrl={logoUrl}
//           businessName={
//             displayName
//           }
//           palette={palette}
//           rounded="rounded-[30px]"
//         />

//         <h1 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight">
//           {displayName}
//         </h1>

//         <div
//           className="mx-auto mt-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[9px] font-black uppercase tracking-[0.2em]"
//           style={{
//             background:
//               palette.secondary,
//             color:
//               "#163B36",
//           }}
//         >
//           <Coffee
//             size={12}
//           />
//           Our Menu
//         </div>

//         <p
//           className="mt-3 text-[10px] font-semibold"
//           style={{
//             color:
//               palette.muted,
//           }}
//         >
//           Made fresh with a little joy.
//         </p>
//       </header>
//     );
//   }

//   if (
//     variant ===
//     "horangi-doodle"
//   ) {
//     return (
//       <header
//         className="relative px-6 sm:px-10 py-8 text-center overflow-hidden"
//         style={{
//           background:
//             "#FFFFFF",
//         }}
//       >
//         <div
//           className="absolute left-5 top-8 text-2xl"
//           style={{
//             color:
//               palette.primary,
//           }}
//         >
//           〰
//         </div>

//         <div
//           className="absolute right-5 top-8 text-2xl"
//           style={{
//             color:
//               palette.primary,
//           }}
//         >
//           ✦
//         </div>

//         <LogoBubble
//           logoUrl={logoUrl}
//           businessName={
//             displayName
//           }
//           palette={palette}
//           rounded="rounded-full"
//         />

//         <p
//           className="mt-3 text-[10px] font-extrabold tracking-[0.25em] uppercase"
//           style={{
//             color:
//               palette.primary,
//           }}
//         >
//           CAFETERÍA
//         </p>

//         <h1
//           className="mt-1 text-3xl sm:text-4xl font-black uppercase tracking-tight"
//           style={{
//             color:
//               palette.primary,
//           }}
//         >
//           {displayName}
//         </h1>

//         <div
//           className="mx-auto mt-4 w-fit rounded-full border px-4 py-1.5 text-[9px] font-black tracking-[0.16em] uppercase"
//           style={{
//             color:
//               palette.primary,
//             borderColor:
//               palette.border,
//           }}
//         >
//           HORANGI STYLE
//         </div>
//       </header>
//     );
//   }

//   if (
//     variant ===
//     "brewhaus-cobalt"
//   ) {
//     return (
//       <header
//         className="relative px-6 sm:px-10 py-10 text-center"
//         style={{
//           background:
//             palette.dark,
//           color:
//             "#FFFFFF",
//         }}
//       >
//         <div className="absolute left-7 top-6 opacity-80">
//           <Coffee
//             size={28}
//             style={{
//               color:
//                 palette.secondary,
//             }}
//           />
//         </div>

//         <LogoBubble
//           logoUrl={logoUrl}
//           businessName={
//             displayName
//           }
//           palette={{
//             ...palette,
//             background:
//               "#FFFFFF",
//           }}
//           rounded="rounded-xl"
//           darkMode
//         />

//         <h1 className="mt-4 text-3xl sm:text-4xl font-black tracking-[-0.03em]">
//           {displayName}
//         </h1>

//         <p
//           className="mt-2 text-[9px] uppercase tracking-[0.34em] font-bold"
//           style={{
//             color:
//               palette.secondary,
//           }}
//         >
//           COFFEE · BAKERY · GOOD TIMES
//         </p>

//         <div
//           className="mx-auto mt-5 h-px w-32"
//           style={{
//             background:
//               palette.secondary,
//           }}
//         />
//       </header>
//     );
//   }

//   if (
//     variant ===
//     "little-joy-artisan"
//   ) {
//     return (
//       <header
//         className="relative px-6 sm:px-10 py-9 overflow-hidden"
//         style={{
//           background:
//             "#EEF6F8",
//         }}
//       >
//         <div className="absolute right-4 top-5 opacity-80">
//           <CloudDoodle
//             palette={
//               palette
//             }
//           />
//         </div>

//         <div className="flex flex-col items-center text-center">
//           <LogoBubble
//             logoUrl={logoUrl}
//             businessName={
//               displayName
//             }
//             palette={
//               palette
//             }
//             rounded="rounded-[22px]"
//           />

//           <p
//             className="mt-3 text-[9px] uppercase tracking-[0.25em] font-black"
//             style={{
//               color:
//                 palette.primary,
//             }}
//           >
//             LITTLE JOY
//           </p>

//           <h1 className="mt-1 text-3xl sm:text-4xl font-black tracking-tight text-[#173042]">
//             {displayName}
//           </h1>

//           <p className="mt-2 max-w-md text-[10px] leading-relaxed text-[#6C7B86]">
//             Simple food, sunny moods, and small moments worth enjoying.
//           </p>
//         </div>
//       </header>
//     );
//   }

//   if (
//     variant ===
//     "calmo-bistro"
//   ) {
//     return (
//       <header
//         className="relative px-7 sm:px-10 py-9"
//         style={{
//           background:
//             "#F8FBF8",
//         }}
//       >
//         <div className="flex items-center gap-4">
//           <LogoBubble
//             logoUrl={logoUrl}
//             businessName={
//               displayName
//             }
//             palette={
//               palette
//             }
//             rounded="rounded-xl"
//           />

//           <div className="min-w-0">
//             <p
//               className="text-[9px] uppercase tracking-[0.28em] font-black"
//               style={{
//                 color:
//                   palette.primary,
//               }}
//             >
//               BISTRO · CAFÉ
//             </p>

//             <h1
//               className="mt-1 text-3xl font-black tracking-tight"
//               style={{
//                 color:
//                   palette.text,
//               }}
//             >
//               {displayName}
//             </h1>

//             <p
//               className="mt-2 text-[9px] font-semibold"
//               style={{
//                 color:
//                   palette.muted,
//               }}
//             >
//               Thoughtfully prepared, simply served.
//             </p>
//           </div>
//         </div>
//       </header>
//     );
//   }

//   if (
//     variant ===
//     "glass-studio"
//   ) {
//     return (
//       <header
//         className="relative px-6 sm:px-10 py-10 overflow-hidden"
//         style={{
//           background:
//             `linear-gradient(135deg, ${palette.background}, #FFFFFF)`,
//         }}
//       >
//         <div
//           className="absolute -right-20 -top-20 w-56 h-56 rounded-full blur-3xl opacity-40"
//           style={{
//             background:
//               palette.secondary,
//           }}
//         />

//         <div className="relative flex flex-col items-center text-center">
//           <LogoBubble
//             logoUrl={logoUrl}
//             businessName={
//               displayName
//             }
//             palette={
//               palette
//             }
//             rounded="rounded-[26px]"
//             glass
//           />

//           <p
//             className="mt-3 text-[9px] font-black uppercase tracking-[0.25em]"
//             style={{
//               color:
//                 palette.primary,
//             }}
//           >
//             MODERN FOOD STUDIO
//           </p>

//           <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900">
//             {displayName}
//           </h1>
//         </div>
//       </header>
//     );
//   }

//   if (
//     variant ===
//     "editorial"
//   ) {
//     return (
//       <header
//         className="px-7 sm:px-12 py-12 border-b"
//         style={{
//           background:
//             palette.background,
//           borderColor:
//             palette.border,
//         }}
//       >
//         <div className="flex items-end justify-between gap-8">
//           <div className="min-w-0">
//             <p
//               className="text-[9px] font-black uppercase tracking-[0.32em]"
//               style={{
//                 color:
//                   palette.muted,
//               }}
//             >
//               MENU · {new Date().getFullYear()}
//             </p>

//             <h1
//               className="mt-3 text-4xl sm:text-5xl font-black tracking-[-0.04em] leading-none"
//               style={{
//                 color:
//                   palette.text,
//               }}
//             >
//               {displayName}
//             </h1>

//             <p
//               className="mt-3 text-xs"
//               style={{
//                 color:
//                   palette.muted,
//               }}
//             >
//               A considered selection of our kitchen favourites.
//             </p>
//           </div>

//           <div className="shrink-0">
//             <LogoBubble
//               logoUrl={logoUrl}
//               businessName={
//                 displayName
//               }
//               palette={
//                 palette
//               }
//               rounded="rounded-full"
//             />
//           </div>
//         </div>
//       </header>
//     );
//   }

//   if (
//     variant ===
//     "obsidian-gold"
//   ) {
//     return (
//       <header
//         className="relative px-6 sm:px-10 py-10 text-center"
//         style={{
//           background:
//             "#090909",
//         }}
//       >
//         <div className="absolute left-6 top-6">
//           <Crown
//             size={24}
//             style={{
//               color:
//                 palette.primary,
//             }}
//           />
//         </div>

//         <div className="absolute right-6 top-6">
//           <Crown
//             size={24}
//             style={{
//               color:
//                 palette.primary,
//             }}
//           />
//         </div>

//         <LogoBubble
//           logoUrl={logoUrl}
//           businessName={
//             displayName
//           }
//           palette={{
//             ...palette,
//             background:
//               palette.surface,
//           }}
//           rounded="rounded-full"
//           darkMode
//         />

//         <p
//           className="mt-4 text-[9px] uppercase tracking-[0.38em] font-black"
//           style={{
//             color:
//               palette.primary,
//           }}
//         >
//           SIGNATURE DINING
//         </p>

//         <h1 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-white">
//           {displayName}
//         </h1>

//         <div
//           className="mx-auto mt-5 h-px w-28"
//           style={{
//             background:
//               palette.primary,
//           }}
//         />
//       </header>
//     );
//   }

//   if (
//     variant ===
//     "nordic-minimal"
//   ) {
//     return (
//       <header
//         className="px-6 sm:px-10 py-10 text-center"
//         style={{
//           background:
//             palette.background,
//         }}
//       >
//         <LogoBubble
//           logoUrl={logoUrl}
//           businessName={
//             displayName
//           }
//           palette={
//             palette
//           }
//           rounded="rounded-2xl"
//         />

//         <h1
//           className="mt-4 text-3xl font-extrabold tracking-[-0.03em]"
//           style={{
//             color:
//               palette.text,
//           }}
//         >
//           {displayName}
//         </h1>

//         <div className="mt-3 flex justify-center items-center gap-2">
//           <span
//             className="w-8 h-px"
//             style={{
//               background:
//                 palette.border,
//             }}
//           />

//           <span
//             className="text-[8px] uppercase tracking-[0.28em] font-black"
//             style={{
//               color:
//                 palette.muted,
//             }}
//           >
//             MENU
//           </span>

//           <span
//             className="w-8 h-px"
//             style={{
//               background:
//                 palette.border,
//             }}
//           />
//         </div>
//       </header>
//     );
//   }

//   if (
//     variant ===
//     "modern-gradient"
//   ) {
//     return (
//       <header
//         className="relative px-6 sm:px-10 py-10 overflow-hidden"
//         style={{
//           background:
//             `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
//           color:
//             "#FFFFFF",
//         }}
//       >
//         <div className="absolute -left-16 -top-20 w-52 h-52 rounded-full bg-white/15 blur-2xl" />
//         <div className="absolute -right-16 bottom-[-80px] w-56 h-56 rounded-full bg-white/10 blur-2xl" />

//         <div className="relative flex items-center justify-between gap-6">
//           <div className="min-w-0">
//             <p className="text-[9px] uppercase tracking-[0.25em] font-black text-white/70">
//               SMART MENU
//             </p>

//             <h1 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">
//               {displayName}
//             </h1>

//             <p className="mt-2 text-[10px] text-white/75">
//               Delicious choices, beautifully presented.
//             </p>
//           </div>

//           <LogoBubble
//             logoUrl={logoUrl}
//             businessName={
//               displayName
//             }
//             palette={{
//               ...palette,
//               background:
//                 "#FFFFFF",
//             }}
//             rounded="rounded-3xl"
//           />
//         </div>
//       </header>
//     );
//   }

//   if (
//     variant ===
//     "neon-food"
//   ) {
//     return (
//       <header
//         className="relative px-6 sm:px-10 py-10 overflow-hidden text-center"
//         style={{
//           background:
//             palette.dark,
//         }}
//       >
//         <div
//           className="absolute inset-0 opacity-20"
//           style={{
//             backgroundImage:
//               `radial-gradient(circle at 20% 20%, ${palette.secondary} 0, transparent 25%), radial-gradient(circle at 80% 20%, ${palette.primary} 0, transparent 25%)`,
//           }}
//         />

//         <div className="relative">
//           <LogoBubble
//             logoUrl={logoUrl}
//             businessName={
//               displayName
//             }
//             palette={{
//               ...palette,
//               background:
//                 "#FFFFFF",
//             }}
//             rounded="rounded-2xl"
//           />

//           <p
//             className="mt-4 text-[9px] uppercase tracking-[0.35em] font-black"
//             style={{
//               color:
//                 palette.secondary,
//             }}
//           >
//             EAT · DRINK · REPEAT
//           </p>

//           <h1
//             className="mt-2 text-3xl sm:text-4xl font-black tracking-tight"
//             style={{
//               color:
//                 palette.primary,
//               textShadow:
//                 `0 0 18px ${palette.primary}`,
//             }}
//           >
//             {displayName}
//           </h1>
//         </div>
//       </header>
//     );
//   }

//   /* EXECUTIVE DEFAULT */

//   return (
//     <header
//       className="px-6 sm:px-10 py-10 border-b"
//       style={{
//         background:
//           palette.background,
//         borderColor:
//           palette.border,
//       }}
//     >
//       <div className="flex items-center justify-between gap-6">
//         <div className="min-w-0">
//           <p
//             className="text-[9px] uppercase tracking-[0.3em] font-black"
//             style={{
//               color:
//                 palette.muted,
//             }}
//           >
//             DIGITAL MENU
//           </p>

//           <h1
//             className="mt-2 text-3xl sm:text-4xl font-black tracking-tight"
//             style={{
//               color:
//                 palette.text,
//             }}
//           >
//             {displayName}
//           </h1>

//           <p
//             className="mt-2 text-[10px]"
//             style={{
//               color:
//                 palette.muted,
//             }}
//           >
//             Explore our menu and order your favourites.
//           </p>
//         </div>

//         <LogoBubble
//           logoUrl={logoUrl}
//           businessName={
//             displayName
//           }
//           palette={
//             palette
//           }
//           rounded="rounded-2xl"
//         />
//       </div>
//     </header>
//   );
// }

// /* ============================================================
//    LOGO
// ============================================================ */

// function LogoBubble({
//   logoUrl,
//   businessName,
//   palette,
//   rounded = "rounded-2xl",
//   darkMode = false,
//   glass = false,
// }) {
//   if (logoUrl) {
//     return (
//       <div
//         className={`w-16 h-16 sm:w-[76px] sm:h-[76px] ${rounded} overflow-hidden shrink-0 flex items-center justify-center border`}
//         style={{
//           background:
//             glass
//               ? "rgba(255,255,255,0.65)"
//               : palette.surface ||
//                 "#FFFFFF",
//           borderColor:
//             palette.border ||
//             "#E2E8F0",
//           backdropFilter:
//             glass
//               ? "blur(12px)"
//               : undefined,
//         }}
//       >
//         <img
//           src={logoUrl}
//           alt={
//             businessName ||
//             "Business logo"
//           }
//           className="w-full h-full object-contain"
//           crossOrigin="anonymous"
//           onError={(
//             event,
//           ) => {
//             event.currentTarget.style.display =
//               "none";
//           }}
//         />
//       </div>
//     );
//   }

//   return (
//     <div
//       className={`w-16 h-16 sm:w-[76px] sm:h-[76px] ${rounded} shrink-0 flex items-center justify-center border`}
//       style={{
//         background:
//           darkMode
//             ? "rgba(255,255,255,0.08)"
//             : palette.surface ||
//               "#FFFFFF",
//         borderColor:
//           darkMode
//             ? "rgba(255,255,255,0.14)"
//             : palette.border ||
//               "#E2E8F0",
//       }}
//     >
//       <Utensils
//         size={25}
//         style={{
//           color:
//             darkMode
//               ? palette.primary
//               : palette.muted,
//         }}
//       />
//     </div>
//   );
// }

// /* ============================================================
//    CLOUD DOODLE
// ============================================================ */

// function CloudDoodle({
//   palette,
// }) {
//   return (
//     <div
//       className="w-24 h-16 relative"
//       aria-hidden="true"
//     >
//       <div
//         className="absolute bottom-1 left-2 right-2 h-8 rounded-full"
//         style={{
//           background:
//             "#E4F1F6",
//           border:
//             `2px solid ${palette.secondary}`,
//         }}
//       />

//       <div
//         className="absolute left-7 top-0 w-10 h-10 rounded-full"
//         style={{
//           background:
//             "#FFFFFF",
//           border:
//             `2px solid ${palette.secondary}`,
//         }}
//       />

//       <div
//         className="absolute left-[41px] top-[14px] w-1.5 h-1.5 rounded-full"
//         style={{
//           background:
//             palette.primary,
//         }}
//       />

//       <div
//         className="absolute left-[52px] top-[14px] w-1.5 h-1.5 rounded-full"
//         style={{
//           background:
//             palette.primary,
//         }}
//       />
//     </div>
//   );
// }

// /* ============================================================
//    CATEGORY
// ============================================================ */

// function ThemeCategory({
//   variant,
//   palette,
//   category,
//   categoryIndex,
//   onSelectItem,
// }) {
//   const availableItems =
//     Array.isArray(
//       category.items,
//     )
//       ? category.items.filter(
//           (menuItem) =>
//             menuItem.isActive !==
//             false,
//         )
//       : [];

//   return (
//     <section
//       className={
//         categoryIndex > 0
//           ? "mt-10 sm:mt-14"
//           : ""
//       }
//     >
//       <ThemeCategoryHeader
//         variant={variant}
//         palette={palette}
//         title={
//           category.menuName ||
//           "Menu"
//         }
//         categoryIndex={
//           categoryIndex
//         }
//       />

//       {availableItems.length ===
//       0 ? (
//         <div
//           className="mt-6 rounded-2xl border border-dashed py-12 text-center"
//           style={{
//             borderColor:
//               palette.border,
//             color:
//               palette.muted,
//             background:
//               palette.surface,
//           }}
//         >
//           <p className="text-xs font-semibold">
//             No items available in this category.
//           </p>
//         </div>
//       ) : (
//         <div
//           className={
//             variant ===
//               "lookies-pop" ||
//             variant ===
//               "horangi-doodle" ||
//             variant ===
//               "little-joy-artisan" ||
//             variant ===
//               "glass-studio" ||
//             variant ===
//               "calmo-bistro" ||
//             variant ===
//               "nordic-minimal" ||
//             variant ===
//               "modern-gradient" ||
//             variant ===
//               "obsidian-gold" ||
//             variant ===
//               "neon-food"
//               ? "grid grid-cols-1 md:grid-cols-2 gap-4"
//               : "space-y-4"
//           }
//         >
//           {availableItems.map(
//             (menuItem) => (
//               <ThemeItemCard
//                 key={`${menuItem.menuId}-${menuItem.submenuId}`}
//                 item={
//                   menuItem
//                 }
//                 variant={
//                   variant
//                 }
//                 palette={
//                   palette
//                 }
//                 onClick={() =>
//                   onSelectItem(
//                     menuItem,
//                   )
//                 }
//               />
//             ),
//           )}
//         </div>
//       )}
//     </section>
//   );
// }

// /* ============================================================
//    CATEGORY HEADER
// ============================================================ */

// function ThemeCategoryHeader({
//   variant,
//   palette,
//   title,
//   categoryIndex,
// }) {
//   if (
//     variant ===
//     "lookies-pop"
//   ) {
//     return (
//       <div className="relative mb-6 sm:mb-7 text-center">
//         <div className="flex items-center gap-3">
//           <div
//             className="h-[2px] flex-1"
//             style={{
//               background:
//                 palette.secondary,
//             }}
//           />

//           <h2
//             className="px-3 text-xl sm:text-2xl font-black"
//             style={{
//               color:
//                 palette.text,
//             }}
//           >
//             {title}
//           </h2>

//           <div
//             className="h-[2px] flex-1"
//             style={{
//               background:
//                 palette.secondary,
//             }}
//           />
//         </div>

//         <span
//           className="inline-block mt-2 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-[0.2em]"
//           style={{
//             background:
//               palette.secondary,
//             color:
//               "#173F39",
//           }}
//         >
//           fresh picks
//         </span>
//       </div>
//     );
//   }

//   if (
//     variant ===
//     "horangi-doodle"
//   ) {
//     return (
//       <div className="mb-6 flex items-center justify-center gap-3">
//         <span
//           className="text-lg"
//           style={{
//             color:
//               palette.primary,
//           }}
//         >
//           ✦
//         </span>

//         <div className="text-center">
//           <p
//             className="text-[8px] font-black uppercase tracking-[0.3em]"
//             style={{
//               color:
//                 palette.primary,
//             }}
//           >
//             CATEGORY {categoryIndex + 1}
//           </p>

//           <h2
//             className="text-2xl font-black mt-1"
//             style={{
//               color:
//                 palette.text,
//             }}
//           >
//             {title}
//           </h2>
//         </div>

//         <span
//           className="text-lg"
//           style={{
//             color:
//               palette.primary,
//           }}
//         >
//           ✦
//         </span>
//       </div>
//     );
//   }

//   if (
//     variant ===
//     "brewhaus-cobalt"
//   ) {
//     return (
//       <div className="mb-7">
//         <div className="flex items-end justify-between gap-5">
//           <div>
//             <p
//               className="text-[8px] font-black tracking-[0.34em] uppercase"
//               style={{
//                 color:
//                   palette.secondary,
//               }}
//             >
//               SELECTION
//             </p>

//             <h2
//               className="mt-1 text-2xl sm:text-3xl font-black uppercase tracking-tight"
//               style={{
//                 color:
//                   palette.text,
//               }}
//             >
//               {title}
//             </h2>
//           </div>

//           <Coffee
//             size={27}
//             style={{
//               color:
//                 palette.secondary,
//             }}
//           />
//         </div>

//         <div
//           className="mt-3 h-[3px] w-full"
//           style={{
//             background:
//               palette.primary,
//           }}
//         />
//       </div>
//     );
//   }

//   if (
//     variant ===
//     "little-joy-artisan"
//   ) {
//     return (
//       <div className="mb-6">
//         <div
//           className="inline-flex items-center gap-3 px-4 py-2 rounded-full border"
//           style={{
//             background:
//               "#FFFFFF",
//             borderColor:
//               palette.border,
//           }}
//         >
//           <span
//             className="w-2.5 h-2.5 rounded-full"
//             style={{
//               background:
//                 palette.secondary,
//             }}
//           />

//           <h2
//             className="text-lg sm:text-xl font-black"
//             style={{
//               color:
//                 palette.primary,
//             }}
//           >
//             {title}
//           </h2>

//           <span
//             className="text-[9px] opacity-60"
//             style={{
//               color:
//                 palette.primary,
//             }}
//           >
//             ✦
//           </span>
//         </div>
//       </div>
//     );
//   }

//   if (
//     variant ===
//     "calmo-bistro"
//   ) {
//     return (
//       <div className="mb-6 flex items-end justify-between gap-4">
//         <div>
//           <p
//             className="text-[8px] uppercase tracking-[0.27em] font-black"
//             style={{
//               color:
//                 palette.muted,
//             }}
//           >
//             HOUSE FAVOURITES
//           </p>

//           <h2
//             className="mt-1 text-2xl sm:text-3xl font-black"
//             style={{
//               color:
//                 palette.text,
//             }}
//           >
//             {title}
//           </h2>
//         </div>

//         <div
//           className="hidden sm:block h-10 w-10 rounded-lg border"
//           style={{
//             borderColor:
//               palette.border,
//             background:
//               palette.secondary +
//               "22",
//           }}
//         />
//       </div>
//     );
//   }

//   if (
//     variant ===
//     "glass-studio"
//   ) {
//     return (
//       <div className="mb-6">
//         <div className="flex items-center gap-3">
//           <div
//             className="w-9 h-9 rounded-xl flex items-center justify-center"
//             style={{
//               background:
//                 palette.primary +
//                 "14",
//               color:
//                 palette.primary,
//             }}
//           >
//             <Sparkles
//               size={15}
//             />
//           </div>

//           <div>
//             <p
//               className="text-[8px] uppercase tracking-[0.27em] font-black"
//               style={{
//                 color:
//                   palette.muted,
//               }}
//             >
//               COLLECTION
//             </p>

//             <h2
//               className="mt-1 text-xl sm:text-2xl font-black"
//               style={{
//                 color:
//                   palette.text,
//               }}
//             >
//               {title}
//             </h2>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (
//     variant ===
//     "editorial"
//   ) {
//     return (
//       <div className="mb-7 flex items-end gap-5">
//         <div
//           className="text-4xl font-black"
//           style={{
//             color:
//               palette.border,
//           }}
//         >
//           {String(
//             categoryIndex +
//               1,
//           ).padStart(2, "0")}
//         </div>

//         <div className="flex-1">
//           <p
//             className="text-[8px] uppercase tracking-[0.25em] font-bold"
//             style={{
//               color:
//                 palette.muted,
//             }}
//           >
//             CATEGORY
//           </p>

//           <h2
//             className="mt-1 text-2xl sm:text-3xl font-black tracking-tight"
//             style={{
//               color:
//                 palette.text,
//             }}
//           >
//             {title}
//           </h2>
//         </div>

//         <div
//           className="w-20 h-px"
//           style={{
//             background:
//               palette.border,
//           }}
//         />
//       </div>
//     );
//   }

//   if (
//     variant ===
//     "obsidian-gold"
//   ) {
//     return (
//       <div className="mb-6">
//         <div className="flex items-center gap-3">
//           <span
//             className="text-xl"
//             style={{
//               color:
//                 palette.primary,
//             }}
//           >
//             ✦
//           </span>

//           <h2
//             className="text-xl sm:text-2xl font-black uppercase tracking-[0.08em]"
//             style={{
//               color:
//                 palette.text,
//             }}
//           >
//             {title}
//           </h2>

//           <div
//             className="h-px flex-1"
//             style={{
//               background:
//                 palette.border,
//             }}
//           />
//         </div>
//       </div>
//     );
//   }

//   if (
//     variant ===
//     "nordic-minimal"
//   ) {
//     return (
//       <div className="mb-6">
//         <h2
//           className="text-2xl font-extrabold tracking-tight"
//           style={{
//             color:
//               palette.text,
//           }}
//         >
//           {title}
//         </h2>

//         <div
//           className="mt-3 h-px"
//           style={{
//             background:
//               palette.border,
//           }}
//         />
//       </div>
//     );
//   }

//   if (
//     variant ===
//     "modern-gradient"
//   ) {
//     return (
//       <div className="mb-6">
//         <div className="flex items-center justify-between gap-4">
//           <h2
//             className="text-2xl font-black tracking-tight"
//             style={{
//               color:
//                 palette.text,
//             }}
//           >
//             {title}
//           </h2>

//           <span
//             className="rounded-full px-3 py-1 text-[8px] font-black uppercase tracking-[0.17em] text-white"
//             style={{
//               background:
//                 `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
//             }}
//           >
//             curated
//           </span>
//         </div>
//       </div>
//     );
//   }

//   if (
//     variant ===
//     "neon-food"
//   ) {
//     return (
//       <div className="mb-7">
//         <div className="flex items-center gap-3">
//           <Zap
//             size={19}
//             style={{
//               color:
//                 palette.primary,
//             }}
//           />

//           <h2
//             className="text-2xl font-black uppercase tracking-[0.06em]"
//             style={{
//               color:
//                 palette.primary,
//               textShadow:
//                 `0 0 12px ${palette.primary}`,
//             }}
//           >
//             {title}
//           </h2>

//           <div
//             className="h-px flex-1"
//             style={{
//               background:
//                 palette.border,
//             }}
//           />
//         </div>
//       </div>
//     );
//   }

//   /* EXECUTIVE */

//   return (
//     <div className="mb-7">
//       <div className="flex items-end justify-between gap-4">
//         <div>
//           <p
//             className="text-[8px] uppercase tracking-[0.28em] font-black"
//             style={{
//               color:
//                 palette.muted,
//             }}
//           >
//             MENU
//           </p>

//           <h2
//             className="mt-1 text-2xl sm:text-3xl font-black tracking-tight"
//             style={{
//               color:
//                 palette.text,
//             }}
//           >
//             {title}
//           </h2>
//         </div>

//         <div
//           className="h-px flex-1 mb-2"
//           style={{
//             background:
//               palette.border,
//           }}
//         />
//       </div>
//     </div>
//   );
// }

// /* ============================================================
//    ITEM CARD
// ============================================================ */

// function ThemeItemCard({
//   item,
//   variant,
//   palette,
//   onClick,
// }) {
//   switch (variant) {
//     case "lookies-pop":
//       return (
//         <LookiesItem
//           item={item}
//           palette={palette}
//           onClick={onClick}
//         />
//       );

//     case "horangi-doodle":
//       return (
//         <HorangiItem
//           item={item}
//           palette={palette}
//           onClick={onClick}
//         />
//       );

//     case "brewhaus-cobalt":
//       return (
//         <BrewhausItem
//           item={item}
//           palette={palette}
//           onClick={onClick}
//         />
//       );

//     case "little-joy-artisan":
//       return (
//         <LittleJoyItem
//           item={item}
//           palette={palette}
//           onClick={onClick}
//         />
//       );

//     case "calmo-bistro":
//       return (
//         <CalmoItem
//           item={item}
//           palette={palette}
//           onClick={onClick}
//         />
//       );

//     case "glass-studio":
//       return (
//         <GlassItem
//           item={item}
//           palette={palette}
//           onClick={onClick}
//         />
//       );

//     case "editorial":
//       return (
//         <EditorialItem
//           item={item}
//           palette={palette}
//           onClick={onClick}
//         />
//       );

//     case "obsidian-gold":
//       return (
//         <ObsidianItem
//           item={item}
//           palette={palette}
//           onClick={onClick}
//         />
//       );

//     case "nordic-minimal":
//       return (
//         <NordicItem
//           item={item}
//           palette={palette}
//           onClick={onClick}
//         />
//       );

//     case "modern-gradient":
//       return (
//         <GradientItem
//           item={item}
//           palette={palette}
//           onClick={onClick}
//         />
//       );

//     case "neon-food":
//       return (
//         <NeonItem
//           item={item}
//           palette={palette}
//           onClick={onClick}
//         />
//       );

//     default:
//       return (
//         <ExecutiveItem
//           item={item}
//           palette={palette}
//           onClick={onClick}
//         />
//       );
//   }
// }

// /* ============================================================
//    COMMON ITEM DATA
// ============================================================ */

// function ItemImage({
//   item,
//   palette,
//   className,
// }) {
//   return (
//     <div
//       className={`overflow-hidden flex items-center justify-center shrink-0 ${className}`}
//       style={{
//         background:
//           palette.background,
//       }}
//     >
//       {item.imageUrl ? (
//         <img
//           src={item.imageUrl}
//           alt={
//             item.submenuName ||
//             "Menu item"
//           }
//           className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
//           crossOrigin="anonymous"
//           onError={(
//             event,
//           ) => {
//             event.currentTarget.style.display =
//               "none";
//           }}
//         />
//       ) : (
//         <Utensils
//           size={22}
//           style={{
//             color:
//               palette.border,
//           }}
//         />
//       )}
//     </div>
//   );
// }

// function ItemBadges({
//   item,
//   palette,
//   dark = false,
// }) {
//   return (
//     <div className="flex flex-wrap gap-1.5 mt-2">
//       {item.isBestSeller && (
//         <span
//           className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[7px] font-black"
//           style={{
//             background:
//               dark
//                 ? "rgba(255,255,255,0.08)"
//                 : "#FFF6DF",
//             color:
//               dark
//                 ? palette.primary
//                 : "#A16207",
//           }}
//         >
//           <Flame
//             size={9}
//           />
//           Best Seller
//         </span>
//       )}

//       {item.isFeatured && (
//         <span
//           className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[7px] font-black"
//           style={{
//             background:
//               dark
//                 ? "rgba(255,255,255,0.08)"
//                 : palette.background,
//             color:
//               dark
//                 ? palette.secondary
//                 : palette.primary,
//           }}
//         >
//           <Star
//             size={9}
//           />
//           Featured
//         </span>
//       )}

//       {item.isRecommended && (
//         <span
//           className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[7px] font-black"
//           style={{
//             background:
//               dark
//                 ? "rgba(255,255,255,0.08)"
//                 : palette.background,
//             color:
//               dark
//                 ? palette.secondary
//                 : palette.primary,
//           }}
//         >
//           <BadgeCheck
//             size={9}
//           />
//           Recommended
//         </span>
//       )}
//     </div>
//   );
// }

// function VegMark({
//   item,
// }) {
//   if (
//     item.isVeg !== true &&
//     item.isVeg !== false
//   ) {
//     return null;
//   }

//   const isVeg =
//     item.isVeg === true;

//   return (
//     <span
//       className="w-4 h-4 rounded-sm border flex items-center justify-center shrink-0"
//       style={{
//         borderColor:
//           isVeg
//             ? "#10B981"
//             : "#EF4444",
//       }}
//     >
//       <span
//         className="w-1.5 h-1.5 rounded-full"
//         style={{
//           background:
//             isVeg
//               ? "#10B981"
//               : "#EF4444",
//         }}
//       />
//     </span>
//   );
// }

// function ItemDescription({
//   item,
//   palette,
//   dark = false,
// }) {
//   if (!item.description) {
//     return null;
//   }

//   return (
//     <p
//       className="mt-2 text-[9px] sm:text-[10px] leading-relaxed line-clamp-3"
//       style={{
//         color:
//           dark
//             ? palette.muted
//             : palette.muted,
//       }}
//     >
//       {item.description}
//     </p>
//   );
// }

// function AddOnHint({
//   item,
//   palette,
//   dark = false,
// }) {
//   const count =
//     Array.isArray(
//       item.addOns,
//     )
//       ? item.addOns.length
//       : 0;

//   if (!count) {
//     return null;
//   }

//   return (
//     <p
//       className="mt-2 text-[8px] font-black"
//       style={{
//         color:
//           dark
//             ? palette.secondary
//             : palette.primary,
//       }}
//     >
//       + {count}{" "}
//       {count === 1
//         ? "add-on"
//         : "add-ons"}{" "}
//       available
//     </p>
//   );
// }

// /* ============================================================
//    THEME 1 — LOOKIES POP
// ============================================================ */

// function LookiesItem({
//   item,
//   palette,
//   onClick,
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="w-full text-left rounded-[26px] p-3.5 transition-all duration-200 hover:-translate-y-0.5"
//       style={{
//         background:
//           "#FFFFFF",
//         border:
//           `2px solid ${palette.secondary}`,
//         boxShadow:
//           `0 8px 0 ${palette.secondary}22`,
//       }}
//     >
//       <div className="flex gap-3.5">
//         <ItemImage
//           item={item}
//           palette={
//             palette
//           }
//           className="w-24 h-24 sm:w-[104px] sm:h-[104px] rounded-[22px]"
//         />

//         <div className="flex-1 min-w-0">
//           <div className="flex items-start justify-between gap-3">
//             <div className="min-w-0">
//               <div className="flex items-center gap-2">
//                 <h3
//                   className="text-sm sm:text-base font-black break-words"
//                   style={{
//                     color:
//                       palette.text,
//                   }}
//                 >
//                   {
//                     item.submenuName
//                   }
//                 </h3>

//                 <VegMark
//                   item={item}
//                 />
//               </div>

//               <ItemBadges
//                 item={item}
//                 palette={
//                   palette
//                 }
//               />
//             </div>

//             <span
//               className="shrink-0 text-base sm:text-lg font-black"
//               style={{
//                 color:
//                   palette.primary,
//               }}
//             >
//               ₹
//               {formatPrice(
//                 item.price,
//               )}
//             </span>
//           </div>

//           <ItemDescription
//             item={item}
//             palette={
//               palette
//             }
//           />

//           <AddOnHint
//             item={item}
//             palette={
//               palette
//             }
//           />
//         </div>
//       </div>
//     </button>
//   );
// }

// /* ============================================================
//    THEME 2 — HORANGI DOODLE
// ============================================================ */

// function HorangiItem({
//   item,
//   palette,
//   onClick,
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="group w-full text-left rounded-[24px] p-4 transition-all duration-200"
//       style={{
//         background:
//           "#FFFFFF",
//         border:
//           `2px dashed ${palette.secondary}`,
//       }}
//     >
//       <div className="flex gap-4">
//         <div
//           className="relative"
//         >
//           <ItemImage
//             item={item}
//             palette={
//               palette
//             }
//             className="w-24 h-24 rounded-full"
//           />

//           <span
//             className="absolute -right-1 -top-1 text-xs"
//             style={{
//               color:
//                 palette.primary,
//             }}
//           >
//             ✦
//           </span>
//         </div>

//         <div className="flex-1 min-w-0">
//           <div className="flex items-start justify-between gap-3">
//             <div className="min-w-0">
//               <div className="flex gap-2 items-center">
//                 <h3
//                   className="text-sm sm:text-base font-black"
//                   style={{
//                     color:
//                       palette.text,
//                   }}
//                 >
//                   {
//                     item.submenuName
//                   }
//                 </h3>

//                 <VegMark
//                   item={item}
//                 />
//               </div>

//               <ItemBadges
//                 item={item}
//                 palette={
//                   palette
//                 }
//               />
//             </div>

//             <span
//               className="shrink-0 text-base font-black"
//               style={{
//                 color:
//                   palette.primary,
//               }}
//             >
//               ₹
//               {formatPrice(
//                 item.price,
//               )}
//             </span>
//           </div>

//           <ItemDescription
//             item={item}
//             palette={
//               palette
//             }
//           />

//           <div className="mt-3 flex items-center justify-between gap-3">
//             <AddOnHint
//               item={item}
//               palette={
//                 palette
//               }
//             />

//             <span
//               className="text-[8px] font-black"
//               style={{
//                 color:
//                   palette.primary,
//               }}
//             >
//               VIEW →
//             </span>
//           </div>
//         </div>
//       </div>
//     </button>
//   );
// }

// /* ============================================================
//    THEME 3 — BREWHAUS COBALT
// ============================================================ */

// function BrewhausItem({
//   item,
//   palette,
//   onClick,
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="w-full text-left px-1 py-4"
//       style={{
//         borderBottom:
//           `1px solid ${palette.border}`,
//       }}
//     >
//       <div className="flex items-center gap-4">
//         <ItemImage
//           item={item}
//           palette={
//             palette
//           }
//           className="w-20 h-20 sm:w-[88px] sm:h-[88px] rounded-lg"
//         />

//         <div className="flex-1 min-w-0">
//           <div className="flex items-center justify-between gap-4">
//             <div className="min-w-0">
//               <div className="flex items-center gap-2">
//                 <h3
//                   className="text-sm sm:text-base font-black"
//                   style={{
//                     color:
//                       palette.text,
//                   }}
//                 >
//                   {
//                     item.submenuName
//                   }
//                 </h3>

//                 <VegMark
//                   item={item}
//                 />
//               </div>

//               <ItemBadges
//                 item={item}
//                 palette={
//                   palette
//                 }
//               />
//             </div>

//             <span
//               className="text-lg font-black shrink-0"
//               style={{
//                 color:
//                   palette.primary,
//               }}
//             >
//               ₹
//               {formatPrice(
//                 item.price,
//               )}
//             </span>
//           </div>

//           <ItemDescription
//             item={item}
//             palette={
//               palette
//             }
//           />

//           <AddOnHint
//             item={item}
//             palette={
//               palette
//             }
//           />
//         </div>

//         <ArrowUpRight
//           size={17}
//           style={{
//             color:
//               palette.secondary,
//           }}
//         />
//       </div>
//     </button>
//   );
// }

// /* ============================================================
//    THEME 4 — LITTLE JOY ARTISAN
// ============================================================ */

// function LittleJoyItem({
//   item,
//   palette,
//   onClick,
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="w-full text-left rounded-[28px] overflow-hidden transition-all duration-200 hover:-translate-y-0.5"
//       style={{
//         background:
//           "#FFFFFF",
//         border:
//           `1px solid ${palette.border}`,
//       }}
//     >
//       <div className="flex">
//         <ItemImage
//           item={item}
//           palette={
//             palette
//           }
//           className="w-[112px] h-[112px] sm:w-[132px] sm:h-[132px]"
//         />

//         <div className="flex-1 p-4 min-w-0">
//           <div className="flex items-start justify-between gap-3">
//             <div className="min-w-0">
//               <div className="flex gap-2 items-center">
//                 <h3
//                   className="text-sm sm:text-base font-black"
//                   style={{
//                     color:
//                       palette.primary,
//                   }}
//                 >
//                   {
//                     item.submenuName
//                   }
//                 </h3>

//                 <VegMark
//                   item={item}
//                 />
//               </div>

//               <ItemBadges
//                 item={item}
//                 palette={
//                   palette
//                 }
//               />
//             </div>

//             <span
//               className="text-base font-black shrink-0"
//               style={{
//                 color:
//                   palette.primary,
//               }}
//             >
//               ₹
//               {formatPrice(
//                 item.price,
//               )}
//             </span>
//           </div>

//           <ItemDescription
//             item={item}
//             palette={
//               palette
//             }
//           />

//           <div className="mt-3 flex items-center gap-2">
//             <Heart
//               size={12}
//               style={{
//                 color:
//                   palette.secondary,
//               }}
//             />

//             <AddOnHint
//               item={item}
//               palette={
//                 palette
//               }
//             />
//           </div>
//         </div>
//       </div>
//     </button>
//   );
// }

// /* ============================================================
//    THEME 5 — CALMO BISTRO
// ============================================================ */

// function CalmoItem({
//   item,
//   palette,
//   onClick,
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="relative w-full text-left rounded-2xl p-4 overflow-hidden"
//       style={{
//         background:
//           "#FFFFFF",
//         border:
//           `1px solid ${palette.border}`,
//       }}
//     >
//       <div
//         className="absolute left-0 top-0 bottom-0 w-1"
//         style={{
//           background:
//             palette.primary,
//         }}
//       />

//       <div className="flex gap-4">
//         <ItemImage
//           item={item}
//           palette={
//             palette
//           }
//           className="w-24 h-24 rounded-xl"
//         />

//         <div className="flex-1 min-w-0">
//           <div className="flex items-start justify-between gap-4">
//             <div>
//               <div className="flex items-center gap-2">
//                 <h3
//                   className="text-sm sm:text-base font-black"
//                   style={{
//                     color:
//                       palette.text,
//                   }}
//                 >
//                   {
//                     item.submenuName
//                   }
//                 </h3>

//                 <VegMark
//                   item={item}
//                 />
//               </div>

//               <ItemBadges
//                 item={item}
//                 palette={
//                   palette
//                 }
//               />
//             </div>

//             <span
//               className="text-base font-black"
//               style={{
//                 color:
//                   palette.primary,
//               }}
//             >
//               ₹
//               {formatPrice(
//                 item.price,
//               )}
//             </span>
//           </div>

//           <ItemDescription
//             item={item}
//             palette={
//               palette
//             }
//           />

//           <AddOnHint
//             item={item}
//             palette={
//               palette
//             }
//           />
//         </div>
//       </div>
//     </button>
//   );
// }

// /* ============================================================
//    THEME 6 — GLASS STUDIO
// ============================================================ */

// function GlassItem({
//   item,
//   palette,
//   onClick,
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="w-full text-left rounded-[26px] p-3.5 transition-all duration-200 hover:-translate-y-1"
//       style={{
//         background:
//           "rgba(255,255,255,0.68)",
//         border:
//           `1px solid ${palette.border}`,
//         backdropFilter:
//           "blur(18px)",
//         boxShadow:
//           "0 14px 36px rgba(20,20,40,0.08)",
//       }}
//     >
//       <div className="flex gap-3.5">
//         <ItemImage
//           item={item}
//           palette={
//             palette
//           }
//           className="w-24 h-24 rounded-[20px]"
//         />

//         <div className="flex-1 min-w-0">
//           <div className="flex items-start justify-between gap-3">
//             <div>
//               <div className="flex gap-2 items-center">
//                 <h3 className="text-sm font-black text-slate-900">
//                   {
//                     item.submenuName
//                   }
//                 </h3>

//                 <VegMark
//                   item={item}
//                 />
//               </div>

//               <ItemBadges
//                 item={item}
//                 palette={
//                   palette
//                 }
//               />
//             </div>

//             <span
//               className="text-base font-black"
//               style={{
//                 color:
//                   palette.primary,
//               }}
//             >
//               ₹
//               {formatPrice(
//                 item.price,
//               )}
//             </span>
//           </div>

//           <ItemDescription
//             item={item}
//             palette={
//               palette
//             }
//           />

//           <AddOnHint
//             item={item}
//             palette={
//               palette
//             }
//           />
//         </div>
//       </div>
//     </button>
//   );
// }

// /* ============================================================
//    THEME 7 — EDITORIAL
// ============================================================ */

// function EditorialItem({
//   item,
//   palette,
//   onClick,
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="w-full text-left py-5"
//       style={{
//         borderBottom:
//           `1px solid ${palette.border}`,
//       }}
//     >
//       <div className="flex gap-6 items-center">
//         <div className="flex-1 min-w-0">
//           <div className="flex items-center gap-2">
//             <h3
//               className="text-base sm:text-lg font-black tracking-tight"
//               style={{
//                 color:
//                   palette.text,
//               }}
//             >
//               {
//                 item.submenuName
//               }
//             </h3>

//             <VegMark
//               item={item}
//             />
//           </div>

//           <ItemBadges
//             item={item}
//             palette={
//               palette
//             }
//           />

//           <ItemDescription
//             item={item}
//             palette={
//               palette
//             }
//           />

//           <AddOnHint
//             item={item}
//             palette={
//               palette
//             }
//           />
//         </div>

//         {item.imageUrl && (
//           <ItemImage
//             item={item}
//             palette={
//               palette
//             }
//             className="w-24 h-24 sm:w-[120px] sm:h-[120px] rounded-none"
//           />
//         )}

//         <span
//           className="text-lg font-black shrink-0 self-start"
//           style={{
//             color:
//               palette.text,
//           }}
//         >
//           ₹
//           {formatPrice(
//             item.price,
//           )}
//         </span>
//       </div>
//     </button>
//   );
// }

// /* ============================================================
//    THEME 8 — OBSIDIAN GOLD
// ============================================================ */

// function ObsidianItem({
//   item,
//   palette,
//   onClick,
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="w-full text-left rounded-[24px] p-4"
//       style={{
//         background:
//           palette.surface,
//         border:
//           `1px solid ${palette.border}`,
//         boxShadow:
//           "0 14px 35px rgba(0,0,0,0.28)",
//       }}
//     >
//       <div className="flex gap-4">
//         <ItemImage
//           item={item}
//           palette={
//             palette
//           }
//           className="w-24 h-24 rounded-xl"
//         />

//         <div className="flex-1 min-w-0">
//           <div className="flex items-start justify-between gap-4">
//             <div>
//               <div className="flex items-center gap-2">
//                 <h3
//                   className="text-sm font-black"
//                   style={{
//                     color:
//                       palette.text,
//                   }}
//                 >
//                   {
//                     item.submenuName
//                   }
//                 </h3>

//                 <VegMark
//                   item={item}
//                 />
//               </div>

//               <ItemBadges
//                 item={item}
//                 palette={
//                   palette
//                 }
//                 dark
//               />
//             </div>

//             <span
//               className="text-base font-black"
//               style={{
//                 color:
//                   palette.primary,
//               }}
//             >
//               ₹
//               {formatPrice(
//                 item.price,
//               )}
//             </span>
//           </div>

//           <ItemDescription
//             item={item}
//             palette={
//               palette
//             }
//             dark
//           />

//           <AddOnHint
//             item={item}
//             palette={
//               palette
//             }
//             dark
//           />
//         </div>
//       </div>
//     </button>
//   );
// }

// /* ============================================================
//    THEME 9 — NORDIC MINIMAL
// ============================================================ */

// function NordicItem({
//   item,
//   palette,
//   onClick,
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="w-full text-left p-2"
//     >
//       <div className="flex gap-4 items-center">
//         <ItemImage
//           item={item}
//           palette={
//             palette
//           }
//           className="w-[90px] h-[90px] rounded-2xl"
//         />

//         <div className="flex-1 min-w-0">
//           <div className="flex items-start justify-between gap-4">
//             <div>
//               <div className="flex gap-2 items-center">
//                 <h3
//                   className="text-sm sm:text-base font-extrabold"
//                   style={{
//                     color:
//                       palette.text,
//                   }}
//                 >
//                   {
//                     item.submenuName
//                   }
//                 </h3>

//                 <VegMark
//                   item={item}
//                 />
//               </div>

//               <ItemDescription
//                 item={item}
//                 palette={
//                   palette
//                 }
//               />

//               <AddOnHint
//                 item={item}
//                 palette={
//                   palette
//                 }
//               />
//             </div>

//             <span
//               className="text-base font-extrabold shrink-0"
//               style={{
//                 color:
//                   palette.text,
//               }}
//             >
//               ₹
//               {formatPrice(
//                 item.price,
//               )}
//             </span>
//           </div>
//         </div>
//       </div>
//     </button>
//   );
// }

// /* ============================================================
//    THEME 10 — MODERN GRADIENT
// ============================================================ */

// function GradientItem({
//   item,
//   palette,
//   onClick,
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="w-full text-left rounded-[24px] p-[1px] overflow-hidden"
//       style={{
//         background:
//           `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
//       }}
//     >
//       <div className="rounded-[23px] p-3.5 bg-white">
//         <div className="flex gap-3.5">
//           <ItemImage
//             item={item}
//             palette={
//               palette
//             }
//             className="w-24 h-24 rounded-[19px]"
//           />

//           <div className="flex-1 min-w-0">
//             <div className="flex items-start justify-between gap-3">
//               <div>
//                 <div className="flex gap-2 items-center">
//                   <h3 className="text-sm font-black text-slate-900">
//                     {
//                       item.submenuName
//                     }
//                   </h3>

//                   <VegMark
//                     item={item}
//                   />
//                 </div>

//                 <ItemBadges
//                   item={item}
//                   palette={
//                     palette
//                   }
//                 />
//               </div>

//               <span
//                 className="text-base font-black"
//                 style={{
//                   color:
//                     palette.primary,
//                 }}
//               >
//                 ₹
//                 {formatPrice(
//                   item.price,
//                 )}
//               </span>
//             </div>

//             <ItemDescription
//               item={item}
//               palette={
//                 palette
//               }
//             />

//             <AddOnHint
//               item={item}
//               palette={
//                 palette
//               }
//             />
//           </div>
//         </div>
//       </div>
//     </button>
//   );
// }

// /* ============================================================
//    THEME 11 — EXECUTIVE
// ============================================================ */

// function ExecutiveItem({
//   item,
//   palette,
//   onClick,
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="w-full text-left rounded-2xl p-4 sm:p-5"
//       style={{
//         background:
//           palette.surface,
//         border:
//           `1px solid ${palette.border}`,
//       }}
//     >
//       <div className="flex gap-5">
//         <ItemImage
//           item={item}
//           palette={
//             palette
//           }
//           className="w-[92px] h-[92px] sm:w-[104px] sm:h-[104px] rounded-xl"
//         />

//         <div className="flex-1 min-w-0">
//           <div className="flex items-start justify-between gap-4">
//             <div>
//               <div className="flex items-center gap-2">
//                 <h3
//                   className="text-sm sm:text-base font-extrabold"
//                   style={{
//                     color:
//                       palette.text,
//                   }}
//                 >
//                   {
//                     item.submenuName
//                   }
//                 </h3>

//                 <VegMark
//                   item={item}
//                 />
//               </div>

//               <ItemBadges
//                 item={item}
//                 palette={
//                   palette
//                 }
//               />
//             </div>

//             <span
//               className="shrink-0 text-base sm:text-lg font-extrabold"
//               style={{
//                 color:
//                   palette.primary,
//               }}
//             >
//               ₹
//               {formatPrice(
//                 item.price,
//               )}
//             </span>
//           </div>

//           <ItemDescription
//             item={item}
//             palette={
//               palette
//             }
//           />

//           <AddOnHint
//             item={item}
//             palette={
//               palette
//             }
//           />
//         </div>
//       </div>
//     </button>
//   );
// }

// /* ============================================================
//    THEME 12 — NEON FOOD
// ============================================================ */

// function NeonItem({
//   item,
//   palette,
//   onClick,
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="w-full text-left rounded-[22px] p-[1px]"
//       style={{
//         background:
//           `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
//         boxShadow:
//           `0 0 20px ${palette.primary}19`,
//       }}
//     >
//       <div
//         className="rounded-[21px] p-3.5"
//         style={{
//           background:
//             palette.surface,
//         }}
//       >
//         <div className="flex gap-3.5">
//           <ItemImage
//             item={item}
//             palette={
//               palette
//             }
//             className="w-24 h-24 rounded-[17px]"
//           />

//           <div className="flex-1 min-w-0">
//             <div className="flex items-start justify-between gap-3">
//               <div>
//                 <div className="flex items-center gap-2">
//                   <h3
//                     className="text-sm font-black"
//                     style={{
//                       color:
//                         palette.text,
//                     }}
//                   >
//                     {
//                       item.submenuName
//                     }
//                   </h3>

//                   <VegMark
//                     item={item}
//                   />
//                 </div>

//                 <ItemBadges
//                   item={item}
//                   palette={
//                     palette
//                   }
//                   dark
//                 />
//               </div>

//               <span
//                 className="text-base font-black"
//                 style={{
//                   color:
//                     palette.primary,
//                   textShadow:
//                     `0 0 10px ${palette.primary}`,
//                 }}
//               >
//                 ₹
//                 {formatPrice(
//                   item.price,
//                 )}
//               </span>
//             </div>

//             <ItemDescription
//               item={item}
//               palette={
//                 palette
//               }
//               dark
//             />

//             <AddOnHint
//               item={item}
//               palette={
//                 palette
//               }
//               dark
//             />
//           </div>
//         </div>
//       </div>
//     </button>
//   );
// }

// /* ============================================================
//    FOOTER
// ============================================================ */

// function ThemeFooter({
//   variant,
//   palette,
//   businessName,
// }) {
//   if (
//     variant ===
//     "brewhaus-cobalt"
//   ) {
//     return (
//       <footer
//         className="px-6 sm:px-10 py-8"
//         style={{
//           background:
//             palette.dark,
//           color:
//             "#FFFFFF",
//         }}
//       >
//         <div className="flex items-end justify-between gap-5">
//           <div>
//             <p
//               className="text-xl font-black"
//               style={{
//                 color:
//                   palette.secondary,
//               }}
//             >
//               {businessName ||
//                 "brewhaus"}
//             </p>

//             <p className="text-[8px] tracking-[0.28em] font-bold text-white/60">
//               COFFEE · KITCHEN
//             </p>
//           </div>

//           <Coffee
//             size={28}
//             style={{
//               color:
//                 palette.secondary,
//             }}
//           />
//         </div>
//       </footer>
//     );
//   }

//   if (
//     variant ===
//     "obsidian-gold"
//   ) {
//     return (
//       <footer
//         className="px-6 sm:px-10 py-8 text-center"
//         style={{
//           background:
//             "#090909",
//           borderTop:
//             `1px solid ${palette.border}`,
//         }}
//       >
//         <p
//           className="text-[9px] uppercase tracking-[0.32em] font-black"
//           style={{
//             color:
//               palette.primary,
//           }}
//         >
//           {businessName ||
//             "Your Business"}
//         </p>

//         <p
//           className="mt-2 text-[8px]"
//           style={{
//             color:
//               palette.muted,
//           }}
//         >
//           Scan to order · Digital Menu
//         </p>
//       </footer>
//     );
//   }

//   if (
//     variant ===
//     "neon-food"
//   ) {
//     return (
//       <footer
//         className="px-6 sm:px-10 py-8 text-center"
//         style={{
//           background:
//             palette.dark,
//           borderTop:
//             `1px solid ${palette.border}`,
//         }}
//       >
//         <div className="flex justify-center items-center gap-3">
//           <Zap
//             size={15}
//             style={{
//               color:
//                 palette.primary,
//             }}
//           />

//           <span
//             className="text-[9px] font-black tracking-[0.2em] uppercase"
//             style={{
//               color:
//                 palette.primary,
//             }}
//           >
//             {businessName ||
//               "Your Business"}
//           </span>

//           <Zap
//             size={15}
//             style={{
//               color:
//                 palette.secondary,
//             }}
//           />
//         </div>

//         <p className="mt-2 text-[8px] text-slate-500">
//           Scan to order · Digital Menu
//         </p>
//       </footer>
//     );
//   }

//   return (
//     <footer
//       className="px-5 sm:px-8 lg:px-10 pb-5 sm:pb-7 pt-7"
//       style={{
//         background:
//           variant ===
//           "little-joy-artisan"
//             ? "#EEF6F8"
//             : undefined,
//       }}
//     >
//       <div
//         className="border-t pt-4 flex items-center justify-between gap-3"
//         style={{
//           borderColor:
//             palette.border,
//         }}
//       >
//         <p
//           className="text-[8px] sm:text-[9px]"
//           style={{
//             color:
//               palette.muted,
//           }}
//         >
//           Scan to order · Digital Menu
//         </p>

//         <p
//           className="text-[8px] sm:text-[9px] font-black"
//           style={{
//             color:
//               palette.primary,
//           }}
//         >
//           {businessName ||
//             "Your Business"}
//         </p>
//       </div>
//     </footer>
//   );
// }

// /* ============================================================
//    CART BUTTON
// ============================================================ */

// function ThemeCartButton({
//   variant,
//   palette,
//   cartCount,
//   cartTotal,
//   onClick,
// }) {
//   const isDark =
//     variant ===
//       "obsidian-gold" ||
//     variant ===
//       "neon-food";

//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="no-print fixed bottom-6 right-6 z-40 rounded-full px-5 py-3 flex items-center gap-3 shadow-2xl"
//       style={{
//         background:
//           palette.primary,
//         color:
//           isDark
//             ? "#000000"
//             : "#FFFFFF",
//         boxShadow:
//           variant ===
//             "neon-food"
//             ? `0 0 24px ${palette.primary}66`
//             : undefined,
//       }}
//     >
//       <ShoppingBag
//         size={17}
//       />

//       <span className="text-xs font-black">
//         {cartCount}{" "}
//         {cartCount === 1
//           ? "item"
//           : "items"}
//       </span>

//       <span
//         className="h-4 w-px"
//         style={{
//           background:
//             isDark
//               ? "#00000033"
//               : "#FFFFFF66",
//         }}
//       />

//       <span className="text-xs font-black">
//         ₹
//         {Math.round(
//           cartTotal,
//         ).toLocaleString(
//           "en-IN",
//         )}
//       </span>
//     </button>
//   );
// }

// /* ============================================================
//    ITEM DETAIL MODAL
// ============================================================ */

// function ItemDetailModal({
//   item,
//   variant,
//   palette,
//   onClose,
//   onAddToCart,
// }) {
//   const availableAddOns =
//     Array.isArray(
//       item.addOns,
//     )
//       ? item.addOns.filter(
//           (addOn) =>
//             addOn?.isAvailable !==
//             false,
//         )
//       : [];

//   const [
//     selectedAddOns,
//     setSelectedAddOns,
//   ] = useState([]);

//   const [
//     quantity,
//     setQuantity,
//   ] = useState(1);

//   const itemPrice =
//     toNumber(
//       item.price,
//     );

//   const addOnTotal =
//     selectedAddOns.reduce(
//       (
//         total,
//         addOn,
//       ) =>
//         total +
//         toNumber(
//           addOn.price,
//         ),
//       0,
//     );

//   const total =
//     (
//       itemPrice +
//       addOnTotal
//     ) *
//     quantity;

//   const isDark =
//     variant ===
//       "obsidian-gold" ||
//     variant ===
//       "neon-food";

//   const toggleAddOn = (
//     addOn,
//   ) => {
//     setSelectedAddOns(
//       (previous) => {
//         const exists =
//           previous.some(
//             (entry) =>
//               entry.id ===
//               addOn.id,
//           );

//         if (exists) {
//           return previous.filter(
//             (entry) =>
//               entry.id !==
//               addOn.id,
//           );
//         }

//         return [
//           ...previous,
//           addOn,
//         ];
//       },
//     );
//   };

//   return (
//     <div
//       className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
//       style={{
//         background:
//           "rgba(0,0,0,0.58)",
//       }}
//     >
//       <div
//         className="w-full sm:max-w-md max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl shadow-2xl"
//         style={{
//           background:
//             isDark
//               ? palette.surface
//               : "#FFFFFF",
//           color:
//             isDark
//               ? palette.text
//               : "#0F172A",
//         }}
//       >
//         {/* IMAGE */}

//         {item.imageUrl ? (
//           <div className="relative h-52 sm:h-60 overflow-hidden rounded-t-3xl sm:rounded-t-2xl">
//             <img
//               src={item.imageUrl}
//               alt={
//                 item.submenuName ||
//                 "Menu item"
//               }
//               className="w-full h-full object-cover"
//               crossOrigin="anonymous"
//             />

//             <button
//               type="button"
//               onClick={onClose}
//               className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center"
//               style={{
//                 background:
//                   "rgba(0,0,0,0.52)",
//                 color:
//                   "#FFFFFF",
//               }}
//             >
//               <X
//                 size={17}
//               />
//             </button>
//           </div>
//         ) : (
//           <div className="flex justify-end p-3">
//             <button
//               type="button"
//               onClick={onClose}
//               className="w-9 h-9 rounded-full flex items-center justify-center"
//               style={{
//                 background:
//                   isDark
//                     ? "rgba(255,255,255,0.08)"
//                     : "#F1F5F9",
//                 color:
//                   isDark
//                     ? palette.muted
//                     : "#64748B",
//               }}
//             >
//               <X
//                 size={17}
//               />
//             </button>
//           </div>
//         )}

//         <div className="p-5">
//           {/* TITLE */}

//           <div className="flex items-start justify-between gap-4">
//             <div>
//               <div className="flex items-center gap-2">
//                 <h2
//                   className="text-lg font-black"
//                   style={{
//                     color:
//                       isDark
//                         ? palette.text
//                         : "#0F172A",
//                   }}
//                 >
//                   {
//                     item.submenuName
//                   }
//                 </h2>

//                 <VegMark
//                   item={item}
//                 />
//               </div>

//               {item.description && (
//                 <p
//                   className="text-xs leading-relaxed mt-1.5"
//                   style={{
//                     color:
//                       palette.muted,
//                   }}
//                 >
//                   {
//                     item.description
//                   }
//                 </p>
//               )}
//             </div>

//             <p
//               className="text-lg font-black"
//               style={{
//                 color:
//                   palette.primary,
//               }}
//             >
//               ₹
//               {formatPrice(
//                 item.price,
//               )}
//             </p>
//           </div>

//           {/* BADGES */}

//           <ItemBadges
//             item={item}
//             palette={
//               palette
//             }
//             dark={isDark}
//           />

//           {/* ADDONS */}

//           {availableAddOns.length >
//             0 && (
//             <div className="mt-5">
//               <div>
//                 <h3
//                   className="text-xs font-black"
//                   style={{
//                     color:
//                       isDark
//                         ? palette.text
//                         : "#0F172A",
//                   }}
//                 >
//                   Make it better
//                 </h3>

//                 <p
//                   className="text-[9px] mt-0.5"
//                   style={{
//                     color:
//                       palette.muted,
//                   }}
//                 >
//                   Add something to your order
//                 </p>
//               </div>

//               <div className="mt-2 space-y-2">
//                 {availableAddOns.map(
//                   (
//                     addOn,
//                   ) => {
//                     const selected =
//                       selectedAddOns.some(
//                         (
//                           entry,
//                         ) =>
//                           entry.id ===
//                           addOn.id,
//                       );

//                     return (
//                       <button
//                         type="button"
//                         key={
//                           addOn.id ??
//                           addOn.name
//                         }
//                         onClick={() =>
//                           toggleAddOn(
//                             addOn,
//                           )
//                         }
//                         className="w-full flex items-center justify-between gap-3 p-3 rounded-xl border text-left"
//                         style={{
//                           background:
//                             selected
//                               ? palette.primary +
//                                 "12"
//                               : isDark
//                                 ? "rgba(255,255,255,0.035)"
//                                 : "#FFFFFF",
//                           borderColor:
//                             selected
//                               ? palette.primary
//                               : palette.border,
//                         }}
//                       >
//                         <div className="flex items-center gap-2.5">
//                           <span
//                             className="w-5 h-5 rounded-md border flex items-center justify-center"
//                             style={{
//                               borderColor:
//                                 selected
//                                   ? palette.primary
//                                   : palette.border,
//                               background:
//                                 selected
//                                   ? palette.primary
//                                   : "transparent",
//                               color:
//                                 "#FFFFFF",
//                             }}
//                           >
//                             {selected && (
//                               <Check
//                                 size={
//                                   12
//                                 }
//                               />
//                             )}
//                           </span>

//                           <span
//                             className="text-[10px] font-bold"
//                             style={{
//                               color:
//                                 isDark
//                                   ? palette.text
//                                   : "#334155",
//                             }}
//                           >
//                             {
//                               addOn.name
//                             }
//                           </span>
//                         </div>

//                         <span
//                           className="text-[10px] font-black"
//                           style={{
//                             color:
//                               isDark
//                                 ? palette.primary
//                                 : "#0F172A",
//                           }}
//                         >
//                           +₹
//                           {formatPrice(
//                             addOn.price,
//                           )}
//                         </span>
//                       </button>
//                     );
//                   },
//                 )}
//               </div>
//             </div>
//           )}

//           {/* QUANTITY */}

//           <div className="mt-5 flex items-center justify-between">
//             <span
//               className="text-xs font-bold"
//               style={{
//                 color:
//                   isDark
//                     ? palette.text
//                     : "#334155",
//               }}
//             >
//               Quantity
//             </span>

//             <div className="flex items-center gap-3">
//               <button
//                 type="button"
//                 onClick={() =>
//                   setQuantity(
//                     (
//                       previous,
//                     ) =>
//                       Math.max(
//                         1,
//                         previous -
//                           1,
//                       ),
//                   )
//                 }
//                 className="w-8 h-8 rounded-lg flex items-center justify-center"
//                 style={{
//                   background:
//                     isDark
//                       ? "rgba(255,255,255,0.08)"
//                       : "#F1F5F9",
//                   color:
//                     isDark
//                       ? palette.text
//                       : "#475569",
//                 }}
//               >
//                 <Minus
//                   size={13}
//                 />
//               </button>

//               <span
//                 className="w-5 text-center text-sm font-black"
//                 style={{
//                   color:
//                     isDark
//                       ? palette.text
//                       : "#0F172A",
//                 }}
//               >
//                 {quantity}
//               </span>

//               <button
//                 type="button"
//                 onClick={() =>
//                   setQuantity(
//                     (
//                       previous,
//                     ) =>
//                       previous +
//                       1,
//                   )
//                 }
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
//                 style={{
//                   background:
//                     palette.primary,
//                 }}
//               >
//                 <Plus
//                   size={13}
//                 />
//               </button>
//             </div>
//           </div>

//           {/* ADD TO CART */}

//           <button
//             type="button"
//             onClick={() => {
//               for (
//                 let index = 0;
//                 index <
//                 quantity;
//                 index += 1
//               ) {
//                 onAddToCart(
//                   item,
//                   selectedAddOns,
//                 );
//               }
//             }}
//             className="w-full mt-5 py-3 rounded-xl text-xs font-black flex items-center justify-center gap-2"
//             style={{
//               background:
//                 palette.primary,
//               color:
//                 isDark
//                   ? "#000000"
//                   : "#FFFFFF",
//               boxShadow:
//                 variant ===
//                 "neon-food"
//                   ? `0 0 18px ${palette.primary}55`
//                   : undefined,
//             }}
//           >
//             <ShoppingBag
//               size={15}
//             />

//             Add to Cart · ₹
//             {Math.round(
//               total,
//             ).toLocaleString(
//               "en-IN",
//             )}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ============================================================
//    CART MODAL
// ============================================================ */

// function CartModal({
//   cart,
//   total,
//   variant,
//   palette,
//   onClose,
//   onUpdateQuantity,
//   onRemove,
// }) {
//   const isDark =
//     variant ===
//       "obsidian-gold" ||
//     variant ===
//       "neon-food";

//   return (
//     <div
//       className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center p-0 sm:p-4"
//       style={{
//         background:
//           "rgba(0,0,0,0.58)",
//       }}
//     >
//       <div
//         className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl shadow-2xl"
//         style={{
//           background:
//             isDark
//               ? palette.surface
//               : "#FFFFFF",
//         }}
//       >
//         {/* HEADER */}

//         <div
//           className="sticky top-0 z-10 p-4 flex items-center justify-between border-b"
//           style={{
//             background:
//               isDark
//                 ? palette.surface
//                 : "#FFFFFF",
//             borderColor:
//               palette.border,
//           }}
//         >
//           <div>
//             <h2
//               className="text-sm font-black"
//               style={{
//                 color:
//                   isDark
//                     ? palette.text
//                     : "#0F172A",
//               }}
//             >
//               Your Order
//             </h2>

//             <p
//               className="text-[9px] mt-0.5"
//               style={{
//                 color:
//                   palette.muted,
//               }}
//             >
//               {cart.length}{" "}
//               line
//               {cart.length ===
//               1
//                 ? ""
//                 : "s"}
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={onClose}
//             className="w-8 h-8 rounded-lg flex items-center justify-center"
//             style={{
//               background:
//                 isDark
//                   ? "rgba(255,255,255,0.08)"
//                   : "#F1F5F9",
//               color:
//                 palette.muted,
//             }}
//           >
//             <X
//               size={15}
//             />
//           </button>
//         </div>

//         {/* ITEMS */}

//         <div className="p-4 space-y-2.5">
//           {cart.length ===
//           0 ? (
//             <div className="py-10 text-center">
//               <ShoppingBag
//                 size={26}
//                 className="mx-auto"
//                 style={{
//                   color:
//                     palette.border,
//                 }}
//               />

//               <p
//                 className="text-xs mt-3"
//                 style={{
//                   color:
//                     palette.muted,
//                 }}
//               >
//                 Your cart is empty.
//               </p>
//             </div>
//           ) : (
//             cart.map(
//               (
//                 entry,
//               ) => {
//                 const addOnTotal =
//                   entry.selectedAddOns.reduce(
//                     (
//                       sum,
//                       addOn,
//                     ) =>
//                       sum +
//                       toNumber(
//                         addOn.price,
//                       ),
//                     0,
//                   );

//                 const unitPrice =
//                   toNumber(
//                     entry.item.price,
//                   ) +
//                   addOnTotal;

//                 return (
//                   <div
//                     key={
//                       entry.key
//                     }
//                     className="rounded-xl border p-3"
//                     style={{
//                       background:
//                         isDark
//                           ? "rgba(255,255,255,0.03)"
//                           : "#FFFFFF",
//                       borderColor:
//                         palette.border,
//                     }}
//                   >
//                     <div className="flex items-start justify-between gap-3">
//                       <div className="flex-1 min-w-0">
//                         <p
//                           className="text-[11px] font-black"
//                           style={{
//                             color:
//                               isDark
//                                 ? palette.text
//                                 : "#0F172A",
//                           }}
//                         >
//                           {
//                             entry
//                               .item
//                               .submenuName
//                           }
//                         </p>

//                         {entry
//                           .selectedAddOns
//                           .length >
//                           0 && (
//                           <p
//                             className="text-[8px] mt-1 leading-relaxed"
//                             style={{
//                               color:
//                                 palette.muted,
//                             }}
//                           >
//                             +
//                             {entry.selectedAddOns
//                               .map(
//                                 (
//                                   addOn,
//                                 ) =>
//                                   addOn.name,
//                               )
//                               .join(
//                                 ", ",
//                               )}
//                           </p>
//                         )}
//                       </div>

//                       <p
//                         className="text-[11px] font-black"
//                         style={{
//                           color:
//                             isDark
//                               ? palette.primary
//                               : "#0F172A",
//                         }}
//                       >
//                         ₹
//                         {Math.round(
//                           unitPrice *
//                             entry.quantity,
//                         ).toLocaleString(
//                           "en-IN",
//                         )}
//                       </p>
//                     </div>

//                     <div className="mt-3 flex items-center justify-between">
//                       <button
//                         type="button"
//                         onClick={() =>
//                           onRemove(
//                             entry.key,
//                           )
//                         }
//                         className="text-[9px] font-bold text-red-500"
//                       >
//                         Remove
//                       </button>

//                       <div className="flex items-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() =>
//                             onUpdateQuantity(
//                               entry.key,
//                               entry.quantity -
//                                 1,
//                             )
//                           }
//                           className="w-7 h-7 rounded-lg flex items-center justify-center"
//                           style={{
//                             background:
//                               isDark
//                                 ? "rgba(255,255,255,0.08)"
//                                 : "#F1F5F9",
//                             color:
//                               isDark
//                                 ? palette.text
//                                 : "#475569",
//                           }}
//                         >
//                           <Minus
//                             size={
//                               11
//                             }
//                           />
//                         </button>

//                         <span
//                           className="w-5 text-center text-[10px] font-bold"
//                           style={{
//                             color:
//                               isDark
//                                 ? palette.text
//                                 : "#0F172A",
//                           }}
//                         >
//                           {
//                             entry.quantity
//                           }
//                         </span>

//                         <button
//                           type="button"
//                           onClick={() =>
//                             onUpdateQuantity(
//                               entry.key,
//                               entry.quantity +
//                                 1,
//                             )
//                           }
//                           className="w-7 h-7 rounded-lg flex items-center justify-center"
//                           style={{
//                             background:
//                               palette.primary,
//                             color:
//                               isDark
//                                 ? "#000000"
//                                 : "#FFFFFF",
//                           }}
//                         >
//                           <Plus
//                             size={
//                               11
//                             }
//                           />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               },
//             )
//           )}
//         </div>

//         {/* TOTAL */}

//         {cart.length >
//           0 && (
//           <div
//             className="sticky bottom-0 p-4 border-t"
//             style={{
//               background:
//                 isDark
//                   ? palette.surface
//                   : "#FFFFFF",
//               borderColor:
//                 palette.border,
//             }}
//           >
//             <div className="flex items-center justify-between">
//               <span
//                 className="text-xs font-bold"
//                 style={{
//                   color:
//                     palette.muted,
//                 }}
//               >
//                 Total
//               </span>

//               <span
//                 className="text-lg font-black"
//                 style={{
//                   color:
//                     isDark
//                       ? palette.primary
//                       : "#0F172A",
//                 }}
//               >
//                 ₹
//                 {Math.round(
//                   total,
//                 ).toLocaleString(
//                   "en-IN",
//                 )}
//               </span>
//             </div>

//             <button
//               type="button"
//               className="w-full mt-3 py-3 rounded-xl text-xs font-black"
//               style={{
//                 background:
//                   palette.primary,
//                 color:
//                   isDark
//                     ? "#000000"
//                     : "#FFFFFF",
//                 boxShadow:
//                   variant ===
//                   "neon-food"
//                     ? `0 0 18px ${palette.primary}55`
//                     : undefined,
//               }}
//               onClick={() => {
//                 alert(
//                   "Connect this button to your order API.",
//                 );
//               }}
//             >
//               Proceed to Order
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// /* ============================================================
//    EMPTY MENU
// ============================================================ */

// function EmptyMenuPreview({
//   variant,
//   palette,
//   businessName,
//   logoUrl,
// }) {
//   const isDark =
//     variant ===
//       "obsidian-gold" ||
//     variant ===
//       "neon-food";

//   return (
//     <div
//       className="min-h-[760px] flex flex-col items-center justify-center text-center px-8 py-14"
//       style={{
//         background:
//           isDark
//             ? palette.background
//             : palette.background,
//       }}
//     >
//       <LogoBubble
//         logoUrl={logoUrl}
//         businessName={
//           businessName ||
//           "Your Business"
//         }
//         palette={{
//           ...palette,
//           background:
//             isDark
//               ? palette.surface
//               : "#FFFFFF",
//         }}
//         rounded="rounded-[24px]"
//         darkMode={isDark}
//       />

//       <div className="mt-6">
//         <span
//           className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[8px] font-black uppercase tracking-[0.18em]"
//           style={{
//             background:
//               palette.primary +
//               "14",
//             color:
//               palette.primary,
//           }}
//         >
//           <Sparkles
//             size={10}
//           />
//           Digital Menu
//         </span>
//       </div>

//       <h2
//         className="mt-5 text-2xl font-black"
//         style={{
//           color:
//             isDark
//               ? palette.text
//               : palette.text,
//         }}
//       >
//         {businessName ||
//           "Your Business"}
//       </h2>

//       <p
//         className="mt-2 text-xs max-w-sm leading-relaxed"
//         style={{
//           color:
//             palette.muted,
//         }}
//       >
//         Add menu categories and items to see your selected theme here.
//       </p>
//     </div>
//   );
// }

// /* ============================================================
//    CART KEY
// ============================================================ */

// function createCartKey(
//   item,
//   addOns = [],
// ) {
//   const addOnIds =
//     addOns
//       .map(
//         (addOn) =>
//           addOn?.id ??
//           addOn?.name,
//       )
//       .sort()
//       .join("-");

//   return `${item?.menuId}-${item?.submenuId}-${addOnIds}`;
// }


"use client";

import React, {
  useMemo,
  useState,
} from "react";

import {
  BadgeCheck,
  Check,
  CircleCheck,
  Coffee,
  Crown,
  Flame,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  Utensils,
  Waves,
  X,
  Zap,
} from "lucide-react";

import {
  getTheme,
  getNormalizedThemeId,
} from "./themes/themeConfig";

/* ============================================================
   THEME VARIANT FALLBACK
============================================================ */

const THEME_VARIANTS = {
  theme1: "lookies-pop",
  theme2: "horangi-doodle",
  theme3: "brewhaus-cobalt",
  theme4: "little-joy-artisan",
  theme5: "calmo-bistro",
  theme6: "glass-studio",
  theme7: "editorial",
  theme8: "obsidian-gold",
  theme9: "nordic-minimal",
  theme10: "modern-gradient",
  theme11: "executive",
  theme12: "neon-food",
};

/* ============================================================
   HELPERS
============================================================ */

function toNumber(value) {
  const number =
    Number.parseFloat(value);

  return Number.isFinite(number)
    ? number
    : 0;
}

function formatPrice(value) {
  const number =
    toNumber(value);

  if (!number) {
    return "0";
  }

  return Number.isInteger(number)
    ? number.toLocaleString(
        "en-IN",
      )
    : number.toFixed(2);
}

function safeText(
  value,
  fallback = "",
) {
  if (
    value === null ||
    value === undefined
  ) {
    return fallback;
  }

  return String(value);
}

/* ============================================================
   NORMALIZE CATEGORIES
============================================================ */

function normalizeCategories(
  categories,
) {
  if (
    !Array.isArray(categories)
  ) {
    return [];
  }

  return categories.map(
    (
      category,
      categoryIndex,
    ) => ({
      ...category,

      menuId:
        category?.menuId ??
        categoryIndex + 1,

      menuName:
        category?.menuName ||
        "Category",

      items:
        Array.isArray(
          category?.items,
        )
          ? category.items.map(
              (
                item,
                itemIndex,
              ) => ({
                ...item,

                menuId:
                  item?.menuId ??
                  category?.menuId ??
                  categoryIndex + 1,

                submenuId:
                  item?.submenuId ??
                  itemIndex + 1,

                submenuName:
                  item?.submenuName ||
                  "Menu Item",

                price:
                  item?.price ??
                  "",

                description:
                  item?.description ||
                  "",

                imageUrl:
                  item?.imageUrl ||
                  "",

                isAvailable:
                  item?.isAvailable !==
                  false,

                isActive:
                  item?.isActive !==
                  false,

                isVeg:
                  item?.isVeg,

                isBestSeller:
                  Boolean(
                    item?.isBestSeller,
                  ),

                isFeatured:
                  Boolean(
                    item?.isFeatured,
                  ),

                isRecommended:
                  Boolean(
                    item?.isRecommended,
                  ),

                addOns:
                  Array.isArray(
                    item?.addOns,
                  )
                    ? item.addOns
                    : [],
              }),
            )
          : [],
    }),
  );
}

/* ============================================================
   THEME VARIANT
============================================================ */

function getThemeVariant(
  themeId,
  theme,
) {
  const configuredVariant =
    theme?.styleVariant;

  if (
    typeof configuredVariant ===
      "string" &&
    configuredVariant.trim()
  ) {
    return configuredVariant
      .trim()
      .toLowerCase();
  }

  return (
    THEME_VARIANTS[
      themeId
    ] ||
    "executive"
  );
}

/* ============================================================
   PALETTE FALLBACKS
============================================================ */

const FALLBACK_PALETTES = {
  theme1: {
    background: "#FFF9F1",
    surface: "#FFFFFF",
    primary: "#E56717",
    secondary: "#67BDB0",
    text: "#2F241D",
    muted: "#806F63",
    border: "#F4D3B8",
    dark: "#2F241D",
  },

  theme2: {
    background: "#F7FBFF",
    surface: "#FFFFFF",
    primary: "#1153C2",
    secondary: "#7AA7FF",
    text: "#15223A",
    muted: "#667085",
    border: "#D6E4FF",
    dark: "#103B91",
  },

  theme3: {
    background: "#EEF2FF",
    surface: "#FFFFFF",
    primary: "#1E3B8A",
    secondary: "#F9A8D4",
    text: "#111827",
    muted: "#6B7280",
    border: "#CBD5E1",
    dark: "#0B1635",
  },

  theme4: {
    background: "#F3F8FA",
    surface: "#FFFFFF",
    primary: "#0E4E73",
    secondary: "#76B4CE",
    text: "#173042",
    muted: "#6C7B86",
    border: "#D7E8EF",
    dark: "#0E4E73",
  },

  theme5: {
    background: "#EFF7F7",
    surface: "#FFFFFF",
    primary: "#165D72",
    secondary: "#41A7B9",
    text: "#123343",
    muted: "#657983",
    border: "#D2E8E9",
    dark: "#123D4C",
  },

  theme6: {
    background: "#F5F2FF",
    surface: "#FFFFFF",
    primary: "#7558D6",
    secondary: "#B7A3FF",
    text: "#261E3C",
    muted: "#756D86",
    border: "#E3DBFF",
    dark: "#201633",
  },

  theme7: {
    background: "#FCFAF7",
    surface: "#FFFFFF",
    primary: "#171717",
    secondary: "#8A8A8A",
    text: "#171717",
    muted: "#737373",
    border: "#E6E1DA",
    dark: "#111111",
  },

  theme8: {
    background: "#111111",
    surface: "#1B1B1B",
    primary: "#D7B56D",
    secondary: "#8F7A54",
    text: "#F7F1E5",
    muted: "#A8A19A",
    border: "#3A342B",
    dark: "#090909",
  },

  theme9: {
    background: "#F7F7F2",
    surface: "#FFFFFF",
    primary: "#536A59",
    secondary: "#A2B5A7",
    text: "#243128",
    muted: "#778178",
    border: "#DCE2DC",
    dark: "#243128",
  },

  theme10: {
    background: "#F4F4FF",
    surface: "#FFFFFF",
    primary: "#6158E8",
    secondary: "#D46EF2",
    text: "#1D2040",
    muted: "#72768E",
    border: "#DDD8FF",
    dark: "#201A53",
  },

  theme11: {
    background: "#F8F8F6",
    surface: "#FFFFFF",
    primary: "#111827",
    secondary: "#64748B",
    text: "#0F172A",
    muted: "#64748B",
    border: "#E2E8F0",
    dark: "#0F172A",
  },

  theme12: {
    background: "#080A0C",
    surface: "#111417",
    primary: "#E9FF3B",
    secondary: "#FF4DD2",
    text: "#F8FAFC",
    muted: "#94A3B8",
    border: "#252A30",
    dark: "#050608",
  },
};

function getPalette(
  themeId,
  theme,
) {
  const fallback =
    FALLBACK_PALETTES[
      themeId
    ] ||
    FALLBACK_PALETTES.theme11;

  const configured =
    theme?.preview || {};

  return {
    ...fallback,
    ...configured,
  };
}

/* ============================================================
   THEME CLASSES
============================================================ */

function getThemeClasses(
  theme,
) {
  const classes =
    theme?.classes || {};

  return {
    page:
      classes.page ||
      "bg-white text-slate-900",

    pageBackground:
      classes.pageBackground ||
      "bg-white",

    header:
      classes.header ||
      "bg-white text-slate-900",

    headerDark:
      classes.headerDark ||
      classes.header ||
      "bg-slate-950 text-white",

    category:
      classes.category ||
      "text-slate-900",

    categoryAccent:
      classes.categoryAccent ||
      classes.accent ||
      "text-slate-900",

    accent:
      classes.accent ||
      "text-slate-900",

    accentBg:
      classes.accentBg ||
      "bg-slate-900",

    accentHover:
      classes.accentHover ||
      "hover:bg-slate-950",

    accentSoft:
      classes.accentSoft ||
      "bg-slate-100",

    accentBorder:
      classes.accentBorder ||
      "border-slate-200",

    surface:
      classes.surface ||
      "bg-white",

    surfaceSoft:
      classes.surfaceSoft ||
      "bg-slate-50",

    text:
      classes.text ||
      "text-slate-900",

    muted:
      classes.muted ||
      "text-slate-500",

    border:
      classes.border ||
      "border-slate-200",

    divider:
      classes.divider ||
      "border-slate-200",

    price:
      classes.price ||
      "text-slate-900",

    button:
      classes.button ||
      "bg-slate-900 text-white",

    badge:
      classes.badge ||
      "bg-slate-100 text-slate-700 border-slate-200",
  };
}

/* ============================================================
   CART KEY
============================================================ */

function createCartKey(
  item,
  addOns = [],
) {
  const addOnIds =
    addOns
      .map(
        (addOn) =>
          addOn?.id ??
          addOn?.name ??
          "addon",
      )
      .sort()
      .join("-");

  return `${item?.menuId ?? "menu"}-${item?.submenuId ?? "item"}-${addOnIds}`;
}

/* ============================================================
   MAIN COMPONENT
============================================================ */

export default function MenuPreview({
  themeId = "theme11",
  businessName = "",
  logoUrl = "",
  categories = [],
}) {
  const normalizedThemeId =
    getNormalizedThemeId(
      themeId,
    );

  const normalizedCategories =
    useMemo(
      () =>
        normalizeCategories(
          categories,
        ),
      [categories],
    );

  /* ==========================================================
     IMPORTANT:
     Theme always comes from themeConfig.js
  ========================================================== */

  const theme = useMemo(
    () =>
      getTheme(
        normalizedThemeId,
      ),
    [normalizedThemeId],
  );

  const variant =
    getThemeVariant(
      normalizedThemeId,
      theme,
    );

  const palette = useMemo(
    () =>
      getPalette(
        normalizedThemeId,
        theme,
      ),
    [normalizedThemeId, theme],
  );

  const classes =
    useMemo(
      () =>
        getThemeClasses(
          theme,
        ),
      [theme],
    );

  const [
    selectedItem,
    setSelectedItem,
  ] = useState(null);

  const [
    cart,
    setCart,
  ] = useState([]);

  const [
    cartOpen,
    setCartOpen,
  ] = useState(false);

  /* ==========================================================
     ADD TO CART
  ========================================================== */

  const addToCart = (
    item,
    selectedAddOns = [],
  ) => {
    if (
      item?.isAvailable ===
        false ||
      item?.isActive ===
        false
    ) {
      return;
    }

    const itemKey =
      createCartKey(
        item,
        selectedAddOns,
      );

    setCart(
      (previous) => {
        const existingIndex =
          previous.findIndex(
            (entry) =>
              entry.key ===
              itemKey,
          );

        if (
          existingIndex >=
          0
        ) {
          return previous.map(
            (
              entry,
              index,
            ) =>
              index ===
              existingIndex
                ? {
                    ...entry,
                    quantity:
                      entry.quantity +
                      1,
                  }
                : entry,
          );
        }

        return [
          ...previous,
          {
            key: itemKey,
            item,
            quantity: 1,
            selectedAddOns,
          },
        ];
      },
    );

    setSelectedItem(null);
  };

  /* ==========================================================
     UPDATE CART
  ========================================================== */

  const updateCartQuantity = (
    cartKey,
    quantity,
  ) => {
    if (
      quantity <=
      0
    ) {
      setCart(
        (previous) =>
          previous.filter(
            (entry) =>
              entry.key !==
              cartKey,
          ),
      );

      return;
    }

    setCart(
      (previous) =>
        previous.map(
          (entry) =>
            entry.key ===
            cartKey
              ? {
                  ...entry,
                  quantity,
                }
              : entry,
        ),
    );
  };

  /* ==========================================================
     REMOVE
  ========================================================== */

  const removeFromCart = (
    cartKey,
  ) => {
    setCart(
      (previous) =>
        previous.filter(
          (entry) =>
            entry.key !==
            cartKey,
        ),
    );
  };

  /* ==========================================================
     CART COUNT
  ========================================================== */

  const cartCount =
    useMemo(
      () =>
        cart.reduce(
          (
            total,
            entry,
          ) =>
            total +
            entry.quantity,
          0,
        ),
      [cart],
    );

  /* ==========================================================
     CART TOTAL
  ========================================================== */

  const cartTotal =
    useMemo(
      () =>
        cart.reduce(
          (
            total,
            entry,
          ) => {
            const itemPrice =
              toNumber(
                entry.item
                  .price,
              );

            const addOnPrice =
              entry.selectedAddOns.reduce(
                (
                  addOnTotal,
                  addOn,
                ) =>
                  addOnTotal +
                  toNumber(
                    addOn?.price,
                  ),
                0,
              );

            return (
              total +
              (
                itemPrice +
                addOnPrice
              ) *
                entry.quantity
            );
          },
          0,
        ),
      [cart],
    );

  /* ==========================================================
     CSS VARIABLES
  ========================================================== */

  const themeStyle =
    {
      "--menu-bg":
        palette.background,
      "--menu-surface":
        palette.surface,
      "--menu-primary":
        palette.primary,
      "--menu-secondary":
        palette.secondary,
      "--menu-text":
        palette.text,
      "--menu-muted":
        palette.muted,
      "--menu-border":
        palette.border,
      "--menu-dark":
        palette.dark,
    };

  /* ==========================================================
     EMPTY PREVIEW
  ========================================================== */

  if (
    normalizedCategories.length ===
    0
  ) {
    return (
      <div
        className="w-full min-w-0"
        style={
          themeStyle
        }
      >
        <PreviewFrame>
          <EmptyMenuPreview
            variant={
              variant
            }
            theme={
              theme
            }
            classes={
              classes
            }
            palette={
              palette
            }
            businessName={
              businessName
            }
            logoUrl={
              logoUrl
            }
          />
        </PreviewFrame>
      </div>
    );
  }

  /* ==========================================================
     MAIN
  ========================================================== */

  return (
    <div
      className="w-full min-w-0"
      style={
        themeStyle
      }
    >
      <PreviewFrame>
        <ThemeMenuPage
          variant={
            variant
          }
          theme={
            theme
          }
          classes={
            classes
          }
          palette={
            palette
          }
          businessName={
            businessName
          }
          logoUrl={
            logoUrl
          }
          categories={
            normalizedCategories
          }
          onSelectItem={
            setSelectedItem
          }
        />
      </PreviewFrame>

      {/* CART BUTTON */}
      {cartCount >
        0 && (
        <FloatingCartButton
          classes={
            classes
          }
          palette={
            palette
          }
          cartCount={
            cartCount
          }
          cartTotal={
            cartTotal
          }
          onClick={() =>
            setCartOpen(
              true,
            )
          }
        />
      )}

      {/* ITEM MODAL */}
      {selectedItem && (
        <ItemDetailModal
          item={
            selectedItem
          }
          classes={
            classes
          }
          palette={
            palette
          }
          onClose={() =>
            setSelectedItem(
              null,
            )
          }
          onAddToCart={
            addToCart
          }
        />
      )}

      {/* CART MODAL */}
      {cartOpen && (
        <CartModal
          cart={
            cart
          }
          total={
            cartTotal
          }
          classes={
            classes
          }
          palette={
            palette
          }
          onClose={() =>
            setCartOpen(
              false,
            )
          }
          onUpdateQuantity={
            updateCartQuantity
          }
          onRemove={
            removeFromCart
          }
        />
      )}
    </div>
  );
}

/* ============================================================
   PREVIEW FRAME
============================================================ */

function PreviewFrame({
  children,
}) {
  return (
    <div className="w-full min-w-0">
      <div className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-100 p-1.5 shadow-sm sm:rounded-2xl sm:p-3">
        <div className="w-full min-w-0 overflow-visible rounded-lg bg-white shadow-sm sm:rounded-xl">
          {children}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   THEME MENU PAGE
============================================================ */

function ThemeMenuPage({
  variant,
  theme,
  classes,
  palette,
  businessName,
  logoUrl,
  categories,
  onSelectItem,
}) {
  const darkTheme =
    variant ===
      "obsidian-gold" ||
    variant ===
      "neon-food";

  return (
    <div
      className={`
        relative
        w-full
        min-w-0
        overflow-hidden
        ${classes.page}
      `}
      style={{
        backgroundColor:
          darkTheme
            ? palette.background
            : undefined,
        color:
          darkTheme
            ? palette.text
            : undefined,
      }}
    >
      {/* THEME DECORATION */}
      <ThemeTopArtwork
        variant={
          variant
        }
        palette={
          palette
        }
      />

      {/* HEADER */}
      <ThemeHeader
        variant={
          variant
        }
        classes={
          classes
        }
        palette={
          palette
        }
        businessName={
          businessName
        }
        logoUrl={
          logoUrl
        }
      />

      {/* MENU CONTENT */}
      <main
        className="
          w-full
          min-w-0
          px-3
          py-6
          sm:px-6
          sm:py-8
          lg:px-8
          lg:py-9
        "
      >
        {categories.map(
          (
            category,
            index,
          ) => (
            <ThemeCategory
              key={
                category?.menuId ??
                index
              }
              variant={
                variant
              }
              classes={
                classes
              }
              palette={
                palette
              }
              category={
                category
              }
              categoryIndex={
                index
              }
              onSelectItem={
                onSelectItem
              }
            />
          ),
        )}
      </main>

      {/* FOOTER */}
      <ThemeFooter
        classes={
          classes
        }
        palette={
          palette
        }
        businessName={
          businessName
        }
      />
    </div>
  );
}

/* ============================================================
   TOP ARTWORK
============================================================ */

function ThemeTopArtwork({
  variant,
  palette,
}) {
  if (
    variant ===
    "lookies-pop"
  ) {
    return (
      <div
        className="flex h-6 items-center justify-center overflow-hidden sm:h-8"
        style={{
          backgroundImage:
            `linear-gradient(45deg, ${palette.secondary} 25%, transparent 25%), linear-gradient(-45deg, ${palette.secondary} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${palette.secondary} 75%), linear-gradient(-45deg, transparent 75%, ${palette.secondary} 75%)`,
          backgroundSize:
            "18px 18px",
          backgroundPosition:
            "0 0, 0 9px, 9px -9px, -9px 0",
          backgroundColor:
            "#FFFFFF",
        }}
      >
        <span className="text-[7px] font-black uppercase tracking-[0.24em] text-slate-800 sm:text-[8px]">
          fresh · baked · happy
        </span>
      </div>
    );
  }

  if (
    variant ===
    "horangi-doodle"
  ) {
    return (
      <div className="flex h-7 items-center justify-between px-4 text-[7px] font-black sm:h-9 sm:px-6 sm:text-[8px]">
        <span
          style={{
            color:
              palette.primary,
          }}
        >
          ✦ ─── ✦
        </span>

        <span
          style={{
            color:
              palette.primary,
          }}
        >
          DAILY BAKED
        </span>

        <span
          style={{
            color:
              palette.primary,
          }}
        >
          ✦ ─── ✦
        </span>
      </div>
    );
  }

  if (
    variant ===
    "brewhaus-cobalt"
  ) {
    return (
      <div
        className="h-2.5"
        style={{
          background:
            palette.secondary,
        }}
      />
    );
  }

  if (
    variant ===
    "calmo-bistro"
  ) {
    return (
      <div className="flex h-3">
        <div
          className="w-1/2"
          style={{
            background:
              palette.primary,
          }}
        />

        <div
          className="w-1/2"
          style={{
            background:
              palette.secondary,
          }}
        />
      </div>
    );
  }

  if (
    variant ===
    "modern-gradient"
  ) {
    return (
      <div
        className="h-1.5"
        style={{
          background:
            `linear-gradient(90deg, ${palette.primary}, ${palette.secondary})`,
        }}
      />
    );
  }

  if (
    variant ===
    "neon-food"
  ) {
    return (
      <div
        className="h-1.5"
        style={{
          background:
            `linear-gradient(90deg, ${palette.primary}, ${palette.secondary}, ${palette.primary})`,
          boxShadow:
            `0 0 14px ${palette.primary}`,
        }}
      />
    );
  }

  return null;
}

/* ============================================================
   HEADER
============================================================ */

function ThemeHeader({
  variant,
  classes,
  palette,
  businessName,
  logoUrl,
}) {
  const displayName =
    businessName ||
    "Your Business";

  const dark =
    variant ===
      "brewhaus-cobalt" ||
    variant ===
      "obsidian-gold" ||
    variant ===
      "neon-food";

  const headerClass =
    dark
      ? classes.headerDark
      : classes.header;

  return (
    <header
      className={`
        relative
        overflow-hidden
        ${headerClass}
      `}
    >
      <div
        className="
          mx-auto
          flex
          w-full
          max-w-5xl
          flex-col
          items-center
          px-4
          py-7
          text-center
          sm:px-6
          sm:py-9
        "
      >
        {/* SPECIAL DECORATION */}
        {variant ===
          "lookies-pop" && (
          <>
            <span className="absolute left-4 top-3 rotate-[-10deg] text-lg opacity-50">
              ★
            </span>

            <span className="absolute right-6 top-4 rotate-[12deg] text-sm opacity-50">
              ✦
            </span>
          </>
        )}

        {variant ===
          "obsidian-gold" && (
          <>
            <Crown
              size={20}
              className="absolute left-4 top-4 sm:left-7 sm:top-6"
              style={{
                color:
                  palette.primary,
              }}
            />

            <Crown
              size={20}
              className="absolute right-4 top-4 sm:right-7 sm:top-6"
              style={{
                color:
                  palette.primary,
              }}
            />
          </>
        )}

        {variant ===
          "neon-food" && (
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                `radial-gradient(circle at 20% 20%, ${palette.secondary} 0, transparent 25%), radial-gradient(circle at 80% 20%, ${palette.primary} 0, transparent 25%)`,
            }}
          />
        )}

        {/* LOGO */}
        <LogoBubble
          logoUrl={
            logoUrl
          }
          businessName={
            displayName
          }
          palette={
            palette
          }
          darkMode={
            dark
          }
          variant={
            variant
          }
        />

        {/* LABEL */}
        <p
          className="
            relative
            mt-3
            text-[7px]
            font-black
            uppercase
            tracking-[0.28em]
            sm:text-[8px]
          "
          style={{
            color:
              dark
                ? palette.primary
                : palette.primary,
          }}
        >
          {getHeaderLabel(
            variant,
          )}
        </p>

        {/* BUSINESS NAME */}
        <h1
          className={`
            relative
            mt-1.5
            max-w-full
            break-words
            px-2
            font-black
            leading-tight
            tracking-tight
            ${
              variant ===
              "editorial"
                ? "text-2xl sm:text-4xl"
                : "text-2xl sm:text-3xl"
            }
          `}
          style={{
            color:
              dark
                ? palette.text
                : palette.text,
            fontFamily:
              variant ===
              "editorial"
                ? "Georgia, serif"
                : undefined,
          }}
        >
          {displayName}
        </h1>

        {/* SUBTEXT */}
        <p
          className="relative mt-2 max-w-md text-[8px] leading-relaxed sm:text-[9px]"
          style={{
            color:
              dark
                ? palette.muted
                : palette.muted,
          }}
        >
          {getHeaderSubtitle(
            variant,
          )}
        </p>

        {/* ACCENT PILL */}
        {variant ===
          "lookies-pop" && (
          <div
            className="relative mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[7px] font-black uppercase tracking-[0.16em]"
            style={{
              background:
                palette.secondary,
              color:
                palette.text,
            }}
          >
            <Coffee
              size={9}
            />
            Our Menu
          </div>
        )}

        {variant ===
          "modern-gradient" && (
          <div className="relative mt-4 h-0.5 w-12 rounded-full bg-white/80" />
        )}

        {variant ===
          "neon-food" && (
          <div className="relative mt-4 flex items-center gap-1.5 text-[7px] font-black uppercase tracking-[0.22em]">
            <span
              style={{
                color:
                  palette.secondary,
              }}
            >
              EAT
            </span>

            <span className="text-white/40">
              ·
            </span>

            <span
              style={{
                color:
                  palette.primary,
              }}
            >
              DRINK
            </span>

            <span className="text-white/40">
              ·
            </span>

            <span
              style={{
                color:
                  palette.secondary,
              }}
            >
              REPEAT
            </span>
          </div>
        )}
      </div>
    </header>
  );
}

/* ============================================================
   HEADER LABEL
============================================================ */

function getHeaderLabel(
  variant,
) {
  switch (
    variant
  ) {
    case "lookies-pop":
      return "COFFEE · BAKERY";

    case "horangi-doodle":
      return "CAFETERÍA";

    case "brewhaus-cobalt":
      return "COFFEE · BAKERY · GOOD TIMES";

    case "little-joy-artisan":
      return "LITTLE JOY";

    case "calmo-bistro":
      return "BISTRO · CAFÉ";

    case "glass-studio":
      return "MODERN FOOD STUDIO";

    case "editorial":
      return "MENU";

    case "obsidian-gold":
      return "SIGNATURE DINING";

    case "nordic-minimal":
      return "MENU";

    case "modern-gradient":
      return "SMART MENU";

    case "neon-food":
      return "DIGITAL MENU";

    default:
      return "DIGITAL MENU";
  }
}

/* ============================================================
   HEADER SUBTITLE
============================================================ */

function getHeaderSubtitle(
  variant,
) {
  switch (
    variant
  ) {
    case "lookies-pop":
      return "Made fresh with a little joy.";

    case "horangi-doodle":
      return "Fresh food, warm moments.";

    case "brewhaus-cobalt":
      return "Coffee · Bakery · Good Times";

    case "little-joy-artisan":
      return "Simple food, sunny moods, small moments.";

    case "calmo-bistro":
      return "Thoughtfully prepared, simply served.";

    case "glass-studio":
      return "Beautiful food for modern dining.";

    case "editorial":
      return "A considered selection of our kitchen favourites.";

    case "obsidian-gold":
      return "An elevated selection from our kitchen.";

    case "nordic-minimal":
      return "Simple choices. Carefully prepared.";

    case "modern-gradient":
      return "Delicious choices, beautifully presented.";

    case "neon-food":
      return "Fresh flavours. Bold experiences.";

    default:
      return "Explore our menu and order your favourites.";
  }
}

/* ============================================================
   LOGO
============================================================ */

/* ============================================================
   LOGO
   SOURCE: businesses.logoUrl
============================================================ */

function LogoBubble({
  logoUrl,
  businessName,
  palette,
  rounded = "rounded-2xl",
  darkMode = false,
  glass = false,
}) {
  const [imageError, setImageError] =
    React.useState(false);

  const cleanLogoUrl =
    typeof logoUrl === "string"
      ? logoUrl.trim()
      : "";

  const displayName =
    businessName ||
    "Business";

  const backgroundColor =
    glass
      ? "rgba(255,255,255,0.72)"
      : palette?.surface ||
        "#FFFFFF";

  const borderColor =
    palette?.border ||
    "#E2E8F0";

  /* ----------------------------------------------------------
     REAL BUSINESS LOGO
  ---------------------------------------------------------- */

  if (
    cleanLogoUrl &&
    !imageError
  ) {
    return (
      <div
        className={`
          relative
          flex
          h-16
          w-16
          shrink-0
          items-center
          justify-center
          overflow-hidden
          sm:h-[76px]
          sm:w-[76px]
          ${rounded}
        `}
        style={{
          background:
            backgroundColor,
        
          ...(glass
            ? {
                backdropFilter:
                  "blur(12px)",
                WebkitBackdropFilter:
                  "blur(12px)",
              }
            : {}),
        }}
      >
        <img
          src={cleanLogoUrl}
          alt={`${displayName} logo`}
          className="
            block
            h-full
            w-full
            object-contain
            p-1.5
            sm:p-2
          "
          loading="eager"
          decoding="async"
          onError={() => {
            console.error(
              "MENU LOGO FAILED TO LOAD:",
              cleanLogoUrl,
            );

            setImageError(
              true,
            );
          }}
        />
      </div>
    );
  }

  /* ----------------------------------------------------------
     FALLBACK
  ---------------------------------------------------------- */

  return (
    <div
      className={`
        flex
        h-16
        w-16
        shrink-0
        items-center
        justify-center
        sm:h-[76px]
        sm:w-[76px]
        ${rounded}
      `}
      style={{
        background:
          darkMode
            ? "rgba(255,255,255,0.08)"
            : backgroundColor,

        borderColor:
          darkMode
            ? "rgba(255,255,255,0.14)"
            : borderColor,
      }}
      aria-label={`${displayName} logo`}
    >
      <Utensils
        size={24}
        style={{
          color:
            darkMode
              ? palette?.primary ||
                "#FFFFFF"
              : palette?.muted ||
                "#94A3B8",
        }}
      />
    </div>
  );
}

/* ============================================================
   CATEGORY
============================================================ */

function ThemeCategory({
  variant,
  classes,
  palette,
  category,
  categoryIndex,
  onSelectItem,
}) {
  const availableItems =
    Array.isArray(
      category?.items,
    )
      ? category.items.filter(
          (item) =>
            item?.isActive !==
            false,
        )
      : [];

  return (
    <section
      className={
        categoryIndex > 0
          ? "mt-9 sm:mt-12"
          : ""
      }
    >
      {/* CATEGORY HEADER */}
      <ThemeCategoryHeader
        variant={
          variant
        }
        classes={
          classes
        }
        palette={
          palette
        }
        title={
          category?.menuName ||
          "Menu"
        }
        categoryIndex={
          categoryIndex
        }
      />

      {/* EMPTY */}
      {availableItems.length ===
      0 ? (
        <div
          className={`
            mt-4
            rounded-xl
            border
            border-dashed
            px-4
            py-8
            text-center
            ${classes.surface}
          `}
        >
          <p
            className={`text-xs font-semibold ${classes.muted}`}
          >
            No items available in this category.
          </p>
        </div>
      ) : (
        /* ==================================================
           IMPORTANT ALIGNMENT:
           ONE COLUMN ONLY
        ================================================== */

        <div className="grid w-full min-w-0 grid-cols-1 gap-2.5 sm:gap-3">
          {availableItems.map(
            (
              menuItem,
              itemIndex,
            ) => (
              <ThemeItemCard
                key={`${menuItem?.menuId ?? category?.menuId ?? categoryIndex}-${menuItem?.submenuId ?? itemIndex}`}
                item={
                  menuItem
                }
                variant={
                  variant
                }
                classes={
                  classes
                }
                palette={
                  palette
                }
                onClick={() =>
                  onSelectItem(
                    menuItem,
                  )
                }
              />
            ),
          )}
        </div>
      )}
    </section>
  );
}

/* ============================================================
   CATEGORY HEADER
============================================================ */

function ThemeCategoryHeader({
  variant,
  classes,
  palette,
  title,
  categoryIndex,
}) {
  if (
    variant ===
    "lookies-pop"
  ) {
    return (
      <div className="mb-4 text-center sm:mb-5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2.5 sm:gap-4">
          <div
            className="h-px min-w-0"
            style={{
              background:
                palette.secondary,
            }}
          />

          <h2
            className="truncate px-1 text-base font-black sm:text-xl"
            style={{
              color:
                palette.text,
            }}
          >
            {title}
          </h2>

          <div
            className="h-px min-w-0"
            style={{
              background:
                palette.secondary,
            }}
          />
        </div>

        <span
          className="mt-1.5 inline-flex rounded-full px-2.5 py-1 text-[6px] font-black uppercase tracking-[0.2em]"
          style={{
            background:
              palette.secondary,
            color:
              palette.text,
          }}
        >
          fresh picks
        </span>
      </div>
    );
  }

  if (
    variant ===
    "horangi-doodle"
  ) {
    return (
      <div className="mb-5 flex min-w-0 items-center justify-center gap-2.5 sm:mb-6 sm:gap-4">
        <span
          className="shrink-0 text-sm"
          style={{
            color:
              palette.primary,
          }}
        >
          ✦
        </span>

        <div className="min-w-0 text-center">
          <p
            className="text-[6px] font-black uppercase tracking-[0.28em]"
            style={{
              color:
                palette.primary,
            }}
          >
            CATEGORY{" "}
            {categoryIndex +
              1}
          </p>

          <h2
            className="mt-1 truncate text-lg font-black sm:text-xl"
            style={{
              color:
                palette.text,
            }}
          >
            {title}
          </h2>
        </div>

        <span
          className="shrink-0 text-sm"
          style={{
            color:
              palette.primary,
          }}
        >
          ✦
        </span>
      </div>
    );
  }

  if (
    variant ===
    "brewhaus-cobalt"
  ) {
    return (
      <div className="mb-5 sm:mb-6">
        <div className="flex min-w-0 items-end justify-between gap-4">
          <div className="min-w-0">
            <p
              className="text-[6px] font-black uppercase tracking-[0.28em]"
              style={{
                color:
                  palette.secondary,
              }}
            >
              SELECTION
            </p>

            <h2
              className="mt-1 truncate text-xl font-black uppercase sm:text-2xl"
              style={{
                color:
                  palette.text,
              }}
            >
              {title}
            </h2>
          </div>

          <Coffee
            size={20}
            className="shrink-0"
            style={{
              color:
                palette.secondary,
            }}
          />
        </div>

        <div
          className="mt-2 h-0.5 w-full"
          style={{
            background:
              palette.secondary,
          }}
        />
      </div>
    );
  }

  if (
    variant ===
    "little-joy-artisan"
  ) {
    return (
      <div className="mb-5">
        <div
          className="inline-flex max-w-full items-center gap-2 rounded-full border px-3 py-1.5"
          style={{
            background:
              palette.surface,
            borderColor:
              palette.border,
          }}
        >
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{
              background:
                palette.secondary,
            }}
          />

          <h2
            className="truncate text-base font-black sm:text-lg"
            style={{
              color:
                palette.primary,
            }}
          >
            {title}
          </h2>

          <span
            className="text-[8px]"
            style={{
              color:
                palette.primary,
            }}
          >
            ✦
          </span>
        </div>
      </div>
    );
  }

  if (
    variant ===
    "calmo-bistro"
  ) {
    return (
      <div className="mb-5 flex min-w-0 items-end justify-between gap-3">
        <div className="min-w-0">
          <p
            className="text-[6px] font-black uppercase tracking-[0.25em]"
            style={{
              color:
                palette.muted,
            }}
          >
            HOUSE FAVOURITES
          </p>

          <h2
            className="mt-1 truncate text-xl font-black sm:text-2xl"
            style={{
              color:
                palette.text,
            }}
          >
            {title}
          </h2>
        </div>

        <div
          className="hidden h-7 w-7 shrink-0 rounded-lg border sm:block"
          style={{
            borderColor:
              palette.border,
            background:
              palette.secondary +
              "22",
          }}
        />
      </div>
    );
  }

  if (
    variant ===
    "glass-studio"
  ) {
    return (
      <div className="mb-5 flex min-w-0 items-center gap-2.5">
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
          style={{
            background:
              palette.primary +
              "14",
            color:
              palette.primary,
          }}
        >
          <Sparkles
            size={13}
          />
        </div>

        <div className="min-w-0">
          <p
            className="text-[6px] font-black uppercase tracking-[0.25em]"
            style={{
              color:
                palette.muted,
            }}
          >
            COLLECTION
          </p>

          <h2
            className="mt-0.5 truncate text-lg font-black sm:text-xl"
            style={{
              color:
                palette.text,
            }}
          >
            {title}
          </h2>
        </div>
      </div>
    );
  }

  if (
    variant ===
    "editorial"
  ) {
    return (
      <div className="mb-5 grid grid-cols-[auto_minmax(0,1fr)_auto] items-end gap-2.5 sm:mb-6 sm:gap-4">
        <span
          className="text-2xl font-black sm:text-3xl"
          style={{
            color:
              palette.border,
          }}
        >
          {String(
            categoryIndex +
              1,
          ).padStart(
            2,
            "0",
          )}
        </span>

        <div className="min-w-0">
          <p
            className="text-[6px] font-bold uppercase tracking-[0.22em]"
            style={{
              color:
                palette.muted,
            }}
          >
            CATEGORY
          </p>

          <h2
            className="mt-0.5 truncate text-xl font-black sm:text-2xl"
            style={{
              color:
                palette.text,
              fontFamily:
                "Georgia, serif",
            }}
          >
            {title}
          </h2>
        </div>

        <div
          className="w-10 shrink-0 sm:w-16"
          style={{
            height:
              "1px",
            background:
              palette.border,
          }}
        />
      </div>
    );
  }

  if (
    variant ===
    "obsidian-gold"
  ) {
    return (
      <div className="mb-5 text-center">
        <div className="flex items-center justify-center gap-2">
          <span
            className="text-sm"
            style={{
              color:
                palette.primary,
            }}
          >
            ✦
          </span>

          <h2
            className="truncate text-base font-black uppercase tracking-[0.08em] sm:text-xl"
            style={{
              color:
                palette.primary,
            }}
          >
            {title}
          </h2>

          <span
            className="text-sm"
            style={{
              color:
                palette.primary,
            }}
          >
            ✦
          </span>
        </div>

        <div
          className="mx-auto mt-2 h-px w-10"
          style={{
            background:
              palette.primary,
          }}
        />
      </div>
    );
  }

  if (
    variant ===
    "nordic-minimal"
  ) {
    return (
      <div className="mb-5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2.5">
          <div
            className="h-px"
            style={{
              background:
                palette.border,
            }}
          />

          <div className="min-w-0 text-center">
            <p
              className="text-[6px] font-black uppercase tracking-[0.28em]"
              style={{
                color:
                  palette.muted,
              }}
            >
              MENU
            </p>

            <h2
              className="mt-0.5 truncate text-lg font-extrabold sm:text-xl"
              style={{
                color:
                  palette.text,
              }}
            >
              {title}
            </h2>
          </div>

          <div
            className="h-px"
            style={{
              background:
                palette.border,
            }}
          />
        </div>
      </div>
    );
  }

  if (
    variant ===
    "modern-gradient"
  ) {
    return (
      <div className="mb-5">
        <div
          className="rounded-xl px-3 py-2.5"
          style={{
            background:
              `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
            color:
              "#FFFFFF",
          }}
        >
          <p className="text-[6px] font-black uppercase tracking-[0.25em] text-white/70">
            CATEGORY{" "}
            {categoryIndex +
              1}
          </p>

          <h2 className="mt-0.5 truncate text-lg font-black sm:text-xl">
            {title}
          </h2>
        </div>
      </div>
    );
  }

  if (
    variant ===
    "neon-food"
  ) {
    return (
      <div className="mb-5">
        <div className="flex items-center gap-2">
          <Zap
            size={15}
            style={{
              color:
                palette.primary,
            }}
          />

          <h2
            className="truncate text-lg font-black uppercase tracking-wide sm:text-xl"
            style={{
              color:
                palette.primary,
              textShadow:
                `0 0 10px ${palette.primary}55`,
            }}
          >
            {title}
          </h2>
        </div>

        <div
          className="mt-2 h-px"
          style={{
            background:
              palette.border,
          }}
        />
      </div>
    );
  }

  return (
    <div className="mb-5">
      <h2
        className={`truncate text-xl font-extrabold ${classes.category}`}
      >
        {title}
      </h2>

      <div
        className={`mt-1.5 h-1 w-8 rounded-full ${classes.accentBg}`}
      />
    </div>
  );
}

/* ============================================================
   ITEM CARD
============================================================ */

function ThemeItemCard({
  item,
  variant,
  classes,
  palette,
  onClick,
}) {
  const dark =
    variant ===
      "obsidian-gold" ||
    variant ===
      "neon-food";

  const hasBadges =
    Boolean(
      item?.isBestSeller ||
        item?.isFeatured ||
        item?.isRecommended,
    );

  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        group
        grid
        w-full
        min-w-0
        grid-cols-[56px_minmax(0,1fr)_auto]
        items-start
        gap-2.5
        rounded-xl
        border
        p-2
        text-left
        transition-all
        duration-200
        sm:grid-cols-[72px_minmax(0,1fr)_auto]
        sm:gap-3
        sm:p-2.5

        ${
          dark
            ? "border-white/10 bg-white/[0.035] hover:bg-white/[0.06]"
            : `${classes.surface} ${classes.border} hover:shadow-md`
        }
      `}
      style={
        dark
          ? {
              borderColor:
                palette.border,
            }
          : undefined
      }
    >
      {/* ==================================================
          IMAGE
      ================================================== */}

      <div
        className="
          relative
          aspect-square
          w-14
          shrink-0
          overflow-hidden
          rounded-lg
          bg-slate-100
          sm:w-[72px]
        "
        style={{
          background:
            dark
              ? palette.surface
              : "#F1F5F9",
        }}
      >
        {item?.imageUrl ? (
          <img
            src={
              item.imageUrl
            }
            alt={
              item.submenuName ||
              "Menu item"
            }
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-300
              group-hover:scale-105
            "
            crossOrigin="anonymous"
            onError={(
              event,
            ) => {
              event.currentTarget.style.display =
                "none";
            }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Utensils
              size={18}
              className={
                dark
                  ? "text-white/20"
                  : "text-slate-300"
              }
            />
          </div>
        )}
      </div>

      {/* ==================================================
          CONTENT
      ================================================== */}

      <div className="min-w-0">
        {/* TITLE */}
        <div className="flex min-w-0 items-start gap-1.5">
          <h3
            className="
              min-w-0
              flex-1
              break-words
              text-[11px]
              font-extrabold
              leading-snug
              sm:text-xs
            "
            style={{
              color:
                dark
                  ? palette.text
                  : undefined,
            }}
          >
            {item?.submenuName ||
              "Menu Item"}
          </h3>

          {item?.isVeg ===
            true && (
            <VegMark
              type="veg"
            />
          )}

          {item?.isVeg ===
            false && (
            <VegMark
              type="nonveg"
            />
          )}
        </div>

        {/* BADGES */}
        {hasBadges && (
          <div className="mt-1.5 flex flex-wrap gap-1">
            {item?.isBestSeller && (
              <SmallBadge
                icon={
                  <Flame
                    size={7}
                  />
                }
                text="Best"
                className={
                  dark
                    ? "bg-amber-400/10 text-amber-300"
                    : "bg-amber-50 text-amber-700"
                }
              />
            )}

            {item?.isFeatured && (
              <SmallBadge
                icon={
                  <Star
                    size={7}
                  />
                }
                text="Featured"
                className={
                  dark
                    ? "bg-blue-400/10 text-blue-300"
                    : "bg-blue-50 text-blue-700"
                }
              />
            )}

            {item?.isRecommended && (
              <SmallBadge
                icon={
                  <BadgeCheck
                    size={7}
                  />
                }
                text="Recommended"
                className={
                  dark
                    ? "bg-violet-400/10 text-violet-300"
                    : "bg-violet-50 text-violet-700"
                }
              />
            )}
          </div>
        )}

        {/* DESCRIPTION */}
        {item?.description && (
          <p
            className="
              mt-1.5
              line-clamp-2
              text-[8px]
              leading-relaxed
              sm:text-[9px]
            "
            style={{
              color:
                dark
                  ? palette.muted
                  : undefined,
            }}
          >
            {item.description}
          </p>
        )}

        {/* ADDONS */}
        {Array.isArray(
          item?.addOns,
        ) &&
          item.addOns.length >
            0 && (
            <p
              className={`
                mt-1.5
                text-[7px]
                font-bold
                sm:text-[8px]
                ${
                  dark
                    ? ""
                    : classes.accent
                }
              `}
              style={{
                color:
                  dark
                    ? palette.primary
                    : undefined,
              }}
            >
              +{" "}
              {
                item.addOns
                  .length
              }{" "}
              {item.addOns
                .length ===
              1
                ? "add-on"
                : "add-ons"}{" "}
              available
            </p>
          )}
      </div>

      {/* ==================================================
          PRICE
          FIXED THIRD COLUMN
      ================================================== */}

      <div className="shrink-0 pt-0.5 text-right">
        <span
          className={`
            block
            whitespace-nowrap
            text-[10px]
            font-extrabold
            sm:text-xs
            ${
              dark
                ? ""
                : classes.price
            }
          `}
          style={{
            color:
              dark
                ? palette.primary
                : undefined,
          }}
        >
          ₹
          {formatPrice(
            item?.price,
          )}
        </span>
      </div>
    </button>
  );
}

/* ============================================================
   VEG MARK
============================================================ */

function VegMark({
  type,
}) {
  const veg =
    type ===
    "veg";

  return (
    <span
      className={`
        mt-0.5
        flex
        h-3
        w-3
        shrink-0
        items-center
        justify-center
        rounded-sm
        border
        ${
          veg
            ? "border-emerald-500"
            : "border-red-500"
        }
      `}
    >
      <span
        className={`
          h-1.5
          w-1.5
          rounded-full
          ${
            veg
              ? "bg-emerald-500"
              : "bg-red-500"
          }
        `}
      />
    </span>
  );
}

/* ============================================================
   SMALL BADGE
============================================================ */

function SmallBadge({
  icon,
  text,
  className = "",
}) {
  return (
    <span
      className={`
        inline-flex
        items-center
        gap-0.5
        rounded-full
        px-1.5
        py-0.5
        text-[6px]
        font-bold
        ${className}
      `}
    >
      {icon}
      {text}
    </span>
  );
}

/* ============================================================
   FOOTER
============================================================ */

function ThemeFooter({
  classes,
  palette,
  businessName,
}) {
  return (
    <footer className="px-4 pb-4 sm:px-6 sm:pb-5">
      <div
        className={`flex items-center justify-between gap-2 border-t pt-2.5 ${classes.divider}`}
      >
        <p
          className={`text-[7px] sm:text-[8px] ${classes.muted}`}
        >
          Digital Menu
        </p>

        <p
          className={`max-w-[50%] truncate text-right text-[7px] font-bold sm:text-[8px] ${classes.accent}`}
        >
          {businessName ||
            "Your Business"}
        </p>
      </div>
    </footer>
  );
}

/* ============================================================
   FLOATING CART
============================================================ */

function FloatingCartButton({
  classes,
  palette,
  cartCount,
  cartTotal,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        no-print
        fixed
        bottom-4
        right-4
        z-40
        flex
        items-center
        gap-2
        rounded-full
        px-3.5
        py-2.5
        text-white
        shadow-2xl
        sm:bottom-6
        sm:right-6
        sm:px-4
      `}
      style={{
        background:
          palette.primary,
      }}
    >
      <ShoppingBag
        size={15}
      />

      <span className="text-[10px] font-extrabold sm:text-[11px]">
        {cartCount}
      </span>

      <span className="h-3.5 w-px bg-white/30" />

      <span className="text-[10px] font-extrabold sm:text-[11px]">
        ₹
        {Math.round(
          cartTotal,
        ).toLocaleString(
          "en-IN",
        )}
      </span>
    </button>
  );
}

/* ============================================================
   ITEM MODAL
============================================================ */

function ItemDetailModal({
  item,
  classes,
  palette,
  onClose,
  onAddToCart,
}) {
  const availableAddOns =
    Array.isArray(
      item?.addOns,
    )
      ? item.addOns.filter(
          (addOn) =>
            addOn?.isAvailable !==
            false,
        )
      : [];

  const [
    selectedAddOns,
    setSelectedAddOns,
  ] = useState([]);

  const [
    quantity,
    setQuantity,
  ] = useState(1);

  const itemPrice =
    toNumber(
      item?.price,
    );

  const addOnTotal =
    selectedAddOns.reduce(
      (
        total,
        addOn,
      ) =>
        total +
        toNumber(
          addOn?.price,
        ),
      0,
    );

  const total =
    (
      itemPrice +
      addOnTotal
    ) *
    quantity;

  const toggleAddOn = (
    addOn,
  ) => {
    setSelectedAddOns(
      (previous) => {
        const exists =
          previous.some(
            (entry) =>
              (
                entry.id ??
                entry.name
              ) ===
              (
                addOn.id ??
                addOn.name
              ),
          );

        if (
          exists
        ) {
          return previous.filter(
            (entry) =>
              (
                entry.id ??
                entry.name
              ) !==
              (
                addOn.id ??
                addOn.name
              ),
          );
        }

        return [
          ...previous,
          addOn,
        ];
      },
    );
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4">
      <div className="max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-w-md sm:rounded-2xl">
        {/* IMAGE */}
        {item?.imageUrl ? (
          <div className="relative h-44 overflow-hidden rounded-t-3xl bg-slate-100 sm:h-52 sm:rounded-t-2xl">
            <img
              src={
                item.imageUrl
              }
              alt={
                item.submenuName ||
                "Menu item"
              }
              className="h-full w-full object-cover"
              crossOrigin="anonymous"
            />

            <button
              type="button"
              onClick={
                onClose
              }
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white"
              aria-label="Close"
            >
              <X
                size={15}
              />
            </button>
          </div>
        ) : (
          <div className="flex justify-end p-3">
            <button
              type="button"
              onClick={
                onClose
              }
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500"
              aria-label="Close"
            >
              <X
                size={15}
              />
            </button>
          </div>
        )}

        <div className="p-4 sm:p-5">
          {/* TITLE */}
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
            <div className="min-w-0">
              <div className="flex items-start gap-2">
                <h2 className="min-w-0 break-words text-lg font-extrabold text-slate-900">
                  {
                    item?.submenuName
                  }
                </h2>

                {item?.isVeg ===
                  true && (
                  <VegMark
                    type="veg"
                  />
                )}

                {item?.isVeg ===
                  false && (
                  <VegMark
                    type="nonveg"
                  />
                )}
              </div>

              {item?.description && (
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  {
                    item.description
                  }
                </p>
              )}
            </div>

            <p
              className={`whitespace-nowrap text-lg font-extrabold ${classes.price}`}
            >
              ₹
              {formatPrice(
                item?.price,
              )}
            </p>
          </div>

          {/* BADGES */}
          {(item?.isBestSeller ||
            item?.isFeatured ||
            item?.isRecommended) && (
            <div className="mt-3 flex flex-wrap gap-1">
              {item?.isBestSeller && (
                <SmallBadge
                  icon={
                    <Flame
                      size={8}
                    />
                  }
                  text="Best Seller"
                  className="bg-amber-50 text-amber-700"
                />
              )}

              {item?.isFeatured && (
                <SmallBadge
                  icon={
                    <Star
                      size={8}
                    />
                  }
                  text="Featured"
                  className="bg-blue-50 text-blue-700"
                />
              )}

              {item?.isRecommended && (
                <SmallBadge
                  icon={
                    <BadgeCheck
                      size={8}
                    />
                  }
                  text="Recommended"
                  className="bg-violet-50 text-violet-700"
                />
              )}
            </div>
          )}

          {/* ADDONS */}
          {availableAddOns.length >
            0 && (
            <div className="mt-5">
              <h3 className="text-xs font-extrabold text-slate-900">
                Add-ons
              </h3>

              <div className="mt-2 space-y-2">
                {availableAddOns.map(
                  (
                    addOn,
                    index,
                  ) => {
                    const addOnKey =
                      addOn?.id ??
                      addOn?.name ??
                      index;

                    const selected =
                      selectedAddOns.some(
                        (
                          entry,
                        ) =>
                          (
                            entry.id ??
                            entry.name
                          ) ===
                          (
                            addOn.id ??
                            addOn.name
                          ),
                      );

                    return (
                      <button
                        key={
                          addOnKey
                        }
                        type="button"
                        onClick={() =>
                          toggleAddOn(
                            addOn,
                          )
                        }
                        className={`
                          flex
                          w-full
                          items-center
                          justify-between
                          gap-3
                          rounded-xl
                          border
                          p-3
                          text-left
                          ${
                            selected
                              ? `${classes.accentSoft} ${classes.accentBorder}`
                              : "border-slate-200 bg-white"
                          }
                        `}
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className={`
                              flex
                              h-5
                              w-5
                              shrink-0
                              items-center
                              justify-center
                              rounded-md
                              border
                              ${
                                selected
                                  ? `${classes.accentBg} border-transparent text-white`
                                  : "border-slate-300"
                              }
                            `}
                          >
                            {selected && (
                              <CircleCheck
                                size={
                                  12
                                }
                              />
                            )}
                          </span>

                          <span className="truncate text-[10px] font-bold text-slate-700">
                            {addOn?.name ||
                              "Add-on"}
                          </span>
                        </div>

                        <span className="shrink-0 text-[10px] font-bold text-slate-800">
                          +₹
                          {formatPrice(
                            addOn?.price,
                          )}
                        </span>
                      </button>
                    );
                  },
                )}
              </div>
            </div>
          )}

          {/* QUANTITY */}
          <div className="mt-5 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">
              Quantity
            </span>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setQuantity(
                    (
                      value,
                    ) =>
                      Math.max(
                        1,
                        value -
                          1,
                      ),
                  )
                }
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100"
              >
                <Minus
                  size={12}
                />
              </button>

              <span className="w-5 text-center text-xs font-extrabold text-slate-900">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() =>
                  setQuantity(
                    (
                      value,
                    ) =>
                      value +
                      1,
                  )
                }
                className={`flex h-8 w-8 items-center justify-center rounded-lg text-white ${classes.accentBg}`}
              >
                <Plus
                  size={12}
                />
              </button>
            </div>
          </div>

          {/* ADD TO CART */}
          <button
            type="button"
            onClick={() => {
              for (
                let index = 0;
                index <
                quantity;
                index +=
                  1
              ) {
                onAddToCart(
                  item,
                  selectedAddOns,
                );
              }
            }}
            className={`
              mt-5
              flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-xl
              py-3
              text-xs
              font-extrabold
              text-white
              ${classes.button}
            `}
          >
            <ShoppingBag
              size={14}
            />

            Add to Cart · ₹
            {Math.round(
              total,
            ).toLocaleString(
              "en-IN",
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   CART MODAL
============================================================ */

function CartModal({
  cart,
  total,
  classes,
  onClose,
  onUpdateQuantity,
  onRemove,
}) {
  return (
    <div className="fixed inset-0 z-[110] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4">
      <div className="max-h-[90vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-w-lg sm:rounded-2xl">
        {/* HEADER */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white p-4">
          <div>
            <h2 className="text-sm font-extrabold text-slate-900">
              Your Order
            </h2>

            <p className="mt-0.5 text-[9px] text-slate-400">
              {cart.length}{" "}
              item
              {cart.length ===
              1
                ? ""
                : "s"}
            </p>
          </div>

          <button
            type="button"
            onClick={
              onClose
            }
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500"
            aria-label="Close"
          >
            <X
              size={14}
            />
          </button>
        </div>

        {/* ITEMS */}
        <div className="space-y-2.5 p-4">
          {cart.length ===
          0 ? (
            <div className="py-10 text-center">
              <ShoppingBag
                size={24}
                className="mx-auto text-slate-300"
              />

              <p className="mt-3 text-xs text-slate-500">
                Your cart is empty.
              </p>
            </div>
          ) : (
            cart.map(
              (
                entry,
              ) => {
                const addOnTotal =
                  entry.selectedAddOns.reduce(
                    (
                      sum,
                      addOn,
                    ) =>
                      sum +
                      toNumber(
                        addOn?.price,
                      ),
                    0,
                  );

                const unitPrice =
                  toNumber(
                    entry.item
                      .price,
                  ) +
                  addOnTotal;

                return (
                  <div
                    key={
                      entry.key
                    }
                    className="rounded-xl border border-slate-200 p-3"
                  >
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                      <div className="min-w-0">
                        <p className="break-words text-[11px] font-extrabold text-slate-900">
                          {
                            entry.item
                              .submenuName
                          }
                        </p>

                        {entry.selectedAddOns.length >
                          0 && (
                          <p className="mt-1 text-[8px] leading-relaxed text-slate-400">
                            +{" "}
                            {entry.selectedAddOns
                              .map(
                                (
                                  addOn,
                                ) =>
                                  addOn?.name,
                              )
                              .join(
                                ", ",
                              )}
                          </p>
                        )}
                      </div>

                      <p className="whitespace-nowrap text-[11px] font-extrabold text-slate-900">
                        ₹
                        {Math.round(
                          unitPrice *
                            entry.quantity,
                        ).toLocaleString(
                          "en-IN",
                        )}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() =>
                          onRemove(
                            entry.key,
                          )
                        }
                        className="text-[9px] font-bold text-red-500"
                      >
                        Remove
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(
                              entry.key,
                              entry.quantity -
                                1,
                            )
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100"
                        >
                          <Minus
                            size={
                              11
                            }
                          />
                        </button>

                        <span className="w-5 text-center text-[10px] font-bold">
                          {
                            entry.quantity
                          }
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(
                              entry.key,
                              entry.quantity +
                                1,
                            )
                          }
                          className={`flex h-7 w-7 items-center justify-center rounded-lg text-white ${classes.accentBg}`}
                        >
                          <Plus
                            size={
                              11
                            }
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              },
            )
          )}
        </div>

        {/* TOTAL */}
        {cart.length >
          0 && (
          <div className="sticky bottom-0 border-t border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">
                Total
              </span>

              <span className="text-lg font-extrabold text-slate-900">
                ₹
                {Math.round(
                  total,
                ).toLocaleString(
                  "en-IN",
                )}
              </span>
            </div>

            <button
              type="button"
              className={`
                mt-3
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                py-3
                text-xs
                font-extrabold
                ${classes.button}
              `}
              onClick={() => {
                alert(
                  "Connect this button to your order API.",
                );
              }}
            >
              <ShoppingBag
                size={14}
              />
              Proceed to Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   EMPTY PREVIEW
============================================================ */

function EmptyMenuPreview({
  variant,
  palette,
  classes,
  businessName,
  logoUrl,
}) {
  const dark =
    variant ===
      "obsidian-gold" ||
    variant ===
      "neon-food";

  return (
    <div
      className={`
        relative
        min-h-[520px]
        w-full
        overflow-hidden
        ${classes.page}
      `}
      style={{
        background:
          palette.background,
        color:
          palette.text,
      }}
    >
      <ThemeHeader
        variant={
          variant
        }
        classes={
          classes
        }
        palette={
          palette
        }
        businessName={
          businessName
        }
        logoUrl={
          logoUrl
        }
      />

      <div className="flex min-h-[360px] flex-col items-center justify-center px-6 text-center">
      

        <div
          className="mt-4 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[7px] font-black uppercase tracking-[0.15em]"
          style={{
            background:
              dark
                ? palette.surface
                : palette.primary +
                  "12",
            color:
              palette.primary,
          }}
        >
          <Sparkles
            size={9}
          />
          Digital Menu
        </div>

        <h2
          className="mt-4 text-lg font-black"
          style={{
            color:
              palette.text,
          }}
        >
          Add menu items
        </h2>

        <p
          className="mt-2 max-w-xs text-[9px] leading-relaxed"
          style={{
            color:
              palette.muted,
          }}
        >
          Add categories and menu items to preview this theme.
        </p>
      </div>

      <ThemeFooter
        classes={
          classes
        }
        palette={
          palette
        }
        businessName={
          businessName
        }
      />
    </div>
  );
}