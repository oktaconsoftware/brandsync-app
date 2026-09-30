// "use client";

// import React, { useEffect, useMemo, useRef, useState } from "react";
// import {
//   AlertCircle,
//   Check,
//   CheckCircle2,
//   Download,
//   Loader2,
//   QrCode,
// } from "lucide-react";

// import MenuThemeSelector from "@/app/(dashboard)/components/digitalmenu/MenuThemeSelector";
// import MenuPreview from "@/app/(dashboard)/components/digitalmenu/MenuPreview";
// import MenuQrModal from "@/app/(dashboard)/components/digitalmenu/MenuQrModal";
// import DigitalMenuEditor from "@/app/(dashboard)/components/digitalmenu/DigitalMenuEditor";
// import { getNormalizedThemeId } from "@/app/(dashboard)/components/digitalmenu/themes/themeConfig";

// const CATEGORY_PLACEHOLDERS = [
//   "e.g. Starters & Appetizers",
//   "e.g. Main Course & Curries",
//   "e.g. Wood-Fired Pizzas",
//   "e.g. Burgers & Sandwiches",
//   "e.g. Cold Drinks & Mocktails",
//   "e.g. Specialty Coffee & Teas",
//   "e.g. Desserts & Pastries",
//   "e.g. Breakfast & Brunch",
// ];

// function toNumber(value) {
//   const number = Number.parseFloat(value);
//   return Number.isFinite(number) ? number : 0;
// }

// /**
//  * Normalize old menu records so your existing data continues working.
//  * New business/profit fields are optional until the owner fills them.
//  */
// function normalizeMenuItem(item, index = 0) {
//   return {
//     menuId: Number(item?.menuId ?? index + 1),
//     submenuId: Number(item?.submenuId ?? 1),

//     menuName: item?.menuName ?? "",
//     submenuName: item?.submenuName ?? "New Item",
//     description: item?.description ?? "",

//     price:
//       item?.price !== undefined && item?.price !== null
//         ? String(item.price)
//         : "",

//     /**
//      * Business / profitability fields
//      */
//     costPrice:
//       item?.costPrice !== undefined && item?.costPrice !== null
//         ? String(item.costPrice)
//         : "",

//     packagingCost:
//       item?.packagingCost !== undefined && item?.packagingCost !== null
//         ? String(item.packagingCost)
//         : "",

//     /**
//      * Menu selling fields
//      */
//     imageUrl: item?.imageUrl ?? "",
//     isVeg:
//       item?.isVeg === true
//         ? true
//         : item?.isVeg === false
//           ? false
//           : null,

//     isFeatured: Boolean(item?.isFeatured),
//     isBestSeller: Boolean(item?.isBestSeller),
//     isRecommended: Boolean(item?.isRecommended),

//     tags: Array.isArray(item?.tags) ? item.tags : [],

//     /**
//      * Add-ons:
//      * [
//      *   { id: 1, name: "Coke", price: 40, costPrice: 20 }
//      * ]
//      */
//     addOns: Array.isArray(item?.addOns)
//       ? item.addOns.map((addOn, addOnIndex) => ({
//           id:
//             addOn?.id ??
//             `${item?.menuId}-${item?.submenuId}-${addOnIndex}`,

//           name: addOn?.name ?? "",

//           price:
//             addOn?.price !== undefined && addOn?.price !== null
//               ? String(addOn.price)
//               : "",

//           costPrice:
//             addOn?.costPrice !== undefined &&
//             addOn?.costPrice !== null
//               ? String(addOn.costPrice)
//               : "",

//           isAvailable:
//             addOn?.isAvailable !== undefined
//               ? Boolean(addOn.isAvailable)
//               : true,
//         }))
//       : [],

//     /**
//      * Ordering / visibility
//      */
//     isAvailable:
//       item?.isAvailable !== undefined
//         ? Boolean(item.isAvailable)
//         : true,

//     isActive:
//       item?.isActive !== undefined
//         ? Boolean(item.isActive)
//         : true,

//     sortOrder:
//       item?.sortOrder !== undefined
//         ? Number(item.sortOrder)
//         : index,
//   };
// }

// function createNewCategory(menuId) {
//   return {
//     menuId,
//     submenuId: 1,
//     menuName: "",
//     submenuName: "New Item",
//     price: "",
//     description: "",
//     costPrice: "",
//     packagingCost: "",
//     imageUrl: "",
//     isVeg: null,
//     isFeatured: false,
//     isBestSeller: false,
//     isRecommended: false,
//     tags: [],
//     addOns: [],
//     isAvailable: true,
//     isActive: true,
//     sortOrder: 0,
//   };
// }

// export default function MenuBuilder() {
//   const [theme, setTheme] = useState("theme11");

//   const [businessName, setBusinessName] = useState("");
//   const [logoUrl, setLogoUrl] = useState("");
//   const [slug, setSlug] = useState("");

//   const [flatItems, setFlatItems] = useState([]);

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   const [saveStatus, setSaveStatus] = useState(null);

//   const [showQrModal, setShowQrModal] = useState(false);
//   const [deleteCategoryTarget, setDeleteCategoryTarget] = useState(null);

//   const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);

//   const [downloading, setDownloading] = useState(false);

//   const initialLoadDoneRef = useRef(false);
//   const saveTimeoutRef = useRef(null);
//   const statusTimeoutRef = useRef(null);

//   /**
//    * Convert flat DB records into:
//    *
//    * [
//    *   {
//    *     menuId,
//    *     menuName,
//    *     items: [...]
//    *   }
//    * ]
//    */
//   const categories = useMemo(() => {
//     const grouped = flatItems.reduce((acc, item) => {
//       const menuId = Number(item.menuId);

//       if (!acc[menuId]) {
//         acc[menuId] = {
//           menuId,
//           menuName: item.menuName || "",
//           items: [],
//         };
//       }

//       acc[menuId].items.push(item);

//       return acc;
//     }, {});

//     return Object.values(grouped).sort((a, b) => {
//       const aOrder = a.items?.[0]?.sortOrder ?? a.menuId;
//       const bOrder = b.items?.[0]?.sortOrder ?? b.menuId;

//       return aOrder - bOrder;
//     });
//   }, [flatItems]);

//   /**
//    * Business-level statistics.
//    * These become useful later for the dashboard/analytics engine.
//    */
//   const menuStats = useMemo(() => {
//     let totalItems = 0;
//     let availableItems = 0;
//     let featuredItems = 0;
//     let bestSellerItems = 0;

//     let totalPotentialMargin = 0;
//     let pricedItems = 0;

//     flatItems.forEach((item) => {
//       totalItems += 1;

//       if (item.isAvailable && item.isActive) {
//         availableItems += 1;
//       }

//       if (item.isFeatured) {
//         featuredItems += 1;
//       }

//       if (item.isBestSeller) {
//         bestSellerItems += 1;
//       }

//       const sellingPrice = toNumber(item.price);
//       const costPrice = toNumber(item.costPrice);
//       const packagingCost = toNumber(item.packagingCost);

//       if (sellingPrice > 0) {
//         pricedItems += 1;

//         totalPotentialMargin +=
//           sellingPrice - costPrice - packagingCost;
//       }
//     });

//     return {
//       categories: categories.length,
//       totalItems,
//       availableItems,
//       featuredItems,
//       bestSellerItems,
//       pricedItems,
//       totalPotentialMargin,
//     };
//   }, [categories.length, flatItems]);

//   /**
//    * Common save-status helper.
//    */
//   const showSaveStatus = (type, message, duration = 2500) => {
//     setSaveStatus({
//       type,
//       message,
//     });

//     if (statusTimeoutRef.current) {
//       clearTimeout(statusTimeoutRef.current);
//     }

//     statusTimeoutRef.current = setTimeout(() => {
//       setSaveStatus(null);
//     }, duration);
//   };

//   /**
//    * Initial menu load.
//    */
//   useEffect(() => {
//     let mounted = true;

//     async function loadMenu() {
//       try {
//         setLoading(true);

//         const res = await fetch("/api/business/menu", {
//           method: "GET",
//           cache: "no-store",
//         });

//         if (!res.ok) {
//           throw new Error("Failed to load menu");
//         }

//         const data = await res.json();

//         if (!mounted) return;

//         setTheme(
//           getNormalizedThemeId(data?.theme),
//         );

//         setBusinessName(
//           data?.businessName || "",
//         );

//         setLogoUrl(
//           data?.logoUrl || "",
//         );

//         setSlug(
//           data?.slug || "",
//         );

//         const normalizedItems =
//           Array.isArray(data?.menus)
//             ? data.menus.map(
//                 (item, index) =>
//                   normalizeMenuItem(
//                     item,
//                     index,
//                   ),
//               )
//             : [];

//         setFlatItems(
//           normalizedItems,
//         );

//         setLoading(false);

