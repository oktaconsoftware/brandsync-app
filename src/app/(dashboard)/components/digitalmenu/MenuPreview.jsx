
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

function normalizeCategories(categories) {
  if (!Array.isArray(categories)) {
    return [];
  }

  return categories.map(
    (category, categoryIndex) => {
      const categoryMenuId =
        Number.isFinite(
          Number(
            category?.menuId,
          ),
        )
          ? Number(
              category.menuId,
            )
          : categoryIndex + 1;

      return {
        ...category,

        menuId:
          categoryMenuId,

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
                ) => {
                  const rawDatabaseId =
                    item?.menuItemId ??
                    item?.id ??
                    null;

                  const databaseId =
                    rawDatabaseId !==
                      null &&
                    rawDatabaseId !==
                      undefined &&
                    rawDatabaseId !==
                      "" &&
                    Number.isFinite(
                      Number(
                        rawDatabaseId,
                      ),
                    )
                      ? Number(
                          rawDatabaseId,
                        )
                      : null;

                  const normalizedMenuId =
                    Number.isFinite(
                      Number(
                        item?.menuId,
                      ),
                    )
                      ? Number(
                          item.menuId,
                        )
                      : categoryMenuId;

                  const normalizedSubmenuId =
                    Number.isFinite(
                      Number(
                        item?.submenuId,
                      ),
                    )
                      ? Number(
                          item.submenuId,
                        )
                      : itemIndex + 1;

                  return {
                    ...item,

                    /*
                     * REAL PostgreSQL menus.id
                     */
                    id:
                      databaseId,

                    menuItemId:
                      databaseId,

                    /*
                     * LOGICAL MENU IDS
                     */
                    menuId:
                      normalizedMenuId,

                    submenuId:
                      normalizedSubmenuId,

                    menuName:
                      item?.menuName ||
                      category?.menuName ||
                      "Category",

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
                  };
                },
              )
            : [],
      };
    },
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

  /*
   * Prefer the REAL database menu item ID.
   */
  const menuItemId =
    item?.menuItemId ??
    item?.id ??
    null;

  /*
   * New Digital Menu cart identity.
   */
  if (
    menuItemId !== null &&
    menuItemId !== undefined &&
    String(menuItemId).trim()
  ) {
    return `${menuItemId}-${addOnIds}`;
  }

  /*
   * Backward compatibility for old preview data.
   */
  return `${item?.menuId ?? "menu"}-${
    item?.submenuId ?? "item"
  }-${addOnIds}`;
}
/* ============================================================
   MAIN COMPONENT
============================================================ */

