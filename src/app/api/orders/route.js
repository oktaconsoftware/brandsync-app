import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { db } from "@/db";

import {
  businesses,
  digitalMenuOrders,
  digitalMenuOrderItems,
  digitalMenuTables,
  menus,
} from "@/db/schema";

import {
  and,
  asc,
  desc,
  eq,
  inArray,
} from "drizzle-orm";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* ============================================================
   HELPERS
============================================================ */

function cleanString(value) {
  return String(value ?? "").trim();
}

function toSafeInteger(value) {
  const number = Number(value);

  return Number.isSafeInteger(number)
    ? number
    : null;
}

function moneyToInteger(value) {
  const number = Number(value ?? 0);

  if (!Number.isFinite(number)) {
    return 0;
  }

  return Math.round(number);
}

function normalizeStatus(value) {
  return String(value || "pending")
    .trim()
    .toLowerCase();
}

function normalizeOrderType(value) {
  const type = String(
    value || "dine_in",
  )
    .trim()
    .toLowerCase();

  if (
    type === "takeaway" ||
    type === "take_away"
  ) {
    return "takeaway";
  }

  if (
    type === "delivery"
  ) {
    return "delivery";
  }

  return "dine_in";
}

function normalizePaymentMethod(value) {
  const method = String(
    value || "cod",
  )
    .trim()
    .toLowerCase();

  if (!method) {
    return "cod";
  }

  return method;
}

function generateOrderNumber() {
  const timestamp =
    Date.now();

  const random = Math.floor(
    1000 +
      Math.random() *
        9000,
  );

  return `ORD-${timestamp}-${random}`;
}

function getLogicalKey(
  menuId,
  submenuId,
) {
  return `${Number(menuId)}:${Number(
    submenuId,
  )}`;
}

function getNameKey(value) {
  return cleanString(value)
    .toLowerCase();
}

/* ============================================================
   BUILD POSITIONAL MAP

   Frontend fallback:

   Category 1 / Item 1
   Category 1 / Item 2
   Category 2 / Item 1
============================================================ */

function buildPositionalMenuMap(
  menuRows,
) {
  const result = new Map();

  const groups = new Map();

  for (const row of menuRows) {
    const groupKey =
      cleanString(
        row.menuName,
      ).toLowerCase() ||
      `__group_${row.id}`;

    if (!groups.has(groupKey)) {
      groups.set(groupKey, {
        firstId: Number(row.id),
        rows: [],
      });
    }

    groups
      .get(groupKey)
      .rows.push(row);
  }

  const orderedGroups =
    Array.from(
      groups.values(),
    ).sort(
      (a, b) =>
        a.firstId -
        b.firstId,
    );

  orderedGroups.forEach(
    (group, categoryIndex) => {
      group.rows
        .sort(
          (a, b) =>
            Number(a.id) -
            Number(b.id),
        )
        .forEach(
          (
            row,
            itemIndex,
          ) => {
            const key =
              `${categoryIndex + 1}:${itemIndex + 1}`;

            result.set(
              key,
              row,
            );
          },
        );
    },
  );

  return result;
}

/* ============================================================
   GET
   BUSINESS OWNER ORDERS
============================================================ */

