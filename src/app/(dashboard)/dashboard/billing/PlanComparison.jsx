export default function PlanComparison({ currentPlan, targetPlan }) {
  const FEATURES = {
    basic: { automation: false, analytics: false },
    pro: { automation: true, analytics: true },
    business: { automation: true, analytics: true },
  };

  return (
    <div className="mt-4 text-sm">
      <p className="font-semibold mb-2">
        What changes on {targetPlan}?
      </p>

      <ul className="space-y-1">
        <li>
          Automation:{" "}
          {FEATURES[currentPlan].automation ? "✓" : "🔒"} →{" "}
          {FEATURES[targetPlan].automation ? "✓" : "🔒"}
        </li>
        <li>
          Analytics:{" "}
          {FEATURES[currentPlan].analytics ? "✓" : "🔒"} →{" "}
          {FEATURES[targetPlan].analytics ? "✓" : "🔒"}
        </li>
      </ul>
    </div>
  );
}
