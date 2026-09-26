"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronUp,
  Clock3,
  Copy,
  DollarSign,
  Edit3,
  Eye,
  Gift,
  GripVertical,
  Info,
  Package,
  Plus,
  Save,
  Sparkles,
  Star,
  Trash2,
  TrendingUp,
  X,
} from "lucide-react";

/*
|--------------------------------------------------------------------------
| MENU COMBO BUILDER
|--------------------------------------------------------------------------
|
| Expected combo object:
|
| {
|   id: "combo-1",
|   name: "Breakfast Combo",
|   description: "Dosa + coffee + vada",
|   imageUrl: "",
|
|   items: [
|     {
|       itemId: "1-1",
|       menuId: 1,
|       submenuId: 1,
|       name: "Masala Dosa",
|       quantity: 1,
|       price: 120,
|       costPrice: 45
|     }
|   ],
|
|   regularPrice: 240,
|   comboPrice: 199,
|
|   isActive: true,
|   isFeatured: true,
|
|   validFrom: "",
|   validUntil: "",
|
|   startTime: "",
|   endTime: "",
|
|   maxOrdersPerDay: "",
|
|   badge: "Best Value",
|   sortOrder: 0
| }
|
|--------------------------------------------------------------------------
| PROPS
|--------------------------------------------------------------------------
|
| categories:
| [
|   {
|     menuId: 1,
|     menuName: "Breakfast",
|     items: [...]
|   }
| ]
|
| flatItems:
| [
|   {
|     menuId,
|     submenuId,
|     submenuName,
|     price,
|     costPrice,
|     packagingCost,
|     imageUrl,
|     isAvailable,
|     isActive
|   }
| ]
|
| combos:
| array of combo objects
|
| onUpdateCombos(nextCombos)
|
|--------------------------------------------------------------------------
*/

function number(value) {
  const parsed = Number.parseFloat(value);

  return Number.isFinite(parsed)
    ? parsed
    : 0;
}

function currency(value) {
  return `₹${Math.round(
    number(value),
  ).toLocaleString("en-IN")}`;
}

function createComboId() {
  return `combo-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

function createCombo() {
  return {
    id: createComboId(),

    name: "",
    description: "",
    imageUrl: "",

    items: [],

    regularPrice: "",
    comboPrice: "",

    isActive: true,
    isFeatured: false,

    badge: "",

    validFrom: "",
    validUntil: "",

    startTime: "",
    endTime: "",

    maxOrdersPerDay: "",

    sortOrder: 0,
  };
}

function getItemId(item) {
  return `${item?.menuId ?? ""}-${item?.submenuId ?? ""}`;
}

function calculateCombo(combo) {
  const items = Array.isArray(combo?.items)
    ? combo.items
    : [];

  let regularPrice = 0;
  let totalCost = 0;

  items.forEach((item) => {
    const quantity = Math.max(
      1,
      number(item.quantity),
    );

    regularPrice +=
      number(item.price) * quantity;

    totalCost +=
      number(item.costPrice) * quantity;
  });

  /*
   * Use manually entered regularPrice when it
   * exists; otherwise calculate it from items.
   */
  const displayedRegularPrice =