export async function GET() {
  try {
    const session =
      await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Unauthorized.",
        },
        {
          status: 401,
        },
      );
    }

    /* --------------------------------------------------------
       FIND BUSINESS
    -------------------------------------------------------- */

    const [business] =
      await db
        .select({
          id: businesses.id,
          businessName:
            businesses.businessName,
          logoUrl:
            businesses.logoUrl,
        })
        .from(businesses)
        .where(
          eq(
            businesses.userId,
            session.user.id,
          ),
        )
        .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Business not found.",
        },
        {
          status: 404,
        },
      );
    }

    /* --------------------------------------------------------
       LOAD DIGITAL MENU ORDERS
    -------------------------------------------------------- */

    const orders =
      await db
        .select()
        .from(
          digitalMenuOrders,
        )
        .where(
          eq(
            digitalMenuOrders.businessId,
            business.id,
          ),
        )
        .orderBy(
          desc(
            digitalMenuOrders.createdAt,
          ),
        );

    /* --------------------------------------------------------
       LOAD ITEMS
    -------------------------------------------------------- */

    const orderIds =
      orders
        .map((order) =>
          Number(order.id),
        )
        .filter((id) =>
          Number.isSafeInteger(
            id,
          ),
        );

    let orderItems = [];

    if (orderIds.length > 0) {
      orderItems =
        await db
          .select()
          .from(
            digitalMenuOrderItems,
          )
          .where(
            inArray(
              digitalMenuOrderItems.orderId,
              orderIds,
            ),
          );
    }

    /* --------------------------------------------------------
       GROUP ITEMS
    -------------------------------------------------------- */

    const itemsByOrder =
      new Map();

    for (const item of orderItems) {
      const orderId =
        Number(
          item.orderId,
        );

      if (
        !itemsByOrder.has(
          orderId,
        )
      ) {
        itemsByOrder.set(
          orderId,
          [],
        );
      }

      itemsByOrder
        .get(orderId)
        .push({
          id: item.id,

          productId:
            item.menuItemId,

          menuItemId:
            item.menuItemId,

          productName:
            item.itemName,

          itemName:
            item.itemName,

          quantity:
            Number(
              item.quantity ?? 0,
            ),

          price:
            Number(
              item.price ?? 0,
            ),

          total:
            Number(
              item.total ?? 0,
            ),

          notes:
            item.notes || "",
        });
    }

    /* --------------------------------------------------------
       RESPONSE
    -------------------------------------------------------- */

    return NextResponse.json(
      {
        success: true,

        business: {
          id:
            business.id,

          businessName:
            business.businessName ||
            "",

          logoUrl:
            business.logoUrl ||
            "",
        },

        count:
          orders.length,

        orders:
          orders.map(
            (order) => ({
              id:
                order.id,

              orderNumber:
                order.orderNumber,

              businessId:
                order.businessId,

              tableId:
                order.tableId,

              tableNumber:
                order.tableNumber,

              orderType:
                order.orderType,

              customerName:
                order.customerName,

              customerPhone:
                order.customerPhone,

              customerAddress:
                cleanString(
                  String(
                    order.notes ||
                      "",
                  ).match(
                    /Address:\s*([\s\S]*?)(?:\n|$)/i,
                  )?.[1] || "",
                ),

              status:
                order.status,

              paymentStatus:
                order.paymentStatus,

              paymentMethod:
                order.paymentMethod,

              subtotal:
                Number(
                  order.subtotal ??
                    0,
                ),

              tax:
                Number(
                  order.tax ?? 0,
                ),

              discount:
                Number(
                  order.discount ??
                    0,
                ),

              total:
                Number(
                  order.total ?? 0,
                ),

              notes:
                order.notes ||
                "",

              createdAt:
                order.createdAt
                  ?.toISOString?.() ||
                null,

              updatedAt:
                order.updatedAt
                  ?.toISOString?.() ||
                null,

              items:
                itemsByOrder.get(
                  Number(
                    order.id,
                  ),
                ) || [],
            }),
          ),
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error(
      "GET /api/orders ERROR:",
      error,
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Failed to load orders.",
      },
      {
        status: 500,
      },
    );
  }
}

/* ============================================================
   POST
   CUSTOMER CREATES DIGITAL MENU ORDER
============================================================ */

