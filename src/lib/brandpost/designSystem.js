// export const FOOTER_STYLES = {
//   classic: {
//     name: "Classic",
//     logoSize: 120,
//     layout: "classic",
//   },

//   modern: {
//     name: "Modern",
//     logoSize: 96,
//     layout: "modern",
//   },

//   compact: {
//     name: "Compact",
//     logoSize: 82,
//     layout: "compact",
//   },

//   premium: {
//     name: "Premium",
//     logoSize: 105,
//     layout: "premium",
//   },
// };

// export const DEFAULT_DESIGN = {
//   headlineColor: "#111827",
//   subtitleColor: "#475569",
//   accentColor: "#3182ce",

//   headlineX: 540,
//   headlineY: 430,

//   subtitleX: 540,
//   subtitleY: 600,

//   ctaX: 540,
//   ctaY: 700,

//   overlayOpacity: 0,

//   textAlign: "center",

//   footerHeight: 280,
// };

// export function getRandomFooterStyle() {
//   const keys =
//     Object.keys(
//       FOOTER_STYLES
//     );

//   return keys[
//     Math.floor(
//       Math.random() *
//         keys.length
//     )
//   ];
// }

// export function getFooterStyle(
//   value
// ) {
//   return (
//     FOOTER_STYLES[value] ||
//     FOOTER_STYLES.classic
//   );
// }