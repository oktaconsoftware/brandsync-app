import { PLANS } from "./pricing";

export function calculateProration({
  currentPlan,
  targetPlan,
  cycleEndsAt,
}) {
  if (!cycleEndsAt) return null;

  const now = new Date();
  const end = new Date(cycleEndsAt);

  const total = 30 * 24 * 60 * 60 * 1000;
  const remaining = Math.max(end - now, 0);

  const diff =
    PLANS[targetPlan].price - PLANS[currentPlan].price;

  if (diff <= 0) {
    return { type: "downgrade" };
  }

  const amount = Math.round((remaining / total) * diff);

  return {
    type: "upgrade",
    amount,
  };
}