export async function POST(
  request,
) {
  try {
    const body =
      await request.json();

    /* --------------------------------------------------------
       BASIC INPUT
    -------------------------------------------------------- */

    const slug =
      cleanString(
        body?.slug ||
          body?.businessSlug,
      );

    const customerName =
      cleanString(
        body?.customerName,
      );

    const customerPhone =
      cleanString(
        body?.customerPhone,
      );

    const customerAddress =
      cleanString(
        body?.customerAddress,
      );

    const notes =
      cleanString(
        body?.notes,
      );

    const orderType =
      normalizeOrderType(
        body?.orderType,
      );

    const paymentMethod =
      normalizePaymentMethod(
        body?.paymentMethod,
      );

    const tableNumber =
      toSafeInteger(
        body?.tableNumber,
      );

    const items =
      Array.isArray(
        body?.items,
      )
        ? body.items
        : [];

    /* --------------------------------------------------------
       VALIDATION
    -------------------------------------------------------- */

    if (!slug) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Business slug is required.",
        },
        {
          status: 400,
        },
      );
    }

    if (!customerName) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Customer name is required.",
        },
        {
          status: 400,
        },
      );
    }

    if (!customerPhone) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Customer phone is required.",
        },
        {
          status: 400,
        },
      );
    }

    if (items.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Order must contain at least one item.",
        },
        {
          status: 400,
        },
      );
    }

    /* --------------------------------------------------------
       FIND BUSINESS BY SLUG
    -------------------------------------------------------- */

    const [business] =
      await db
        .select({
          id: businesses.id,
          businessName:
            businesses.businessName,
          slug:
            businesses.slug,
        })
        .from(businesses)
        .where(
          eq(
            businesses.slug,
            slug,
          ),
        )
        .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Business menu not found.",
        },
        {
          status: 404,
        },
      );
    }

    /* --------------------------------------------------------
       LOAD REAL DATABASE MENU ITEMS

       PRICE ALWAYS COMES FROM DATABASE.
    -------------------------------------------------------- */

    const menuRows =
      await db
        .select({
          id: menus.id,

          menuId:
            menus.menuId,

          submenuId:
            menus.submenuId,

          menuName:
            menus.menuName,

          submenuName:
            menus.submenuName,

          price:
            menus.price,

          isAvailable:
            menus.isAvailable,

          isActive:
            menus.isActive,
        })
        .from(menus)
        .where(
          and(
            eq(
              menus.businessId,
              business.id,
            ),
            eq(
              menus.isActive,
              true,
            ),
          ),
        )
        .orderBy(
          asc(menus.id),
        );

    if (menuRows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error:
            "This business has no active menu items.",
        },
        {
          status: 400,
        },
      );
    }

    /* --------------------------------------------------------
       LOOKUP MAPS
    -------------------------------------------------------- */

    const menuByDatabaseId =
      new Map();

    const menuByLogicalKey =
      new Map();

    const menuByName =
      new Map();

    for (const row of menuRows) {
      menuByDatabaseId.set(
        Number(row.id),
        row,
      );

      if (
        row.menuId !== null &&
        row.menuId !== undefined &&
        row.submenuId !== null &&
        row.submenuId !== undefined
      ) {
        menuByLogicalKey.set(
          getLogicalKey(
            row.menuId,
            row.submenuId,
          ),
          row,
        );
      }

      const nameKey =
        getNameKey(
          row.submenuName ||
            row.menuName,
        );

      if (nameKey) {
        const existing =
          menuByName.get(
            nameKey,
          ) || [];

        existing.push(row);

        menuByName.set(
          nameKey,
          existing,
        );
      }
    }

    const positionalMenuMap =
      buildPositionalMenuMap(
        menuRows,
      );

    /* --------------------------------------------------------
       VERIFY + PRICE EVERY ITEM
    -------------------------------------------------------- */

    const verifiedItems =
      [];

    for (
      let index = 0;
      index < items.length;
      index += 1
    ) {
      const requested =
        items[index] || {};

      const quantity =
        toSafeInteger(
          requested.quantity,
        );

      if (
        !quantity ||
        quantity <= 0
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              `Invalid quantity for item ${index + 1}.`,
          },
          {
            status: 400,
          },
        );
      }

      if (
        quantity > 1000
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Maximum quantity per item is 1000.",
          },
          {
            status: 400,
          },
        );
      }

      const itemId =
        toSafeInteger(
          requested.menuItemId ??
            requested.itemId ??
            requested.id,
        );

      const menuId =
        toSafeInteger(
          requested.menuId,
        );

      const submenuId =
        toSafeInteger(
          requested.submenuId,
        );

      const productName =
        cleanString(
          requested.productName ||
            requested.itemName ||
            requested.name,
        );

      let dbMenuItem =
        null;

      /* ======================================================
         LOOKUP 1
         REAL DATABASE ID
      ====================================================== */

      if (
        itemId !== null
      ) {
        dbMenuItem =
          menuByDatabaseId.get(
            itemId,
          ) || null;
      }

      /* ======================================================
         LOOKUP 2
         menuId + submenuId
      ====================================================== */

      if (
        !dbMenuItem &&
        menuId !== null &&
        submenuId !== null
      ) {
        dbMenuItem =
          menuByLogicalKey.get(
            getLogicalKey(
              menuId,
              submenuId,
            ),
          ) || null;
      }

      /* ======================================================
         LOOKUP 3
         FRONTEND POSITIONAL FALLBACK
      ====================================================== */

      if (
        !dbMenuItem &&
        menuId !== null &&
        submenuId !== null
      ) {
        dbMenuItem =
          positionalMenuMap.get(
            getLogicalKey(
              menuId,
              submenuId,
            ),
          ) || null;
      }

      /* ======================================================
         LOOKUP 4
         UNIQUE ITEM NAME
      ====================================================== */

      if (
        !dbMenuItem &&
        productName
      ) {
        const matchingRows =
          menuByName.get(
            getNameKey(
              productName,
            ),
          ) || [];

        if (
          matchingRows.length ===
          1
        ) {
          dbMenuItem =
            matchingRows[0];
        }
      }

      if (!dbMenuItem) {
        const reference =
          itemId !== null
            ? `ID ${itemId}`
            : menuId !== null &&
                submenuId !==
                  null
              ? `${menuId}/${submenuId}`
              : productName ||
                `item ${index + 1}`;

        return NextResponse.json(
          {
            success: false,
            error:
              `Menu item ${reference} was not found for this business.`,
          },
          {
            status: 400,
          },
        );
      }

      /* ------------------------------------------------------
         AVAILABILITY
      ------------------------------------------------------ */

      if (
        dbMenuItem.isActive ===
        false
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              `${
                dbMenuItem.submenuName ||
                "Selected item"
              } is inactive.`,
          },
          {
            status: 400,
          },
        );
      }

      if (
        dbMenuItem.isAvailable ===
        false
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              `${
                dbMenuItem.submenuName ||
                "Selected item"
              } is currently unavailable.`,
          },
          {
            status: 400,
          },
        );
      }

      /* ------------------------------------------------------
         REAL SERVER PRICE
      ------------------------------------------------------ */

      const unitPrice =
        moneyToInteger(
          dbMenuItem.price,
        );

      if (
        unitPrice < 0
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Invalid menu item price.",
          },
          {
            status: 400,
          },
        );
      }

      const itemTotal =
        unitPrice *
        quantity;

      verifiedItems.push({
        menuItemId:
          Number(
            dbMenuItem.id,
          ),

        itemName:
          dbMenuItem.submenuName ||
          dbMenuItem.menuName ||
          "Menu Item",

        quantity,

        price:
          unitPrice,

        total:
          itemTotal,

        notes:
          cleanString(
            requested.notes,
          ),
      });
    }

    /* --------------------------------------------------------
       SERVER CALCULATED TOTAL
    -------------------------------------------------------- */

    const subtotal =
      verifiedItems.reduce(
        (sum, item) =>
          sum + item.total,
        0,
      );

    const tax = 0;
    const discount = 0;
    const total =
      subtotal +
      tax -
      discount;

    if (
      subtotal < 0 ||
      total < 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid order total.",
        },
        {
          status: 400,
        },
      );
    }

    /* --------------------------------------------------------
       TABLE LOOKUP
    -------------------------------------------------------- */

    let tableId = null;

    if (
      orderType ===
        "dine_in" &&
      tableNumber !==
        null &&
      tableNumber > 0
    ) {
      const [table] =
        await db
          .select({
            id:
              digitalMenuTables.id,
          })
          .from(
            digitalMenuTables,
          )
          .where(
            and(
              eq(
                digitalMenuTables.businessId,
                business.id,
              ),
              eq(
                digitalMenuTables.tableNumber,
                tableNumber,
              ),
              eq(
                digitalMenuTables.isActive,
                true,
              ),
            ),
          )
          .limit(1);

      if (table) {
        tableId =
          table.id;
      }
    }

    /* --------------------------------------------------------
       NOTES
    -------------------------------------------------------- */

    const combinedNotes =
      [
        customerAddress
          ? `Address: ${customerAddress}`
          : "",

        notes,
      ]
        .filter(Boolean)
        .join("\n");

    /* --------------------------------------------------------
       CREATE ORDER + ITEMS
    -------------------------------------------------------- */

    const result =
      await db.transaction(
        async (tx) => {
          let createdOrder =
            null;

          for (
            let attempt = 0;
            attempt < 5;
            attempt += 1
          ) {
            const orderNumber =
              generateOrderNumber();

            try {
              const [
                insertedOrder,
              ] =
                await tx
                  .insert(
                    digitalMenuOrders,
                  )
                  .values({
                    businessId:
                      business.id,

                    tableId,

                    tableNumber:
                      orderType ===
                        "dine_in"
                        ? tableNumber
                        : null,

                    orderNumber,

                    orderType,

                    customerName,

                    customerPhone,

                    status:
                      "pending",

                    paymentStatus:
                      "pending",

                    paymentMethod,

                    subtotal,

                    tax,

                    discount,

                    total,

                    notes:
                      combinedNotes ||
                      null,
                  })
                  .returning();

              createdOrder =
                insertedOrder;

              break;
            } catch (
              insertError
            ) {
              const message =
                String(
                  insertError?.message ||
                    "",
                ).toLowerCase();

              const uniqueError =
                message.includes(
                  "unique",
                ) ||
                message.includes(
                  "duplicate",
                );

              if (
                !uniqueError ||
                attempt ===
                  4
              ) {
                throw insertError;
              }
            }
          }

          if (!createdOrder) {
            throw new Error(
              "Unable to generate a unique order number.",
            );
          }

          const itemValues =
            verifiedItems.map(
              (item) => ({
                orderId:
                  createdOrder.id,

                menuItemId:
                  item.menuItemId,

                itemName:
                  item.itemName,

                quantity:
                  item.quantity,

                price:
                  item.price,

                total:
                  item.total,

                notes:
                  item.notes ||
                  null,
              }),
            );

          const insertedItems =
            await tx
              .insert(
                digitalMenuOrderItems,
              )
              .values(
                itemValues,
              )
              .returning();

          return {
            order:
              createdOrder,

            items:
              insertedItems,
          };
        },
      );

    /* --------------------------------------------------------
       RESPONSE
    -------------------------------------------------------- */

    return NextResponse.json(
      {
        success: true,

        message:
          "Order placed successfully.",

        order: {
          id:
            result.order.id,

          orderNumber:
            result.order
              .orderNumber,

          businessId:
            result.order
              .businessId,

          tableId:
            result.order
              .tableId,

          tableNumber:
            result.order
              .tableNumber,

          orderType:
            result.order
              .orderType,

          customerName:
            result.order
              .customerName,

          customerPhone:
            result.order
              .customerPhone,

          status:
            result.order
              .status,

          paymentStatus:
            result.order
              .paymentStatus,

          paymentMethod:
            result.order
              .paymentMethod,

          subtotal:
            Number(
              result.order
                .subtotal ?? 0,
            ),

          tax:
            Number(
              result.order
                .tax ?? 0,
            ),

          discount:
            Number(
              result.order
                .discount ?? 0,
            ),

          total:
            Number(
              result.order
                .total ?? 0,
            ),

          notes:
            result.order
              .notes || "",

          createdAt:
            result.order
              .createdAt
              ?.toISOString?.() ||
            null,
        },

        items:
          result.items.map(
            (item) => ({
              id:
                item.id,

              menuItemId:
                item.menuItemId,

              itemName:
                item.itemName,

              quantity:
                Number(
                  item.quantity ??
                    0,
                ),

              price:
                Number(
                  item.price ??
                    0,
                ),

              total:
                Number(
                  item.total ??
                    0,
                ),
            }),
          ),
      },
      {
        status: 201,
      },
    );
  } catch (error) {
    console.error(
      "POST /api/orders ERROR:",
      error,
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Failed to place order.",
      },
      {
        status: 500,
      },
    );
  }
}