//         /**
//          * Prevent autosave from running against the initial empty state.
//          */
//         setTimeout(() => {
//           if (mounted) {
//             initialLoadDoneRef.current = true;
//           }
//         }, 300);
//       } catch (error) {
//         console.error(
//           "Error loading menu:",
//           error,
//         );

//         if (mounted) {
//           setLoading(false);

//           showSaveStatus(
//             "error",
//             error?.message ||
//               "Unable to load menu",
//             5000,
//           );
//         }
//       }
//     }

//     loadMenu();

//     return () => {
//       mounted = false;
//     };
//   }, []);

//   /**
//    * Debounced autosave.
//    *
//    * Existing system already autosaves theme + flatItems.
//    * Now the same payload can contain the additional business fields.
//    */
//   useEffect(() => {
//     if (
//       !initialLoadDoneRef.current ||
//       loading
//     ) {
//       return;
//     }

//     if (saveTimeoutRef.current) {
//       clearTimeout(
//         saveTimeoutRef.current,
//       );
//     }

//     setSaving(true);

//     saveTimeoutRef.current =
//       setTimeout(async () => {
//         try {
//           const res =
//             await fetch(
//               "/api/business/menu",
//               {
//                 method: "POST",
//                 headers: {
//                   "Content-Type":
//                     "application/json",
//                 },
//                 body: JSON.stringify({
//                   theme,
//                   items: flatItems,
//                 }),
//               },
//             );

//           const data =
//             await res
//               .json()
//               .catch(
//                 () => ({}),
//               );

//           if (!res.ok) {
//             throw new Error(
//               data?.error ||
//                 "Autosave failed",
//             );
//           }

//           showSaveStatus(
//             "success",
//             "All changes saved",
//             2200,
//           );
//         } catch (error) {
//           console.error(
//             "Autosave error:",
//             error,
//           );

//           showSaveStatus(
//             "error",
//             error?.message ||
//               "Autosave failed",
//             4500,
//           );
//         } finally {
//           setSaving(false);
//         }
//       }, 800);

//     return () => {
//       if (saveTimeoutRef.current) {
//         clearTimeout(
//           saveTimeoutRef.current,
//         );
//       }
//     };
//   }, [
//     theme,
//     flatItems,
//     loading,
//   ]);

//   /**
//    * Keep category index valid after deleting categories.
//    */
//   useEffect(() => {
//     if (
//       categories.length === 0
//     ) {
//       setCurrentCategoryIndex(0);
//       return;
//     }

//     if (
//       currentCategoryIndex >=
//       categories.length
//     ) {
//       setCurrentCategoryIndex(
//         categories.length - 1,
//       );
//     }
//   }, [
//     categories.length,
//     currentCategoryIndex,
//   ]);

//   /**
//    * Cleanup timers.
//    */
//   useEffect(() => {
//     return () => {
//       if (saveTimeoutRef.current) {
//         clearTimeout(
//           saveTimeoutRef.current,
//         );
//       }

//       if (statusTimeoutRef.current) {
//         clearTimeout(
//           statusTimeoutRef.current,
//         );
//       }
//     };
//   }, []);

//   /**
//    * ADD CATEGORY
//    */
//   const handleAddMenu = () => {
//     const newMenuId =
//       flatItems.length > 0
//         ? Math.max(
//             ...flatItems.map(
//               (item) =>
//                 Number(item.menuId) ||
//                 0,
//             ),
//           ) + 1
//         : 1;

//     const newCategory =
//       createNewCategory(
//         newMenuId,
//       );

//     newCategory.menuName = "";
//     newCategory.sortOrder =
//       categories.length;

//     setFlatItems((prev) => [
//       ...prev,
//       {
//         ...newCategory,
//       },
//     ]);

//     setCurrentCategoryIndex(
//       categories.length,
//     );
//   };

//   /**
//    * ADD ITEM
//    */
//   const handleAddSubmenu = (
//     menuId,
//     menuName,
//   ) => {
//     const menuItems =
//       flatItems.filter(
//         (item) =>
//           Number(item.menuId) ===
//           Number(menuId),
//       );

//     const newSubId =
//       menuItems.length > 0
//         ? Math.max(
//             ...menuItems.map(
//               (item) =>
//                 Number(
//                   item.submenuId,
//                 ) || 0,
//             ),
//           ) + 1
//         : 1;

//     const newItem = {
//       menuId,
//       submenuId:
//         newSubId,

//       menuName:
//         menuName ||
//         "Category",

//       submenuName:
//         "New Item",

//       price: "",
//       description: "",

//       costPrice: "",
//       packagingCost: "",

//       imageUrl: "",
//       isVeg: null,

//       isFeatured:
//         false,

//       isBestSeller:
//         false,

//       isRecommended:
//         false,

//       tags: [],
//       addOns: [],

//       isAvailable:
//         true,

//       isActive:
//         true,

//       sortOrder:
//         menuItems.length,
//     };

//     setFlatItems(
//       (prev) => [
//         ...prev,
//         newItem,
//       ],
//     );
//   };

//   /**
//    * UPDATE ANY ITEM FIELD
//    */
//   const handleUpdateItem = (
//     menuId,
//     submenuId,
//     field,
//     value,
//   ) => {
//     setFlatItems(
//       (prev) =>
//         prev.map(
//           (item) => {
//             if (
//               Number(
//                 item.menuId,
//               ) !==
//                 Number(
//                   menuId,
//                 ) ||
//               Number(
//                 item.submenuId,
//               ) !==
//                 Number(
//                   submenuId,
//                 )
//             ) {
//               return item;
//             }

//             return {
//               ...item,
//               [field]:
//                 value,
//             };
//           },
//         ),
//     );
//   };

//   /**
//    * UPDATE CATEGORY NAME
//    */
//   const handleUpdateMenuName = (
//     menuId,
//     value,
//   ) => {
//     setFlatItems(
//       (prev) =>
//         prev.map(
//           (item) =>
//             Number(
//               item.menuId,
//             ) ===
//             Number(
//               menuId,
//             )
//               ? {
//                   ...item,
//                   menuName:
//                     value,
//                 }
//               : item,
//         ),
//     );
//   };

//   /**
//    * DELETE ITEM
//    */
//   const handleDeleteItem = (
//     menuId,
//     submenuId,
//   ) => {
//     setFlatItems(
//       (prev) =>
//         prev.filter(
//           (item) =>
//             !(
//               Number(
//                 item.menuId,
//               ) ===
//                 Number(
//                   menuId,
//                 ) &&
//               Number(
//                 item.submenuId,
//               ) ===
//                 Number(
//                   submenuId,
//                 )
//             ),
//         ),
//     );
//   };

//   /**
//    * REQUEST CATEGORY DELETE
//    */
//   const handleDeleteCategoryClick =
//     (category) => {
//       setDeleteCategoryTarget(
//         category,
//       );
//     };

//   /**
//    * CONFIRM CATEGORY DELETE
//    */
//   const handleConfirmDeleteCategory =
//     () => {
//       if (
//         !deleteCategoryTarget
//       ) {
//         return;
//       }

//       const deletedIndex =
//         categories.findIndex(
//           (category) =>
//             Number(
//               category.menuId,
//             ) ===
//             Number(
//               deleteCategoryTarget.menuId,
//             ),
//         );

//       setFlatItems(
//         (prev) =>
//           prev.filter(
//             (item) =>
//               Number(
//                 item.menuId,
//               ) !==
//               Number(
//                 deleteCategoryTarget.menuId,
//               ),
//           ),
//       );

//       setDeleteCategoryTarget(
//         null,
//       );

//       setCurrentCategoryIndex(
//         (prev) => {
//           if (
//             deletedIndex ===
//             -1
//           ) {
//             return prev;
//           }

//           if (
//             deletedIndex < prev
//           ) {
//             return Math.max(
//               0,
//               prev - 1,
//             );
//           }

//           return Math.min(
//             prev,
//             Math.max(
//               0,
//               categories.length -
//                 2,
//             ),
//           );
//         },
//       );
//     };

//   /**
//    * CATEGORY NAVIGATION
//    */
//   const goToPreviousCategory =
//     () => {
//       setCurrentCategoryIndex(
//         (prev) =>
//           Math.max(
//             0,
//             prev - 1,
//           ),
//       );
//     };

//   const goToNextCategory =
//     () => {
//       setCurrentCategoryIndex(
//         (prev) =>
//           Math.min(
//             categories.length -
//               1,
//             prev + 1,
//           ),
//       );
//     };

//   /**
//    * DOWNLOAD A4 PDF
//    *
//    * Keeps your existing PDF workflow but moves it into the
//    * controller page, because it acts on MenuPreview output.
//    */
//   const handleDownloadPdf =
//     async () => {
//       try {
//         const printElements =
//           document.querySelectorAll(
//             ".a4-page",
//           );