export default function MenuPreview({
  themeId = "theme11",
  businessName = "",
  logoUrl = "",
  categories = [],
  slug = "",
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
  cart={cart}
  total={cartTotal}
  variant={variant}
  palette={palette}
  onClose={() =>
    setCartOpen(false)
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
  variant,
  palette,
  onClose,
  onUpdateQuantity,
  onRemove,
}) {
  const isDark =
    variant === "obsidian-gold" ||
    variant === "neon-food";

  /* ==========================================================
     CHECKOUT STATE
  ========================================================== */

  const [customerName, setCustomerName] =
    useState("");

  const [customerPhone, setCustomerPhone] =
    useState("");

  const [customerAddress, setCustomerAddress] =
    useState("");

  const [paymentMethod, setPaymentMethod] =
    useState("cod");

  const [placingOrder, setPlacingOrder] =
    useState(false);

  const [orderError, setOrderError] =
    useState("");

  const [orderSuccess, setOrderSuccess] =
    useState(null);

  /* ==========================================================
     HELPERS
  ========================================================== */

  const getTableNumber = () => {
    if (
      typeof window === "undefined"
    ) {
      return "";
    }

    try {
      const params =
        new URLSearchParams(
          window.location.search,
        );

      return String(
        params.get("table") || "",
      ).trim();
    } catch {
      return "";
    }
  };

  const getBusinessSlug = () => {
    if (
      typeof window === "undefined"
    ) {
      return "";
    }

    const pathname =
      window.location.pathname || "";

    const parts = pathname
      .split("/")
      .filter(Boolean);

    if (
      parts[0] !== "menu" ||
      !parts[1]
    ) {
      return "";
    }

    try {
      return decodeURIComponent(
        parts[1],
      ).trim();
    } catch {
      return "";
    }
  };

  /* ==========================================================
     PLACE ORDER
  ========================================================== */

const handlePlaceOrder = async () => {
  if (placingOrder) {
    return;
  }

  try {
    setOrderError("");

    /* ========================================================
       CUSTOMER NAME
    ======================================================== */

    const cleanName =
      String(
        customerName || "",
      ).trim();

    if (!cleanName) {
      setOrderError(
        "Please enter your name.",
      );
      return;
    }

    if (
      cleanName.length >
      255
    ) {
      setOrderError(
        "Name is too long.",
      );
      return;
    }

    /* ========================================================
       CUSTOMER PHONE
    ======================================================== */

    const cleanPhone =
      String(
        customerPhone || "",
      )
        .trim()
        .replace(/\s+/g, "");

    if (!cleanPhone) {
      setOrderError(
        "Please enter your mobile number.",
      );
      return;
    }

    const normalizedPhone =
      cleanPhone
        .replace(
          /^\+91/,
          "",
        )
        .replace(
          /^91(?=\d{10}$)/,
          "",
        );

    if (
      !/^\d{10}$/.test(
        normalizedPhone,
      )
    ) {
      setOrderError(
        "Please enter a valid 10-digit mobile number.",
      );
      return;
    }

    /* ========================================================
       CART
    ======================================================== */

    if (
      !Array.isArray(cart) ||
      cart.length === 0
    ) {
      setOrderError(
        "Your cart is empty.",
      );
      return;
    }

    /* ========================================================
       BUSINESS SLUG
    ======================================================== */

    const slug =
      getBusinessSlug();

    if (!slug) {
      setOrderError(
        "Unable to determine the business menu.",
      );
      return;
    }

    /* ========================================================
       TABLE
    ======================================================== */

    const tableNumber =
      getTableNumber();

    /* ========================================================
       BUILD ORDER ITEMS
    ======================================================== */

    const items =
      cart.map(
        (entry) => {
          const sourceItem =
            entry?.item || {};

          const rawDatabaseId =
            sourceItem?.menuItemId ??
            sourceItem?.id ??
            null;

          const databaseId =
            rawDatabaseId !==
              null &&
            rawDatabaseId !==
              undefined &&
            rawDatabaseId !==
              "" &&
            Number.isFinite(
              Number(
                rawDatabaseId,
              ),
            )
              ? Number(
                  rawDatabaseId,
                )
              : null;

          const rawMenuId =
            sourceItem?.menuId;

          const menuId =
            rawMenuId !==
              null &&
            rawMenuId !==
              undefined &&
            rawMenuId !==
              "" &&
            Number.isFinite(
              Number(
                rawMenuId,
              ),
            )
              ? Number(
                  rawMenuId,
                )
              : null;

          const rawSubmenuId =
            sourceItem?.submenuId;

          const submenuId =
            rawSubmenuId !==
              null &&
            rawSubmenuId !==
              undefined &&
            rawSubmenuId !==
              "" &&
            Number.isFinite(
              Number(
                rawSubmenuId,
              ),
            )
              ? Number(
                  rawSubmenuId,
                )
              : null;

          const quantity =
            Number(
              entry?.quantity,
            );

          return {
            /*
             * REAL DB ID
             */
            menuItemId:
              databaseId,

            /*
             * LOGICAL IDS
             */
            menuId,

            submenuId,

            /*
             * NAME FALLBACK
             */
            productName:
              String(
                sourceItem?.submenuName ||
                  sourceItem?.menuName ||
                  "",
              ).trim(),

            quantity,

            selectedAddOns:
              Array.isArray(
                entry?.selectedAddOns,
              )
                ? entry.selectedAddOns.map(
                    (
                      addOn,
                    ) => ({
                      id:
                        addOn?.id ??
                        null,

                      name:
                        String(
                          addOn?.name ||
                            "",
                        ).trim(),

                      price:
                        Number(
                          addOn?.price ??
                            0,
                        ),
                    }),
                  )
                : [],
          };
        },
      );

    /* ========================================================
       VALIDATE ITEMS

       Valid item can be identified by:

       1. menus.id
       OR
       2. menuId + submenuId
       OR
       3. unique productName
    ======================================================== */

    const hasInvalidItem =
      items.some(
        (
          item,
        ) => {
          const validDatabaseId =
            Number.isSafeInteger(
              item.menuItemId,
            ) &&
            item.menuItemId >
              0;

          const validLogicalId =
            Number.isSafeInteger(
              item.menuId,
            ) &&
            item.menuId > 0 &&
            Number.isSafeInteger(
              item.submenuId,
            ) &&
            item.submenuId >
              0;

          const validName =
            item.productName.length >
            0;

          const validQuantity =
            Number.isSafeInteger(
              item.quantity,
            ) &&
            item.quantity > 0;

          return (
            (!validDatabaseId &&
              !validLogicalId &&
              !validName) ||
            !validQuantity
          );
        },
      );

    if (hasInvalidItem) {
      console.error(
        "INVALID DIGITAL MENU CART:",
        items,
      );

      setOrderError(
        "One or more menu items are invalid. Please refresh the menu and try again.",
      );

      return;
    }

    /* ========================================================
       PAYMENT
    ======================================================== */

    const allowedPaymentMethods = [
      "cod",
      "upi",
      "online",
    ];

    const cleanPaymentMethod =
      allowedPaymentMethods.includes(
        paymentMethod,
      )
        ? paymentMethod
        : "cod";

    /* ========================================================
       START
    ======================================================== */

    setPlacingOrder(true);

    /* ========================================================
       API REQUEST
    ======================================================== */

    const response =
      await fetch(
        "/api/orders",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          credentials:
            "same-origin",

          body: JSON.stringify({
            slug,

            tableNumber,

            customerName:
              cleanName,

            customerPhone:
              normalizedPhone,

            customerAddress:
              String(
                customerAddress ||
                  "",
              ).trim(),

            paymentMethod:
              cleanPaymentMethod,

            orderType:
              tableNumber
                ? "dine_in"
                : "takeaway",

            items,
          }),
        },
      );

    const data =
      await response
        .json()
        .catch(
          () => null,
        );

    if (!response.ok) {
      throw new Error(
        data?.error ||
          "Failed to place order.",
      );
    }

    if (
      !data?.success ||
      !data?.order
    ) {
      throw new Error(
        "Order could not be confirmed.",
      );
    }

    /* ========================================================
       SUCCESS
    ======================================================== */

    setOrderSuccess({
      orderNumber:
        data.order.orderNumber,

      total:
        Number(
          data.order.total ??
            cartTotal ??
            0,
        ),

      status:
        data.order.status ||
        "pending",

      tableNumber:
        data.order.tableNumber ??
        tableNumber ??
        "",
    });

    /* ========================================================
       RESET
    ======================================================== */

    setCustomerName("");
    setCustomerPhone("");
    setCustomerAddress("");
    setPaymentMethod("cod");
  } catch (error) {
    console.error(
      "PLACE_ORDER_ERROR:",
      error,
    );

    setOrderError(
      error?.message ||
        "Unable to place your order. Please try again.",
    );
  } finally {
    setPlacingOrder(false);
  }
};

  /* ==========================================================
     SUCCESS SCREEN
  ========================================================== */

  if (orderSuccess) {
    return (
      <div
        className="fixed inset-0 z-[110] flex items-end justify-center p-0 sm:items-center sm:p-4"
        style={{
          background:
            "rgba(0,0,0,0.58)",
        }}
      >
        <div
          className="w-full max-h-[90vh] overflow-y-auto rounded-t-3xl p-6 shadow-2xl sm:max-w-lg sm:rounded-2xl"
          style={{
            background:
              isDark
                ? palette.surface
                : "#FFFFFF",
          }}
        >
          <div className="py-8 text-center">
            <div
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full"
              style={{
                background:
                  `${palette.primary}18`,
                color:
                  palette.primary,
              }}
            >
              <Check
                size={30}
                strokeWidth={3}
              />
            </div>

            <h2
              className="mt-5 text-xl font-black"
              style={{
                color:
                  isDark
                    ? palette.text
                    : "#0F172A",
              }}
            >
              Order Placed!
            </h2>

            <p
              className="mt-2 text-sm"
              style={{
                color:
                  palette.muted,
              }}
            >
              Your order has been sent to{" "}
              <strong
                style={{
                  color:
                    isDark
                      ? palette.text
                      : "#0F172A",
                }}
              >
                the business.
              </strong>
            </p>

            <div
              className="mx-auto mt-6 max-w-sm rounded-2xl border p-4 text-left"
              style={{
                background:
                  isDark
                    ? "rgba(255,255,255,0.04)"
                    : "#F8FAFC",

                borderColor:
                  palette.border,
              }}
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className="text-[10px] font-bold uppercase tracking-wider"
                  style={{
                    color:
                      palette.muted,
                  }}
                >
                  Order Number
                </span>

                <span
                  className="text-sm font-black"
                  style={{
                    color:
                      isDark
                        ? palette.text
                        : "#0F172A",
                  }}
                >
                  {
                    orderSuccess.orderNumber
                  }
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between gap-4">
                <span
                  className="text-[10px] font-bold uppercase tracking-wider"
                  style={{
                    color:
                      palette.muted,
                  }}
                >
                  Total
                </span>

                <span
                  className="text-lg font-black"
                  style={{
                    color:
                      palette.primary,
                  }}
                >
                  ₹
                  {Math.round(
                    orderSuccess.total,
                  ).toLocaleString(
                    "en-IN",
                  )}
                </span>
              </div>

              {orderSuccess.tableNumber && (
                <div className="mt-3 flex items-center justify-between gap-4">
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider"
                    style={{
                      color:
                        palette.muted,
                    }}
                  >
                    Table
                  </span>

                  <span
                    className="text-sm font-black"
                    style={{
                      color:
                        isDark
                          ? palette.text
                          : "#0F172A",
                    }}
                  >
                    {
                      orderSuccess.tableNumber
                    }
                  </span>
                </div>
              )}

              <div className="mt-3 flex items-center justify-between gap-4">
                <span
                  className="text-[10px] font-bold uppercase tracking-wider"
                  style={{
                    color:
                      palette.muted,
                  }}
                >
                  Status
                </span>

                <span
                  className="rounded-full px-2.5 py-1 text-[9px] font-black uppercase"
                  style={{
                    background:
                      `${palette.primary}18`,
                    color:
                      palette.primary,
                  }}
                >
                  {
                    orderSuccess.status
                  }
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-xl py-3 text-xs font-black"
              style={{
                background:
                  palette.primary,

                color:
                  isDark
                    ? "#000000"
                    : "#FFFFFF",
              }}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ==========================================================
     CART MODAL
  ========================================================== */

  const currentTable =
    getTableNumber();

  return (
    <div
      className="fixed inset-0 z-[110] flex items-end justify-center p-0 sm:items-center sm:p-4"
      style={{
        background:
          "rgba(0,0,0,0.58)",
      }}
    >
      <div
        className="w-full max-h-[92vh] overflow-y-auto rounded-t-3xl shadow-2xl sm:max-w-lg sm:rounded-2xl"
        style={{
          background:
            isDark
              ? palette.surface
              : "#FFFFFF",
        }}
      >
        {/* ====================================================
            HEADER
        ==================================================== */}

        <div
          className="sticky top-0 z-10 flex items-center justify-between border-b p-4"
          style={{
            background:
              isDark
                ? palette.surface
                : "#FFFFFF",

            borderColor:
              palette.border,
          }}
        >
          <div>
            <h2
              className="text-sm font-black"
              style={{
                color:
                  isDark
                    ? palette.text
                    : "#0F172A",
              }}
            >
              Your Order
            </h2>

            <p
              className="mt-0.5 text-[9px]"
              style={{
                color:
                  palette.muted,
              }}
            >
              {cart.length}{" "}
              {cart.length === 1
                ? "item"
                : "items"}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={placingOrder}
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{
              background:
                isDark
                  ? "rgba(255,255,255,0.08)"
                  : "#F1F5F9",

              color:
                palette.muted,
            }}
            aria-label="Close"
          >
            <X size={15} />
          </button>
        </div>

        {/* ====================================================
            ITEMS
        ==================================================== */}

        <div className="space-y-2.5 p-4">
          {cart.length === 0 ? (
            <div className="py-10 text-center">
              <ShoppingBag
                size={26}
                className="mx-auto"
                style={{
                  color:
                    palette.border,
                }}
              />

              <p
                className="mt-3 text-xs"
                style={{
                  color:
                    palette.muted,
                }}
              >
                Your cart is empty.
              </p>
            </div>
          ) : (
            cart.map(
              (entry) => {
                const selectedAddOns =
                  Array.isArray(
                    entry?.selectedAddOns,
                  )
                    ? entry.selectedAddOns
                    : [];

                const addOnTotal =
                  selectedAddOns.reduce(
                    (
                      sum,
                      addOn,
                    ) =>
                      sum +
                      Number(
                        addOn?.price ??
                          0,
                      ),
                    0,
                  );

                const unitPrice =
                  Number(
                    entry?.item?.price ??
                      0,
                  ) +
                  addOnTotal;

                const itemTotal =
                  unitPrice *
                  Number(
                    entry?.quantity ||
                      0,
                  );

                const itemName =
                  entry?.item
                    ?.submenuName ||
                  entry?.item
                    ?.name ||
                  entry?.item
                    ?.menuName ||
                  "Menu Item";

                return (
                  <div
                    key={
                      entry.key
                    }
                    className="rounded-2xl border p-3"
                    style={{
                      borderColor:
                        palette.border,

                      background:
                        isDark
                          ? "rgba(255,255,255,0.03)"
                          : "#FFFFFF",
                    }}
                  >
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                      <div className="min-w-0">
                        <p
                          className="break-words text-[11px] font-black"
                          style={{
                            color:
                              isDark
                                ? palette.text
                                : "#0F172A",
                          }}
                        >
                          {itemName}
                        </p>

                        {selectedAddOns.length >
                          0 && (
                          <p
                            className="mt-1 text-[8px] leading-relaxed"
                            style={{
                              color:
                                palette.muted,
                            }}
                          >
                            +{" "}
                            {selectedAddOns
                              .map(
                                (
                                  addOn,
                                ) =>
                                  addOn?.name,
                              )
                              .filter(
                                Boolean,
                              )
                              .join(
                                ", ",
                              )}
                          </p>
                        )}

                        <p
                          className="mt-1 text-[8px]"
                          style={{
                            color:
                              palette.muted,
                          }}
                        >
                          Qty:{" "}
                          {
                            entry.quantity
                          }
                        </p>
                      </div>

                      <p
                        className="whitespace-nowrap text-[11px] font-black"
                        style={{
                          color:
                            isDark
                              ? palette.text
                              : "#0F172A",
                        }}
                      >
                        ₹
                        {Math.round(
                          itemTotal,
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
                        disabled={
                          placingOrder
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
                              Math.max(
                                0,
                                Number(
                                  entry.quantity,
                                ) - 1,
                              ),
                            )
                          }
                          disabled={
                            placingOrder
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-lg"
                          style={{
                            background:
                              isDark
                                ? "rgba(255,255,255,0.08)"
                                : "#F1F5F9",

                            color:
                              isDark
                                ? palette.text
                                : "#334155",
                          }}
                        >
                          <Minus
                            size={11}
                          />
                        </button>

                        <span
                          className="w-5 text-center text-[10px] font-black"
                          style={{
                            color:
                              isDark
                                ? palette.text
                                : "#0F172A",
                          }}
                        >
                          {
                            entry.quantity
                          }
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(
                              entry.key,
                              Number(
                                entry.quantity,
                              ) + 1,
                            )
                          }
                          disabled={
                            placingOrder
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-lg"
                          style={{
                            background:
                              palette.primary,

                            color:
                              isDark
                                ? "#000000"
                                : "#FFFFFF",
                          }}
                        >
                          <Plus
                            size={11}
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

        {/* ====================================================
            CHECKOUT FORM
        ==================================================== */}

        {cart.length > 0 && (
          <div className="border-t p-4">
            <div className="mb-4">
              <p
                className="text-[10px] font-black uppercase tracking-[0.12em]"
                style={{
                  color:
                    palette.muted,
                }}
              >
                Customer Details
              </p>

              <p
                className="mt-1 text-[9px]"
                style={{
                  color:
                    palette.muted,
                }}
              >
                Enter your details to place the order.
              </p>
            </div>

            {/* NAME */}

            <div className="mb-3">
              <label
                htmlFor="order-customer-name"
                className="mb-1.5 block text-[9px] font-bold"
                style={{
                  color:
                    isDark
                      ? palette.text
                      : "#334155",
                }}
              >
                Name
              </label>

              <input
                id="order-customer-name"
                type="text"
                value={customerName}
                onChange={(event) =>
                  setCustomerName(
                    event.target.value,
                  )
                }
                disabled={placingOrder}
                placeholder="Enter your name"
                autoComplete="name"
                maxLength={255}
                className="w-full rounded-xl border px-3 py-3 text-xs outline-none transition focus:ring-2"
                style={{
                  borderColor:
                    palette.border,

                  background:
                    isDark
                      ? "#181C20"
                      : "#FFFFFF",

                  color:
                    isDark
                      ? palette.text
                      : "#0F172A",
                }}
              />
            </div>

            {/* PHONE */}

            <div className="mb-3">
              <label
                htmlFor="order-customer-phone"
                className="mb-1.5 block text-[9px] font-bold"
                style={{
                  color:
                    isDark
                      ? palette.text
                      : "#334155",
                }}
              >
                Mobile Number
              </label>

              <input
                id="order-customer-phone"
                type="tel"
                inputMode="numeric"
                value={customerPhone}
                onChange={(event) =>
                  setCustomerPhone(
                    event.target.value,
                  )
                }
                disabled={placingOrder}
                placeholder="10-digit mobile number"
                autoComplete="tel"
                maxLength={14}
                className="w-full rounded-xl border px-3 py-3 text-xs outline-none transition"
                style={{
                  borderColor:
                    palette.border,

                  background:
                    isDark
                      ? "#181C20"
                      : "#FFFFFF",

                  color:
                    isDark
                      ? palette.text
                      : "#0F172A",
                }}
              />
            </div>

            {/* ADDRESS */}

            <div className="mb-3">
              <label
                htmlFor="order-customer-address"
                className="mb-1.5 block text-[9px] font-bold"
                style={{
                  color:
                    isDark
                      ? palette.text
                      : "#334155",
                }}
              >
                Address{" "}
                <span
                  className="font-normal"
                  style={{
                    color:
                      palette.muted,
                  }}
                >
                  (optional)
                </span>
              </label>

              <textarea
                id="order-customer-address"
                value={customerAddress}
                onChange={(event) =>
                  setCustomerAddress(
                    event.target.value,
                  )
                }
                disabled={placingOrder}
                placeholder="Enter address if required"
                rows={2}
                maxLength={1000}
                className="w-full resize-none rounded-xl border px-3 py-3 text-xs outline-none transition"
                style={{
                  borderColor:
                    palette.border,

                  background:
                    isDark
                      ? "#181C20"
                      : "#FFFFFF",

                  color:
                    isDark
                      ? palette.text
                      : "#0F172A",
                }}
              />
            </div>

            {/* PAYMENT */}

            <div className="mb-4">
              <label
                htmlFor="order-payment-method"
                className="mb-1.5 block text-[9px] font-bold"
                style={{
                  color:
                    isDark
                      ? palette.text
                      : "#334155",
                }}
              >
                Payment Method
              </label>

              <select
                id="order-payment-method"
                value={paymentMethod}
                onChange={(event) =>
                  setPaymentMethod(
                    event.target.value,
                  )
                }
                disabled={placingOrder}
                className="w-full rounded-xl border px-3 py-3 text-xs outline-none"
                style={{
                  borderColor:
                    palette.border,

                  background:
                    isDark
                      ? "#181C20"
                      : "#FFFFFF",

                  color:
                    isDark
                      ? palette.text
                      : "#0F172A",
                }}
              >
                <option value="cod">
                  Cash / Pay at Counter
                </option>

                <option value="upi">
                  UPI
                </option>

                <option value="online">
                  Online Payment
                </option>
              </select>
            </div>

            {/* TABLE INFO */}

            {currentTable && (
              <div
                className="mb-4 rounded-xl border px-3 py-2.5"
                style={{
                  background:
                    `${palette.primary}0D`,

                  borderColor:
                    `${palette.primary}30`,
                }}
              >
                <p
                  className="text-[9px] font-black"
                  style={{
                    color:
                      palette.primary,
                  }}
                >
                  Table
                </p>

                <p
                  className="mt-0.5 text-xs font-black"
                  style={{
                    color:
                      isDark
                        ? palette.text
                        : "#0F172A",
                  }}
                >
                  {currentTable}
                </p>
              </div>
            )}

            {/* ERROR */}

            {orderError && (
              <div
                className="mb-4 rounded-xl border px-3 py-2.5"
                style={{
                  background:
                    "#FEF2F2",

                  borderColor:
                    "#FECACA",

                  color:
                    "#B91C1C",
                }}
              >
                <p className="text-[10px] font-bold leading-relaxed">
                  {orderError}
                </p>
              </div>
            )}

            {/* TOTAL */}

            <div
              className="mb-3 flex items-center justify-between rounded-xl px-3.5 py-3"
              style={{
                background:
                  isDark
                    ? "rgba(255,255,255,0.05)"
                    : "#F8FAFC",
              }}
            >
              <span
                className="text-xs font-bold"
                style={{
                  color:
                    palette.muted,
                }}
              >
                Total
              </span>

              <span
                className="text-lg font-black"
                style={{
                  color:
                    isDark
                      ? palette.text
                      : "#0F172A",
                }}
              >
                ₹
                {Math.round(
                  Number(total || 0),
                ).toLocaleString(
                  "en-IN",
                )}
              </span>
            </div>

            {/* PLACE ORDER */}

            <button
              type="button"
              onClick={
                handlePlaceOrder
              }
              disabled={
                placingOrder ||
                !Array.isArray(
                  cart,
                ) ||
                cart.length === 0
              }
              className="flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-xs font-black transition disabled:cursor-not-allowed disabled:opacity-60"
              style={{
                background:
                  palette.primary,

                color:
                  isDark
                    ? "#000000"
                    : "#FFFFFF",
              }}
            >
              {placingOrder ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Placing Order...
                </>
              ) : (
                <>
                  <ShoppingBag
                    size={15}
                  />
                  Place Order
                </>
              )}
            </button>

            <p
              className="mt-2 text-center text-[8px] leading-relaxed"
              style={{
                color:
                  palette.muted,
              }}
            >
              Your order will be sent directly to the business.
            </p>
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