/* ============================================================
   PATCH
   UPDATE ORDER STATUS
============================================================ */

export async function PATCH(request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized.",
        },
        {
          status: 401,
        },
      );
    }

    const body = await request.json();

    const orderId = toSafeInteger(
      body?.orderId ?? body?.id,
    );

    const nextStatus = normalizeStatus(
      body?.status,
    );

    if (
      orderId === null ||
      orderId <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid order ID.",
        },
        {
          status: 400,
        },
      );
    }

    const allowedStatuses = new Set([
      "pending",
      "accepted",
      "preparing",
      "ready",
      "completed",
    ]);

    if (
      !allowedStatuses.has(
        nextStatus,
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid order status.",
        },
        {
          status: 400,
        },
      );
    }

    /* ========================================================
       FIND OWNER BUSINESS
    ======================================================== */

    const [business] =
      await db
        .select({
          id: businesses.id,
        })
        .from(businesses)
        .where(
          eq(
            businesses.userId,
            session.user.id,
          ),
        )
        .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          success: false,
          error: "Business not found.",
        },
        {
          status: 404,
        },
      );
    }

    /* ========================================================
       COMPLETE ORDER
       
       When status becomes "completed":
       DELETE ORDER ITEMS
       DELETE ORDER
    ======================================================== */

    if (
      nextStatus === "completed"
    ) {
      const deletedOrder =
        await db.transaction(
          async (tx) => {
            /* ----------------------------------------------
               FIRST DELETE ORDER ITEMS
            ---------------------------------------------- */

            await tx
              .delete(
                digitalMenuOrderItems,
              )
              .where(
                eq(
                  digitalMenuOrderItems.orderId,
                  orderId,
                ),
              );

            /* ----------------------------------------------
               THEN DELETE ORDER
            ---------------------------------------------- */

            const deleted =
              await tx
                .delete(
                  digitalMenuOrders,
                )
                .where(
                  and(
                    eq(
                      digitalMenuOrders.id,
                      orderId,
                    ),
                    eq(
                      digitalMenuOrders.businessId,
                      business.id,
                    ),
                  ),
                )
                .returning({
                  id:
                    digitalMenuOrders.id,

                  orderNumber:
                    digitalMenuOrders.orderNumber,
                });

            return (
              deleted[0] || null
            );
          },
        );

      if (!deletedOrder) {
        return NextResponse.json(
          {
            success: false,
            error: "Order not found.",
          },
          {
            status: 404,
          },
        );
      }

      return NextResponse.json(
        {
          success: true,

          completed: true,

          deleted: true,

          message:
            "Order completed and permanently deleted.",

          order: {
            id:
              deletedOrder.id,

            orderNumber:
              deletedOrder.orderNumber,

            status:
              "completed",
          },
        },
        {
          status: 200,
        },
      );
    }

    /* ========================================================
       NORMAL STATUS UPDATE
       
       pending → accepted
       accepted → preparing
       preparing → ready
    ======================================================== */

    const [
      updatedOrder,
    ] = await db
      .update(
        digitalMenuOrders,
      )
      .set({
        status:
          nextStatus,

        updatedAt:
          new Date(),
      })
      .where(
        and(
          eq(
            digitalMenuOrders.id,
            orderId,
          ),
          eq(
            digitalMenuOrders.businessId,
            business.id,
          ),
        ),
      )
      .returning({
        id:
          digitalMenuOrders.id,

        orderNumber:
          digitalMenuOrders.orderNumber,

        status:
          digitalMenuOrders.status,

        updatedAt:
          digitalMenuOrders.updatedAt,
      });

    if (!updatedOrder) {
      return NextResponse.json(
        {
          success: false,
          error: "Order not found.",
        },
        {
          status: 404,
        },
      );
    }

    return NextResponse.json(
      {
        success: true,

        completed: false,

        deleted: false,

        message:
          "Order status updated.",

        order: {
          id:
            updatedOrder.id,

          orderNumber:
            updatedOrder.orderNumber,

          status:
            updatedOrder.status,

          updatedAt:
            updatedOrder.updatedAt
              ?.toISOString?.() ||
            null,
        },
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error(
      "PATCH /api/orders ERROR:",
      error,
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Failed to update order.",
      },
      {
        status: 500,
      },
    );
  }
}