//         if (
//           !printElements ||
//           printElements.length ===
//             0
//         ) {
//           window.print();
//           return;
//         }

//         setDownloading(true);

//         showSaveStatus(
//           "success",
//           "Generating PDF Menu...",
//           3000,
//         );

//         const {
//           jsPDF,
//         } =
//           await import(
//             "jspdf"
//           );

//         const htmlToImage =
//           await import(
//             "html-to-image"
//           );

//         /**
//          * Convert external images to data URLs before rendering.
//          * This protects multi-page PDF rendering from CORS/WebKit issues.
//          */
//         const allImgs =
//           Array.from(
//             document.querySelectorAll(
//               ".a4-page img",
//             ),
//           );

//         const originalSrcs =
//           allImgs.map(
//             (img) => ({
//               img,
//               src: img.src,
//             }),
//           );

//         for (const item of originalSrcs) {
//           const {
//             img,
//             src,
//           } = item;

//           if (
//             !src ||
//             src.startsWith(
//               "data:",
//             )
//           ) {
//             continue;
//           }

//           try {
//             const res =
//               await fetch(
//                 src,
//                 {
//                   mode: "cors",
//                   cache: "force-cache",
//                 },
//               );

//             const blob =
//               await res.blob();

//             const base64Data =
//               await new Promise(
//                 (resolve) => {
//                   const reader =
//                     new FileReader();

//                   reader.onloadend =
//                     () =>
//                       resolve(
//                         reader.result,
//                       );

//                   reader.onerror =
//                     () =>
//                       resolve(
//                         null,
//                       );

//                   reader.readAsDataURL(
//                     blob,
//                   );
//                 },
//               );

//             if (
//               base64Data
//             ) {
//               img.src =
//                 base64Data;

//               if (
//                 img.decode
//               ) {
//                 await img
//                   .decode()
//                   .catch(
//                     () => {},
//                   );
//               }
//             }
//           } catch (error) {
//             console.warn(
//               "Could not pre-convert image:",
//               src,
//               error,
//             );
//           }
//         }

//         await new Promise(
//           (resolve) =>
//             setTimeout(
//               resolve,
//               150,
//             ),
//         );

//         const pdf =
//           new jsPDF({
//             orientation:
//               "portrait",
//             unit: "mm",
//             format: "a4",
//             compress:
//               true,
//           });

//         for (
//           let i = 0;
//           i <
//           printElements.length;
//           i += 1
//         ) {
//           const el =
//             printElements[i];

//           const wrapper =
//             el.parentElement;

//           const previous =
//             {
//               transform:
//                 el.style
//                   .transform,

//               transformOrigin:
//                 el.style
//                   .transformOrigin,

//               boxShadow:
//                 el.style
//                   .boxShadow,

//               borderRadius:
//                 el.style
//                   .borderRadius,

//               border:
//                 el.style
//                   .border,
//             };

//           const previousWrapper =
//             wrapper
//               ? {
//                   width:
//                     wrapper
//                       .style
//                       .width,

//                   height:
//                     wrapper
//                       .style
//                       .height,

//                   overflow:
//                     wrapper
//                       .style
//                       .overflow,
//                 }
//               : null;

//           let imgData;

//           try {
//             el.style.transform =
//               "none";

//             el.style.transformOrigin =
//               "top left";

//             el.style.boxShadow =
//               "none";

//             el.style.borderRadius =
//               "0px";

//             el.style.border =
//               "none";

//             if (wrapper) {
//               wrapper.style.width =
//                 "680px";

//               wrapper.style.height =
//                 "962px";

//               wrapper.style.overflow =
//                 "visible";
//             }

//             await new Promise(
//               (resolve) =>
//                 setTimeout(
//                   resolve,
//                   100,
//                 ),
//             );

//             imgData =
//               await htmlToImage.toJpeg(
//                 el,
//                 {
//                   backgroundColor:
//                     "#ffffff",

//                   pixelRatio:
//                     1.5,

//                   quality:
//                     0.85,

//                   width:
//                     680,

//                   height:
//                     962,

//                   cacheBust:
//                     false,
//                 },
//               );
//           } finally {
//             el.style.transform =
//               previous.transform;

//             el.style.transformOrigin =
//               previous.transformOrigin;

//             el.style.boxShadow =
//               previous.boxShadow;

//             el.style.borderRadius =
//               previous.borderRadius;

//             el.style.border =
//               previous.border;

//             if (
//               wrapper &&
//               previousWrapper
//             ) {
//               wrapper.style.width =
//                 previousWrapper.width;

//               wrapper.style.height =
//                 previousWrapper.height;

//               wrapper.style.overflow =
//                 previousWrapper.overflow;
//             }
//           }

//           if (i > 0) {
//             pdf.addPage(
//               "a4",
//               "portrait",
//             );
//           }

//           pdf.addImage(
//             imgData,
//             "JPEG",
//             0,
//             0,
//             210,
//             297,
//             undefined,
//             "FAST",
//           );
//         }

//         /**
//          * Restore original image sources.
//          */
//         for (const item of originalSrcs) {
//           if (
//             item.img &&
//             item.src
//           ) {
//             item.img.src =
//               item.src;
//           }
//         }

//         const cleanName = (
//           businessName ||
//           "Menu"
//         ).replace(
//           /\s+/g,
//           "-",
//         );

//         const fileName =
//           `${cleanName}-Menu.pdf`;

//         const isMobile =
//           /iPhone|iPad|iPod|Android/i.test(
//             navigator.userAgent,
//           );

//         if (isMobile) {
//           try {
//             const blob =
//               pdf.output(
//                 "blob",
//               );

//             const file =
//               new File(
//                 [blob],
//                 fileName,
//                 {
//                   type:
//                     "application/pdf",
//                 },
//               );

//             if (
//               navigator.canShare &&
//               navigator.canShare(
//                 {
//                   files: [
//                     file,
//                   ],
//                 },
//               )
//             ) {
//               await navigator.share(
//                 {
//                   files: [
//                     file,
//                   ],
//                   title:
//                     fileName,
//                 },
//               );

//               showSaveStatus(
//                 "success",
//                 "PDF menu ready!",
//                 3500,
//               );

//               return;
//             }
//           } catch (
//             shareError
//           ) {
//             /**
//              * Fallback to normal PDF download.
//              */
//             console.warn(
//               "Native share unavailable:",
//               shareError,
//             );
//           }
//         }

//         pdf.save(
//           fileName,
//         );

//         showSaveStatus(
//           "success",
//           "PDF downloaded successfully!",
//           3500,
//         );
//       } catch (error) {
//         console.error(
//           "PDF generation failed:",
//           error,
//         );

//         window.print();
//       } finally {
//         setDownloading(
//           false,
//         );
//       }
//     };

//   /**
//    * LOADING STATE
//    */
//   if (loading) {
//     return (
//       <div className="min-h-[60vh] flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <Loader2
//             size={28}
//             className="animate-spin text-blue-600"
//           />

//           <p className="text-sm font-medium text-slate-600">
//             Loading your menu...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
//       {/* PRINT STYLES */}
//       <style>{`
//         @media print {
//           @page {
//             size: 210mm 297mm;
//             margin: 0 !important;
//           }

//           html,
//           body {
//             margin: 0 !important;
//             padding: 0 !important;
//             width: 210mm !important;
//             height: 297mm !important;
//             overflow: hidden !important;
//             background: #ffffff !important;
//             -webkit-print-color-adjust: exact !important;
//             print-color-adjust: exact !important;
//           }

//           body * {
//             visibility: hidden !important;
//           }

//           .no-print,
//           .no-print * {
//             display: none !important;
//           }

//           .print-area,
//           .print-area * {
//             visibility: visible !important;
//             -webkit-print-color-adjust: exact !important;
//             print-color-adjust: exact !important;
//           }

//           .print-area {
//             position: fixed !important;
//             left: 0 !important;
//             top: 0 !important;
//             right: 0 !important;
//             bottom: 0 !important;
//             width: 210mm !important;
//             height: 297mm !important;
//             margin: 0 !important;
//             padding: 0 !important;
//             box-shadow: none !important;
//             border: none !important;
//             background: transparent !important;
//             z-index: 999999 !important;
//           }

//           .a4-page {
//             box-sizing: border-box !important;
//             position: relative !important;
//             width: 210mm !important;
//             height: 297mm !important;
//             max-height: 297mm !important;
//             page-break-after: always !important;
//             break-after: page !important;
//             page-break-inside: avoid !important;
//             break-inside: avoid !important;
//             margin: 0 !important;
//             padding: 0 !important;
//             box-shadow: none !important;
//             border-radius: 0 !important;
//             overflow: hidden !important;
//           }

//           .a4-page:last-child {
//             page-break-after: auto !important;
//             break-after: auto !important;
//           }
//         }
//       `}</style>

