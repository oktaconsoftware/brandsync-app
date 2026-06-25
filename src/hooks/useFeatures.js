"use client";

import { PLAN_FEATURES } from "@/lib/plans";

export function useFeatures(userPlan) {
  if (!userPlan || !PLAN_FEATURES[userPlan]) {
    return PLAN_FEATURES.basic; // safe fallback
  }

  return PLAN_FEATURES[userPlan];
}