/* ============================================================
   DELETE
   CANCEL = HARD DELETE

   We explicitly delete order items first, then order.
============================================================ */

export async function DELETE(
  request,
) {
  try {
    const session =
      await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Unauthorized.",
        },
        {
          status: 401,
        },
      );
    }

    const url =
      new URL(
        request.url,
      );

    const orderId =
      toSafeInteger(
        url.searchParams.get(
          "id",
        ),
      );

    if (
      orderId === null ||
      orderId <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid order ID.",
        },
        {
          status: 400,
        },
      );
    }

    const [business] =
      await db
        .select({
          id: businesses.id,
        })
        .from(businesses)
        .where(
          eq(
            businesses.userId,
            session.user.id,
          ),
        )
        .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Business not found.",
        },
        {
          status: 404,
        },
      );
    }

    const result =
      await db.transaction(
        async (tx) => {
          /* ----------------------------------------------
             DELETE CHILD ITEMS
          ---------------------------------------------- */

          await tx
            .delete(
              digitalMenuOrderItems,
            )
            .where(
              eq(
                digitalMenuOrderItems.orderId,
                orderId,
              ),
            );

          /* ----------------------------------------------
             DELETE ORDER
          ---------------------------------------------- */

          const deleted =
            await tx
              .delete(
                digitalMenuOrders,
              )
              .where(
                and(
                  eq(
                    digitalMenuOrders.id,
                    orderId,
                  ),
                  eq(
                    digitalMenuOrders.businessId,
                    business.id,
                  ),
                ),
              )
              .returning({
                id:
                  digitalMenuOrders.id,

                orderNumber:
                  digitalMenuOrders.orderNumber,
              });

          return deleted[0] ||
            null;
        },
      );

    if (!result) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Order not found.",
        },
        {
          status: 404,
        },
      );
    }

    return NextResponse.json(
      {
        success: true,

        message:
          "Order cancelled and permanently deleted.",

        deletedOrder: result,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error(
      "DELETE /api/orders ERROR:",
      error,
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Failed to delete order.",
      },
      {
        status: 500,
      },
    );
  }
}