//       {/* HEADER */}
//       <div className="flex flex-col lg:flex-row justify-between gap-4 items-start lg:items-center border-b border-slate-200 pb-4 no-print">
//         <div>
//           <h1 className="text-xl font-semibold text-slate-900 tracking-tight">
//             Smart Digital Menu
//           </h1>

//           {businessName && (
//             <p className="text-xs text-slate-500 mt-1">
//               {businessName}
//             </p>
//           )}
//         </div>

//         <div className="w-full lg:w-auto grid grid-cols-3 lg:flex items-center gap-2">
//           {/* SAVE STATUS */}
//           <div className="flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs">
//             {saving ? (
//               <>
//                 <Loader2
//                   size={13}
//                   className="animate-spin text-blue-600"
//                 />

//                 <span className="text-slate-600">
//                   Saving...
//                 </span>
//               </>
//             ) : (
//               <>
//                 <Check
//                   size={13}
//                   className="text-emerald-600"
//                   strokeWidth={
//                     2.5
//                   }
//                 />

//                 <span className="text-slate-600">
//                   <span className="sm:hidden">
//                     Saved
//                   </span>

//                   <span className="hidden sm:inline">
//                     Autosaved
//                   </span>
//                 </span>
//               </>
//             )}
//           </div>

//           {/* QR */}
//           <button
//             type="button"
//             onClick={() =>
//               setShowQrModal(
//                 true,
//               )
//             }
//             className="flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-2 rounded-xl transition cursor-pointer"
//           >
//             <QrCode
//               size={15}
//             />

//             <span className="hidden sm:inline">
//               QR Code & Standee
//             </span>

//             <span className="sm:hidden">
//               QR
//             </span>
//           </button>

//           {/* PDF */}
//           <button
//             type="button"
//             onClick={
//               handleDownloadPdf
//             }
//             disabled={
//               downloading
//             }
//             className="flex items-center justify-center gap-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold px-3 py-2 rounded-xl transition disabled:opacity-50 cursor-pointer"
//           >
//             <Download
//               size={15}
//             />

//             <span className="hidden sm:inline">
//               {downloading
//                 ? "Generating..."
//                 : "Download PDF"}
//             </span>

//             <span className="sm:hidden">
//               PDF
//             </span>
//           </button>
//         </div>
//       </div>

//       {/* THEME SELECTOR */}
//       <div className="no-print">
//         <MenuThemeSelector
//           selectedTheme={theme}
//           onSelectTheme={
//             setTheme
//           }
//         />
//       </div>

//       {/* BUSINESS SUMMARY */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-3 no-print">
//         <div className="rounded-xl border border-slate-200 bg-white p-4">
//           <p className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
//             Categories
//           </p>

//           <p className="text-xl font-bold text-slate-900 mt-1">
//             {
//               menuStats.categories
//             }
//           </p>
//         </div>

//         <div className="rounded-xl border border-slate-200 bg-white p-4">
//           <p className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
//             Menu Items
//           </p>

//           <p className="text-xl font-bold text-slate-900 mt-1">
//             {
//               menuStats.totalItems
//             }
//           </p>
//         </div>

//         <div className="rounded-xl border border-slate-200 bg-white p-4">
//           <p className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
//             Featured.
//           </p>

//           <p className="text-xl font-bold text-slate-900 mt-1">
//             {
//               menuStats.featuredItems
//             }
//           </p>
//         </div>

//         <div className="rounded-xl border border-slate-200 bg-white p-4">
//           <p className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
//             Potential Margin
//           </p>

//           <p className="text-xl font-bold text-emerald-700 mt-1">
//             ₹
//             {Math.round(
//               menuStats.totalPotentialMargin,
//             ).toLocaleString(
//               "en-IN",
//             )}
//           </p>

//           <p className="text-[10px] text-slate-400 mt-1">
//             Based on entered costs
//           </p>
//         </div>
//       </div>

//       {/* MAIN EDITOR + PREVIEW */}
//       <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_460px] gap-6 items-start">
//         {/* EDITOR */}
//         <div className="min-w-0 no-print">
//           <DigitalMenuEditor
//             categories={
//               categories
//             }
//             flatItems={
//               flatItems
//             }
//             currentCategoryIndex={
//               currentCategoryIndex
//             }
//             setCurrentCategoryIndex={
//               setCurrentCategoryIndex
//             }
//             onAddCategory={
//               handleAddMenu
//             }
//             onAddItem={
//               handleAddSubmenu
//             }
//             onUpdateItem={
//               handleUpdateItem
//             }
//             onUpdateCategoryName={
//               handleUpdateMenuName
//             }
//             onDeleteItem={
//               handleDeleteItem
//             }
//             onDeleteCategory={
//               handleDeleteCategoryClick
//             }
//             onPreviousCategory={
//               goToPreviousCategory
//             }
//             onNextCategory={
//               goToNextCategory
//             }
//             categoryPlaceholders={
//               CATEGORY_PLACEHOLDERS
//             }
//           />
//         </div>

//         {/* LIVE PREVIEW */}
//         <div className="w-full xl:sticky xl:top-6 xl:max-h-[calc(100vh-2rem)] xl:overflow-y-auto pr-1">
//           <MenuPreview
//             themeId={theme}
//             businessName={
//               businessName
//             }
//             logoUrl={
//               logoUrl
//             }
//             categories={
//               categories
//             }
//           />
//         </div>
//       </div>

//       {/* CATEGORY DELETE MODAL */}
//       {deleteCategoryTarget && (
//         <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 no-print">
//           <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200">
//             <h3 className="font-bold text-base text-slate-900">
//               Delete Category?
//             </h3>

//             <p className="text-sm text-slate-600 mt-2 leading-relaxed">
//               Delete{" "}
//               <strong className="text-slate-800">
//                 "
//                 {deleteCategoryTarget.menuName ||
//                   "Unnamed Category"}
//                 "
//               </strong>
//               ?
//               <br />
//               All items inside this category will also be removed.
//             </p>

//             <div className="flex justify-end gap-2 mt-6">
//               <button
//                 type="button"
//                 onClick={() =>
//                   setDeleteCategoryTarget(
//                     null,
//                   )
//                 }
//                 className="px-4 py-2 text-xs font-semibold border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition"
//               >
//                 Cancel
//               </button>

//               <button
//                 type="button"
//                 onClick={
//                   handleConfirmDeleteCategory
//                 }
//                 className="px-4 py-2 text-xs font-semibold bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
//               >
//                 Delete Category
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* QR MODAL */}
//       <MenuQrModal
//         isOpen={
//           showQrModal
//         }
//         onClose={() =>
//           setShowQrModal(
//             false,
//           )
//         }
//         businessName={
//           businessName
//         }
//         logoUrl={
//           logoUrl
//         }
//         slug={slug}
//       />

//       {/* SAVE TOAST */}
//       {saveStatus && (
//         <div className="fixed bottom-6 right-6 z-[70] no-print">
//           <div
//             className={`px-4 py-3 rounded-xl shadow-xl text-xs font-medium flex items-center gap-2.5 border ${
//               saveStatus.type ===
//               "success"
//                 ? "bg-slate-900 text-white border-slate-800"
//                 : "bg-red-600 text-white border-red-700"
//             }`}
//           >
//             {saveStatus.type ===
//             "success" ? (
//               <CheckCircle2
//                 size={16}
//                 className="text-emerald-400"
//               />
//             ) : (
//               <AlertCircle
//                 size={16}
//                 className="text-white"
//               />
//             )}

//             <span>
//               {
//                 saveStatus.message
//               }
//             </span>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Download,
  Loader2,
  QrCode,
  LayoutGrid ,
  ChevronRight ,
} from "lucide-react";

import MenuThemeSelector from "@/app/(dashboard)/components/digitalmenu/MenuThemeSelector";
import MenuPreview from "@/app/(dashboard)/components/digitalmenu/MenuPreview";
import MenuQrModal from "@/app/(dashboard)/components/digitalmenu/MenuQrModal";
import DigitalMenuEditor from "@/app/(dashboard)/components/digitalmenu/DigitalMenuEditor";
import { getNormalizedThemeId } from "@/app/(dashboard)/components/digitalmenu/themes/themeConfig";

