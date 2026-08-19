export const LAYOUTS = [
  {
    name: "center",
    logo: {
      x: 80,
      y: 65,
      width: 110,
      height: 110,
    },
    businessName: {
      x: 220,
      y: 100,
      width: 700,
      fontSize: 28,
      align: "left",
    },
    category: {
      x: 100,
      y: 320,
      width: 880,
      fontSize: 17,
      align: "center",
    },
    headline: {
      x: 80,
      y: 410,
      width: 920,
      fontSize: 48,
      lineHeight: 56,
      align: "center",
    },
    subtitle: {
      x: 100,
      y: 585,
      width: 880,
      fontSize: 22,
      lineHeight: 32,
      align: "center",
    },
    cta: {
      x: 390,
      y: 735,
      width: 300,
      height: 62,
      fontSize: 21,
    },
    footer: {
      x: 70,
      y: 935,
      width: 900,
    },
  },

  {
    name: "left",
    logo: {
      x: 70,
      y: 70,
      width: 105,
      height: 105,
    },
    businessName: {
      x: 200,
      y: 100,
      width: 760,
      fontSize: 30,
      align: "left",
    },
    category: {
      x: 80,
      y: 310,
      width: 820,
      fontSize: 16,
      align: "left",
    },
    headline: {
      x: 80,
      y: 400,
      width: 820,
      fontSize: 48,
      lineHeight: 56,
      align: "left",
    },
    subtitle: {
      x: 80,
      y: 570,
      width: 760,
      fontSize: 22,
      lineHeight: 32,
      align: "left",
    },
    cta: {
      x: 80,
      y: 735,
      width: 280,
      height: 62,
      fontSize: 20,
    },
    footer: {
      x: 70,
      y: 935,
      width: 900,
    },
  },

  {
    name: "right",
    logo: {
      x: 890,
      y: 65,
      width: 110,
      height: 110,
    },
    businessName: {
      x: 120,
      y: 100,
      width: 720,
      fontSize: 28,
      align: "right",
    },
    category: {
      x: 100,
      y: 320,
      width: 880,
      fontSize: 17,
      align: "right",
    },
    headline: {
      x: 180,
      y: 410,
      width: 800,
      fontSize: 47,
      lineHeight: 55,
      align: "right",
    },
    subtitle: {
      x: 180,
      y: 585,
      width: 800,
      fontSize: 22,
      lineHeight: 32,
      align: "right",
    },
    cta: {
      x: 700,
      y: 735,
      width: 300,
      height: 62,
      fontSize: 20,
    },
    footer: {
      x: 70,
      y: 935,
      width: 900,
    },
  },
];

export function getRandomLayout() {
  return LAYOUTS[
    Math.floor(
      Math.random() *
        LAYOUTS.length
    )
  ];
}