const DIGITAL_MENU_BUSINESS_TYPES = [
  {
    name: "Restaurant",
    icon: "🍽️",
  },
  {
    name: "Café & Coffee Shop",
    icon: "☕",
  },
  {
    name: "Cloud Kitchen",
    icon: "🍕",
  },
  {
    name: "Bakery & Confectionery",
    icon: "🍰",
  },
  {
    name: "Fast Food & QSR",
    icon: "🍔",
  },
  {
    name: "Juice & Beverage Shop",
    icon: "🥤",
  },
  {
    name: "Ice Cream & Dessert Shop",
    icon: "🍨",
  },
  {
    name: "Hotel",
    icon: "🏨",
  },
  {
    name: "Resort",
    icon: "🏝️",
  },
  {
    name: "Food Court & Cafeteria",
    icon: "🍴",
  },
  {
    name: "Catering Business",
    icon: "🎉",
  },
  {
    name: "Tiffin & Meal Service",
    icon: "🥘",
  },
  {
    name: "Salon & Beauty Studio",
    icon: "💇",
  },
  {
    name: "Spa & Wellness Center",
    icon: "💆",
  },
  {
    name: "Gym & Fitness Studio",
    icon: "🏋️",
  },
  {
    name: "Clinic & Healthcare",
    icon: "🩺",
  },
  {
    name: "Service Business",
    icon: "🏢",
  },
];
const CATEGORY_PLACEHOLDERS = [
  "e.g. Starters & Appetizers",
  "e.g. Main Course & Curries",
  "e.g. Wood-Fired Pizzas",
  "e.g. Burgers & Sandwiches",
  "e.g. Cold Drinks & Mocktails",
  "e.g. Specialty Coffee & Teas",
  "e.g. Desserts & Pastries",
  "e.g. Breakfast & Brunch",
];

function toNumber(value) {
  const number = Number.parseFloat(value);
  return Number.isFinite(number) ? number : 0;
}

/**
 * Normalize menu records while preserving the REAL database ID.
 *
 * `menus.id` is the actual database primary key.
 * `menuId` / `submenuId` are logical menu identifiers.
 */
function normalizeMenuItem(item, index = 0) {
  const databaseId =
    item?.id !== undefined &&
    item?.id !== null &&
    Number.isFinite(Number(item.id))
      ? Number(item.id)
      : item?.menuItemId !== undefined &&
          item?.menuItemId !== null &&
          Number.isFinite(Number(item.menuItemId))
        ? Number(item.menuItemId)
        : null;

  return {
    /*
     * REAL DATABASE PRIMARY KEY
     */
    id: databaseId,
    menuItemId: databaseId,

    /*
     * Logical menu identifiers
     */
    menuId: Number(item?.menuId ?? index + 1),
    submenuId: Number(item?.submenuId ?? 1),

    menuName: item?.menuName ?? "",
    submenuName: item?.submenuName ?? "New Item",
    description: item?.description ?? "",

    price:
      item?.price !== undefined && item?.price !== null
        ? String(item.price)
        : "",

    /*
     * Business / profitability fields
     */
    costPrice:
      item?.costPrice !== undefined && item?.costPrice !== null
        ? String(item.costPrice)
        : "",

    packagingCost:
      item?.packagingCost !== undefined &&
      item?.packagingCost !== null
        ? String(item.packagingCost)
        : "",

    /*
     * Menu selling fields
     */
    imageUrl: item?.imageUrl ?? "",

    isVeg:
      item?.isVeg === true
        ? true
        : item?.isVeg === false
          ? false
          : null,

    isFeatured: Boolean(item?.isFeatured),
    isBestSeller: Boolean(item?.isBestSeller),
    isRecommended: Boolean(item?.isRecommended),

    tags: Array.isArray(item?.tags) ? item.tags : [],

    /*
     * Add-ons
     */
    addOns: Array.isArray(item?.addOns)
      ? item.addOns.map((addOn, addOnIndex) => ({
          id:
            addOn?.id ??
            `${item?.menuId}-${item?.submenuId}-${addOnIndex}`,

          name: addOn?.name ?? "",

          price:
            addOn?.price !== undefined &&
            addOn?.price !== null
              ? String(addOn.price)
              : "",

          costPrice:
            addOn?.costPrice !== undefined &&
            addOn?.costPrice !== null
              ? String(addOn.costPrice)
              : "",

          isAvailable:
            addOn?.isAvailable !== undefined
              ? Boolean(addOn.isAvailable)
              : true,
        }))
      : [],

    /*
     * Ordering / visibility
     */
    isAvailable:
      item?.isAvailable !== undefined
        ? Boolean(item.isAvailable)
        : true,

    isActive:
      item?.isActive !== undefined
        ? Boolean(item.isActive)
        : true,

    sortOrder:
      item?.sortOrder !== undefined
        ? Number(item.sortOrder)
        : index,
  };
}

function createNewCategory(menuId) {
  return {
    /*
     * New rows do not have a database ID
     * until PostgreSQL creates one.
     */
    id: null,
    menuItemId: null,

    menuId,
    submenuId: 1,

    menuName: "",
    submenuName: "New Item",
    price: "",
    description: "",

    costPrice: "",
    packagingCost: "",

    imageUrl: "",
    isVeg: null,

    isFeatured: false,
    isBestSeller: false,
    isRecommended: false,

    tags: [],
    addOns: [],

    isAvailable: true,
    isActive: true,

    sortOrder: 0,
  };
}

export default function MenuBuilder() {
  const [theme, setTheme] = useState("theme11");

  const [businessName, setBusinessName] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [slug, setSlug] = useState("");

  const [flatItems, setFlatItems] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [saveStatus, setSaveStatus] = useState(null);

  const [showQrModal, setShowQrModal] = useState(false);
  const [deleteCategoryTarget, setDeleteCategoryTarget] =
    useState(null);

  const [currentCategoryIndex, setCurrentCategoryIndex] =
    useState(0);

  const [downloading, setDownloading] = useState(false);

  const initialLoadDoneRef = useRef(false);
  const saveTimeoutRef = useRef(null);
  const statusTimeoutRef = useRef(null);

  /**
   * Convert flat DB records into:
   *
   * [
   *   {
   *     menuId,
   *     menuName,
   *     items: [...]
   *   }
   * ]
   */
  const categories = useMemo(() => {
    const grouped = flatItems.reduce((acc, item) => {
      const menuId = Number(item.menuId);

      if (!acc[menuId]) {
        acc[menuId] = {
          menuId,
          menuName: item.menuName || "",
          items: [],
        };
      }

      acc[menuId].items.push(item);

      return acc;
    }, {});

    return Object.values(grouped).sort((a, b) => {
      const aOrder = a.items?.[0]?.sortOrder ?? a.menuId;
      const bOrder = b.items?.[0]?.sortOrder ?? b.menuId;

      return aOrder - bOrder;
    });
  }, [flatItems]);

  /**
   * Business-level statistics
   */
  const menuStats = useMemo(() => {
    let totalItems = 0;
    let availableItems = 0;
    let featuredItems = 0;
    let bestSellerItems = 0;

    let totalPotentialMargin = 0;
    let pricedItems = 0;

    flatItems.forEach((item) => {
      totalItems += 1;

      if (item.isAvailable && item.isActive) {
        availableItems += 1;
      }

      if (item.isFeatured) {
        featuredItems += 1;
      }

      if (item.isBestSeller) {
        bestSellerItems += 1;
      }

      const sellingPrice = toNumber(item.price);
      const costPrice = toNumber(item.costPrice);
      const packagingCost = toNumber(item.packagingCost);

      if (sellingPrice > 0) {
        pricedItems += 1;

        totalPotentialMargin +=
          sellingPrice - costPrice - packagingCost;
      }
    });

    return {
      categories: categories.length,
      totalItems,
      availableItems,
      featuredItems,
      bestSellerItems,
      pricedItems,
      totalPotentialMargin,
    };
  }, [categories.length, flatItems]);

  /**
   * Save status helper
   */
  const showSaveStatus = (
    type,
    message,
    duration = 2500,
  ) => {
    setSaveStatus({
      type,
      message,
    });

    if (statusTimeoutRef.current) {
      clearTimeout(statusTimeoutRef.current);
    }

    statusTimeoutRef.current = setTimeout(() => {
      setSaveStatus(null);
    }, duration);
  };

  /**
   * Initial menu load
   */
  useEffect(() => {
    let mounted = true;

    async function loadMenu() {
      try {
        setLoading(true);

        const res = await fetch("/api/business/menu", {
          method: "GET",
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to load menu");
        }

        const data = await res.json();

        if (!mounted) return;

        setTheme(
          getNormalizedThemeId(data?.theme),
        );

        setBusinessName(
          data?.businessName || "",
        );

        setLogoUrl(
          data?.logoUrl || "",
        );

        /*
         * IMPORTANT:
         * Preserve business slug so MenuPreview
         * can place orders against the correct business.
         */
        setSlug(
          data?.slug || "",
        );

        /*
         * IMPORTANT:
         * Preserve real `menus.id` through normalization.
         */
        const normalizedItems =
          Array.isArray(data?.menus)
            ? data.menus.map(
                (item, index) =>
                  normalizeMenuItem(
                    item,
                    index,
                  ),
              )
            : [];

        setFlatItems(
          normalizedItems,
        );

        setLoading(false);

        /*
         * Prevent autosave from running
         * against initial empty state.
         */
        setTimeout(() => {
          if (mounted) {
            initialLoadDoneRef.current = true;
          }
        }, 300);
      } catch (error) {
        console.error(
          "Error loading menu:",
          error,
        );

        if (mounted) {
          setLoading(false);

          showSaveStatus(
            "error",
            error?.message ||
              "Unable to load menu",
            5000,
          );
        }
      }
    }

    loadMenu();

    return () => {
      mounted = false;
    };
  }, []);

  /**
   * Debounced autosave
   */
  useEffect(() => {
    if (
      !initialLoadDoneRef.current ||
      loading
    ) {
      return;
    }

    if (saveTimeoutRef.current) {
      clearTimeout(
        saveTimeoutRef.current,
      );
    }

    setSaving(true);

    saveTimeoutRef.current =
      setTimeout(async () => {
        try {
          const res =
            await fetch(
              "/api/business/menu",
              {
                method: "POST",

                headers: {
                  "Content-Type":
                    "application/json",
                },

                body: JSON.stringify({
                  theme,
                  items: flatItems,
                }),
              },
            );

          const data =
            await res
              .json()
              .catch(
                () => ({}),
              );

          if (!res.ok) {
            throw new Error(
              data?.error ||
                "Autosave failed",
            );
          }

          /*
           * If the API returns saved menu rows,
           * refresh local state with their database IDs.
           *
           * This is important for newly created items:
           * PostgreSQL assigns the real `menus.id`.
           */
          if (
            Array.isArray(
              data?.menus,
            )
          ) {
            const normalizedSavedItems =
              data.menus.map(
                (item, index) =>
                  normalizeMenuItem(
                    item,
                    index,
                  ),
              );

            setFlatItems(
              normalizedSavedItems,
            );
          }

          showSaveStatus(
            "success",
            "All changes saved",
            2200,
          );
        } catch (error) {
          console.error(
            "Autosave error:",
            error,
          );

          showSaveStatus(
            "error",
            error?.message ||
              "Autosave failed",
            4500,
          );
        } finally {
          setSaving(false);
        }
      }, 800);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(
          saveTimeoutRef.current,
        );
      }
    };
  }, [
    theme,
    flatItems,
    loading,
  ]);

  /**
   * Keep category index valid
   */
  useEffect(() => {
    if (
      categories.length === 0
    ) {
      setCurrentCategoryIndex(0);
      return;
    }

    if (
      currentCategoryIndex >=
      categories.length
    ) {
      setCurrentCategoryIndex(
        categories.length - 1,
      );
    }
  }, [
    categories.length,
    currentCategoryIndex,
  ]);

  /**
   * Cleanup timers
   */
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(
          saveTimeoutRef.current,
        );
      }

      if (statusTimeoutRef.current) {
        clearTimeout(
          statusTimeoutRef.current,
        );
      }
    };
  }, []);

  /**
   * ADD CATEGORY
   */
  const handleAddMenu = () => {
    const newMenuId =
      flatItems.length > 0
        ? Math.max(
            ...flatItems.map(
              (item) =>
                Number(item.menuId) ||
                0,
            ),
          ) + 1
        : 1;

    const newCategory =
      createNewCategory(
        newMenuId,
      );

    newCategory.menuName = "";

    newCategory.sortOrder =
      categories.length;

    setFlatItems((prev) => [
      ...prev,
      {
        ...newCategory,
      },
    ]);

    setCurrentCategoryIndex(
      categories.length,
    );
  };

  /**
   * ADD ITEM
   */
  const handleAddSubmenu = (
    menuId,
    menuName,
  ) => {
    const menuItems =
      flatItems.filter(
        (item) =>
          Number(item.menuId) ===
          Number(menuId),
      );

    const newSubId =
      menuItems.length > 0
        ? Math.max(
            ...menuItems.map(
              (item) =>
                Number(
                  item.submenuId,
                ) || 0,
            ),
          ) + 1
        : 1;

    const newItem = {
      /*
       * New DB row.
       * PostgreSQL will create the actual ID.
       */
      id: null,
      menuItemId: null,

      menuId,
      submenuId:
        newSubId,

      menuName:
        menuName ||
        "Category",

      submenuName:
        "New Item",

      price: "",
      description: "",

      costPrice: "",
      packagingCost: "",

      imageUrl: "",
      isVeg: null,

      isFeatured:
        false,

      isBestSeller:
        false,

      isRecommended:
        false,

      tags: [],
      addOns: [],

      isAvailable:
        true,

      isActive:
        true,

      sortOrder:
        menuItems.length,
    };

    setFlatItems(
      (prev) => [
        ...prev,
        newItem,
      ],
    );
  };

  /**
   * UPDATE ANY ITEM FIELD
   */
  const handleUpdateItem = (
    menuId,
    submenuId,
    field,
    value,
  ) => {
    setFlatItems(
      (prev) =>
        prev.map(
          (item) => {
            if (
              Number(
                item.menuId,
              ) !==
                Number(
                  menuId,
                ) ||
              Number(
                item.submenuId,
              ) !==
                Number(
                  submenuId,
                )
            ) {
              return item;
            }

            return {
              ...item,
              [field]:
                value,
            };
          },
        ),
    );
  };

  /**
   * UPDATE CATEGORY NAME
   */
  const handleUpdateMenuName = (
    menuId,
    value,
  ) => {
    setFlatItems(
      (prev) =>
        prev.map(
          (item) =>
            Number(
              item.menuId,
            ) ===
            Number(
              menuId,
            )
              ? {
                  ...item,
                  menuName:
                    value,
                }
              : item,
        ),
    );
  };

  /**
   * DELETE ITEM
   */
  const handleDeleteItem = (
    menuId,
    submenuId,
  ) => {
    setFlatItems(
      (prev) =>
        prev.filter(
          (item) =>
            !(
              Number(
                item.menuId,
              ) ===
                Number(
                  menuId,
                ) &&
              Number(
                item.submenuId,
              ) ===
                Number(
                  submenuId,
                )
            ),
        ),
    );
  };

  /**
   * REQUEST CATEGORY DELETE
   */
  const handleDeleteCategoryClick =
    (category) => {
      setDeleteCategoryTarget(
        category,
      );
    };

  /**
   * CONFIRM CATEGORY DELETE
   */
  const handleConfirmDeleteCategory =
    () => {
      if (
        !deleteCategoryTarget
      ) {
        return;
      }

      const deletedIndex =
        categories.findIndex(
          (category) =>
            Number(
              category.menuId,
            ) ===
            Number(
              deleteCategoryTarget.menuId,
            ),
        );

      setFlatItems(
        (prev) =>
          prev.filter(
            (item) =>
              Number(
                item.menuId,
              ) !==
              Number(
                deleteCategoryTarget.menuId,
              ),
          ),
      );

      setDeleteCategoryTarget(
        null,
      );

      setCurrentCategoryIndex(
        (prev) => {
          if (
            deletedIndex ===
            -1
          ) {
            return prev;
          }

          if (
            deletedIndex < prev
          ) {
            return Math.max(
              0,
              prev - 1,
            );
          }

          return Math.min(
            prev,
            Math.max(
              0,
              categories.length -
                2,
            ),
          );
        },
      );
    };

  /**
   * CATEGORY NAVIGATION
   */
  const goToPreviousCategory =
    () => {
      setCurrentCategoryIndex(
        (prev) =>
          Math.max(
            0,
            prev - 1,
          ),
      );
    };

  const goToNextCategory =
    () => {
      setCurrentCategoryIndex(
        (prev) =>
          Math.min(
            categories.length -
              1,
            prev + 1,
          ),
      );
    };

  /**
   * DOWNLOAD A4 PDF
   */
  const handleDownloadPdf =
    async () => {
      try {
        const printElements =
          document.querySelectorAll(
            ".a4-page",
          );

        if (
          !printElements ||
          printElements.length ===
            0
        ) {
          window.print();
          return;
        }

        setDownloading(true);

        showSaveStatus(
          "success",
          "Generating PDF Menu...",
          3000,
        );

        const {
          jsPDF,
        } =
          await import(
            "jspdf"
          );

        const htmlToImage =
          await import(
            "html-to-image"
          );

        /*
         * Convert external images
         * to data URLs.
         */
        const allImgs =
          Array.from(
            document.querySelectorAll(
              ".a4-page img",
            ),
          );

        const originalSrcs =
          allImgs.map(
            (img) => ({
              img,
              src: img.src,
            }),
          );

        for (const item of originalSrcs) {
          const {
            img,
            src,
          } = item;

          if (
            !src ||
            src.startsWith(
              "data:",
            )
          ) {
            continue;
          }

          try {
            const res =
              await fetch(
                src,
                {
                  mode: "cors",
                  cache: "force-cache",
                },
              );

            const blob =
              await res.blob();

            const base64Data =
              await new Promise(
                (resolve) => {
                  const reader =
                    new FileReader();

                  reader.onloadend =
                    () =>
                      resolve(
                        reader.result,
                      );

                  reader.onerror =
                    () =>
                      resolve(
                        null,
                      );

                  reader.readAsDataURL(
                    blob,
                  );
                },
              );

            if (
              base64Data
            ) {
              img.src =
                base64Data;

              if (
                img.decode
              ) {
                await img
                  .decode()
                  .catch(
                    () => {},
                  );
              }
            }
          } catch (error) {
            console.warn(
              "Could not pre-convert image:",
              src,
              error,
            );
          }
        }

        await new Promise(
          (resolve) =>
            setTimeout(
              resolve,
              150,
            ),
        );

        const pdf =
          new jsPDF({
            orientation:
              "portrait",
            unit: "mm",
            format: "a4",
            compress:
              true,
          });

        for (
          let i = 0;
          i <
          printElements.length;
          i += 1
        ) {
          const el =
            printElements[i];

          const wrapper =
            el.parentElement;

          const previous =
            {
              transform:
                el.style
                  .transform,

              transformOrigin:
                el.style
                  .transformOrigin,

              boxShadow:
                el.style
                  .boxShadow,

              borderRadius:
                el.style
                  .borderRadius,

              border:
                el.style
                  .border,
            };

          const previousWrapper =
            wrapper
              ? {
                  width:
                    wrapper
                      .style
                      .width,

                  height:
                    wrapper
                      .style
                      .height,

                  overflow:
                    wrapper
                      .style
                      .overflow,
                }
              : null;

          let imgData;

          try {
            el.style.transform =
              "none";

            el.style.transformOrigin =
              "top left";

            el.style.boxShadow =
              "none";

            el.style.borderRadius =
              "0px";

            el.style.border =
              "none";

            if (wrapper) {
              wrapper.style.width =
                "680px";

              wrapper.style.height =
                "962px";

              wrapper.style.overflow =
                "visible";
            }

            await new Promise(
              (resolve) =>
                setTimeout(
                  resolve,
                  100,
                ),
            );

            imgData =
              await htmlToImage.toJpeg(
                el,
                {
                  backgroundColor:
                    "#ffffff",

                  pixelRatio:
                    1.5,

                  quality:
                    0.85,

                  width:
                    680,

                  height:
                    962,

                  cacheBust:
                    false,
                },
              );
          } finally {
            el.style.transform =
              previous.transform;

            el.style.transformOrigin =
              previous.transformOrigin;

            el.style.boxShadow =
              previous.boxShadow;

            el.style.borderRadius =
              previous.borderRadius;

            el.style.border =
              previous.border;

            if (
              wrapper &&
              previousWrapper
            ) {
              wrapper.style.width =
                previousWrapper.width;

              wrapper.style.height =
                previousWrapper.height;

              wrapper.style.overflow =
                previousWrapper.overflow;
            }
          }

          if (i > 0) {
            pdf.addPage(
              "a4",
              "portrait",
            );
          }

          pdf.addImage(
            imgData,
            "JPEG",
            0,
            0,
            210,
            297,
            undefined,
            "FAST",
          );
        }

        /*
         * Restore original image sources.
         */
        for (const item of originalSrcs) {
          if (
            item.img &&
            item.src
          ) {
            item.img.src =
              item.src;
          }
        }

        const cleanName = (
          businessName ||
          "Menu"
        ).replace(
          /\s+/g,
          "-",
        );

        const fileName =
          `${cleanName}-Menu.pdf`;

        const isMobile =
          /iPhone|iPad|iPod|Android/i.test(
            navigator.userAgent,
          );

        if (isMobile) {
          try {
            const blob =
              pdf.output(
                "blob",
              );

            const file =
              new File(
                [blob],
                fileName,
                {
                  type:
                    "application/pdf",
                },
              );

            if (
              navigator.canShare &&
              navigator.canShare(
                {
                  files: [
                    file,
                  ],
                },
              )
            ) {
              await navigator.share(
                {
                  files: [
                    file,
                  ],
                  title:
                    fileName,
                },
              );

              showSaveStatus(
                "success",
                "PDF menu ready!",
                3500,
              );

              return;
            }
          } catch (
            shareError
          ) {
            console.warn(
              "Native share unavailable:",
              shareError,
            );
          }
        }

        pdf.save(
          fileName,
        );

        showSaveStatus(
          "success",
          "PDF downloaded successfully!",
          3500,
        );
      } catch (error) {
        console.error(
          "PDF generation failed:",
          error,
        );

        window.print();
      } finally {
        setDownloading(
          false,
        );
      }
    };

  /**
   * LOADING STATE
   */
  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2
            size={28}
            className="animate-spin text-blue-600"
          />

          <p className="text-sm font-medium text-slate-600">
            Loading your menu...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* PRINT STYLES */}
      <style>{`
        @media print {
          @page {
            size: 210mm 297mm;
            margin: 0 !important;
          }

          html,
          body {
            margin: 0 !important;
            padding: 0 !important;
            width: 210mm !important;
            height: 297mm !important;
            overflow: hidden !important;
            background: #ffffff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          body * {
            visibility: hidden !important;
          }

          .no-print,
          .no-print * {
            display: none !important;
          }

          .print-area,
          .print-area * {
            visibility: visible !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          .print-area {
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            right: 0 !important;
            bottom: 0 !important;
            width: 210mm !important;
            height: 297mm !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border: none !important;
            background: transparent !important;
            z-index: 999999 !important;
          }

          .a4-page {
            box-sizing: border-box !important;
            position: relative !important;
            width: 210mm !important;
            height: 297mm !important;
            max-height: 297mm !important;
            page-break-after: always !important;
            break-after: page !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            overflow: hidden !important;
          }

          .a4-page:last-child {
            page-break-after: auto !important;
            break-after: auto !important;
          }
        }
      `}</style>

{/* ============================================================
    BUSINESS TYPES — SINGLE LINE RUNNING MARQUEE
============================================================ */}

<div className="mb-2.5 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm no-print sm:mb-3 sm:rounded-3xl">

  <div className="flex h-12 w-full items-center overflow-hidden px-3 sm:h-14 sm:px-4">

    {/* ========================================================
        LABEL
    ======================================================== */}

    <div className="flex shrink-0 items-center pr-3 sm:pr-4">

      <div className="hidden whitespace-nowrap sm:block">
        <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
          Built For
        </p>

        <p className="mt-0.5 whitespace-nowrap text-[11px] font-bold text-slate-700">
          Multiple Business Types
        </p>
      </div>

      <span className="whitespace-nowrap text-[10px] font-black text-slate-700 sm:hidden">
        Built for
      </span>

    </div>

    {/* DIVIDER */}

    <div className="mr-3 h-7 w-px shrink-0 bg-slate-200 sm:mr-4" />

    {/* ========================================================
        MARQUEE WINDOW
    ======================================================== */}

    <div className="relative min-w-0 flex-1 overflow-hidden">

      {/* LEFT FADE */}

      <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-10 bg-gradient-to-r from-white via-white/80 to-transparent" />

      {/* RIGHT FADE */}

      <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-10 bg-gradient-to-l from-white via-white/80 to-transparent" />

      {/* ======================================================
          RUNNING TRACK
      ====================================================== */}

      <div className="digital-menu-marquee">

        <div className="digital-menu-marquee-track">

          {/* GROUP 1 */}

          <div className="digital-menu-marquee-group">

            {DIGITAL_MENU_BUSINESS_TYPES.map(
              (businessType) => (
                <div
                  key={`business-1-${businessType.name}`}
                  className="inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-3 text-[9px] font-bold text-slate-600 sm:text-[10px]"
                >
                  <span className="mr-1.5 text-[12px] leading-none">
                    {businessType.icon}
                  </span>

                  <span className="whitespace-nowrap">
                    {businessType.name}
                  </span>
                </div>
              ),
            )}

          </div>

          {/* GROUP 2 */}

          <div
            className="digital-menu-marquee-group"
            aria-hidden="true"
          >

            {DIGITAL_MENU_BUSINESS_TYPES.map(
              (businessType) => (
                <div
                  key={`business-2-${businessType.name}`}
                  className="inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-3 text-[9px] font-bold text-slate-600 sm:text-[10px]"
                >
                  <span className="mr-1.5 text-[12px] leading-none">
                    {businessType.icon}
                  </span>

                  <span className="whitespace-nowrap">
                    {businessType.name}
                  </span>
                </div>
              ),
            )}

          </div>

        </div>

      </div>

    </div>

  </div>

</div>

{/* ============================================================
    SMART DIGITAL MENU — MODERN HEADER
============================================================ */}

<header className="mb-4 w-full no-print">

  <div className="rounded-2xl border border-slate-200/80 bg-white/95 px-3 py-3 backdrop-blur-xl sm:rounded-3xl sm:px-4 sm:py-3.5">

    <div className="flex items-center justify-between gap-3">

      {/* ======================================================
          LEFT SIDE
      ====================================================== */}

      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">

        {/* PRODUCT ICON */}

      

        {/* TITLE */}

        <div className="min-w-0">

          <div className="flex items-center gap-2">

            <h1 className="truncate text-[15px] font-black tracking-[-0.02em] text-slate-900 sm:text-lg">
              Smart Digital Menu
            </h1>

            {/* DESKTOP STATUS */}

            <span
              className={`
                hidden
                items-center
                gap-1.5
                rounded-full
                px-2
                py-1
                text-[9px]
                font-bold
                sm:inline-flex
                ${
                  saving
                    ? "bg-blue-50 text-blue-700"
                    : "bg-emerald-50 text-emerald-700"
                }
              `}
            >

              {saving ? (
                <>
                  <Loader2
                    size={11}
                    className="animate-spin"
                  />

                  Saving
                </>
              ) : (
                <>
                  <Check
                    size={11}
                    strokeWidth={2.5}
                  />

                  Saved
                </>
              )}

            </span>

          </div>

          {businessName && (
            <p className="mt-0.5 truncate text-[10px] font-medium text-slate-500 sm:text-[11px]">
              {businessName}
            </p>
          )}

        </div>

      </div>

      {/* ======================================================
          RIGHT ACTIONS
      ====================================================== */}

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">

        {/* MOBILE SAVE STATUS */}

        <div
          className={`
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-xl
            border
            sm:hidden
            ${
              saving
                ? "border-blue-100 bg-blue-50 text-blue-600"
                : "border-emerald-100 bg-emerald-50 text-emerald-600"
            }
          `}
          title={
            saving
              ? "Saving changes"
              : "All changes saved"
          }
        >
          {saving ? (
            <Loader2
              size={14}
              className="animate-spin"
            />
          ) : (
            <Check
              size={14}
              strokeWidth={2.5}
            />
          )}
        </div>

        {/* ====================================================
            PDF
        ==================================================== */}

        <button
          type="button"
          onClick={
            handleDownloadPdf
          }
          disabled={downloading}
          className="
            group
            flex
            h-9
            items-center
            justify-center
            gap-1.5
            rounded-xl
            border
            border-slate-200
            bg-white
            px-2.5
            text-[10px]
            font-black
            text-slate-700
            transition
            hover:border-slate-300
            hover:bg-slate-50
            active:scale-[0.97]
            disabled:cursor-not-allowed
            disabled:opacity-50
            sm:h-10
            sm:px-3
            sm:text-[11px]
          "
        >

          {downloading ? (
            <Loader2
              size={14}
              className="animate-spin text-blue-600"
            />
          ) : (
            <Download
              size={14}
              strokeWidth={2}
            />
          )}

          <span className="hidden xs:inline sm:inline">
            {downloading
              ? "Generating..."
              : "PDF"}
          </span>

        </button>

        {/* ====================================================
            QR — PRIMARY ACTION
        ==================================================== */}

        <button
          type="button"
          onClick={() =>
            setShowQrModal(true)
          }
          className="
            group
            flex
            h-9
            items-center
            justify-center
            gap-1.5
            rounded-xl
            bg-blue-600
            px-3
            text-[10px]
            font-black
            text-white
            shadow-sm
            transition
            hover:bg-blue-700
            hover:shadow-md
            active:scale-[0.97]
            sm:h-10
            sm:px-3.5
            sm:text-[11px]
          "
        >

          <QrCode
            size={15}
            strokeWidth={2}
          />

          <span className="hidden sm:inline">
            QR Code
          </span>

          <span className="hidden lg:inline">
            & Standee
          </span>

          <ChevronRight
            size={13}
            className="hidden sm:block transition-transform group-hover:translate-x-0.5"
          />

        </button>

      </div>

    </div>

    {/* ========================================================
        MOBILE BUSINESS NAME / STATUS BAR
    ======================================================== */}

    <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-100 pt-2.5 sm:hidden">

      <div className="flex min-w-0 items-center gap-1.5">

        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />

        <span className="truncate text-[9px] font-bold text-slate-500">
          Digital menu is live
        </span>

      </div>

      <span className="shrink-0 text-[9px] font-medium text-slate-400">
        Autosave on
      </span>

    </div>

  </div>

</header>

      {/* THEME SELECTOR */}
      <div className="no-print">
        <MenuThemeSelector
          selectedTheme={theme}
          onSelectTheme={
            setTheme
          }
        />
      </div>

      {/* BUSINESS SUMMARY */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 no-print">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
            Categories
          </p>

          <p className="text-xl font-bold text-slate-900 mt-1">
            {
              menuStats.categories
            }
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
            Menu Items
          </p>

          <p className="text-xl font-bold text-slate-900 mt-1">
            {
              menuStats.totalItems
            }
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
            Featured.
          </p>

          <p className="text-xl font-bold text-slate-900 mt-1">
            {
              menuStats.featuredItems
            }
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
            Potential Margin
          </p>

          <p className="text-xl font-bold text-emerald-700 mt-1">
            ₹
            {Math.round(
              menuStats.totalPotentialMargin,
            ).toLocaleString(
              "en-IN",
            )}
          </p>

          <p className="text-[10px] text-slate-400 mt-1">
            Based on entered costs
          </p>
        </div>
      </div>

      {/* MAIN EDITOR + PREVIEW */}
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_460px] gap-6 items-start">
        {/* EDITOR */}
        <div className="min-w-0 no-print">
          <DigitalMenuEditor
            categories={
              categories
            }
            flatItems={
              flatItems
            }
            currentCategoryIndex={
              currentCategoryIndex
            }
            setCurrentCategoryIndex={
              setCurrentCategoryIndex
            }
            onAddCategory={
              handleAddMenu
            }
            onAddItem={
              handleAddSubmenu
            }
            onUpdateItem={
              handleUpdateItem
            }
            onUpdateCategoryName={
              handleUpdateMenuName
            }
            onDeleteItem={
              handleDeleteItem
            }
            onDeleteCategory={
              handleDeleteCategoryClick
            }
            onPreviousCategory={
              goToPreviousCategory
            }
            onNextCategory={
              goToNextCategory
            }
            categoryPlaceholders={
              CATEGORY_PLACEHOLDERS
            }
          />
        </div>

        {/* LIVE PREVIEW */}
        <div className="w-full xl:sticky xl:top-6 xl:max-h-[calc(100vh-2rem)] xl:overflow-y-auto pr-1">
          <MenuPreview
            themeId={theme}
            businessName={
              businessName
            }
            logoUrl={
              logoUrl
            }

            /*
             * IMPORTANT:
             * Pass business slug to MenuPreview
             * so order API can identify the business.
             */
            slug={slug}

            categories={
              categories
            }
          />
        </div>
      </div>

      {/* CATEGORY DELETE MODAL */}
      {deleteCategoryTarget && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="font-bold text-base text-slate-900">
              Delete Category?
            </h3>

            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Delete{" "}
              <strong className="text-slate-800">
                "
                {deleteCategoryTarget.menuName ||
                  "Unnamed Category"}
                "
              </strong>
              ?
              <br />
              All items inside this category will also be removed.
            </p>

            <div className="flex justify-end gap-2 mt-6">
              <button
                type="button"
                onClick={() =>
                  setDeleteCategoryTarget(
                    null,
                  )
                }
                className="px-4 py-2 text-xs font-semibold border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={
                  handleConfirmDeleteCategory
                }
                className="px-4 py-2 text-xs font-semibold bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Delete Category
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QR MODAL */}
      <MenuQrModal
        isOpen={
          showQrModal
        }
        onClose={() =>
          setShowQrModal(
            false,
          )
        }
        businessName={
          businessName
        }
        logoUrl={
          logoUrl
        }
        slug={slug}
      />

      {/* SAVE TOAST */}
      {saveStatus && (
        <div className="fixed bottom-6 right-6 z-[70] no-print">
          <div
            className={`px-4 py-3 rounded-xl shadow-xl text-xs font-medium flex items-center gap-2.5 border ${
              saveStatus.type ===
              "success"
                ? "bg-slate-900 text-white border-slate-800"
                : "bg-red-600 text-white border-red-700"
            }`}
          >
            {saveStatus.type ===
            "success" ? (
              <CheckCircle2
                size={16}
                className="text-emerald-400"
              />
            ) : (
              <AlertCircle
                size={16}
                className="text-white"
              />
            )}

            <span>
              {
                saveStatus.message
              }
            </span>
          </div>
        </div>
      )}
    </div>
  );
}