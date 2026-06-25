export default function ProrationMessage({ type, cycleEndsAt }) {
  if (type === "upgrade") {
    return (
      <p className="mt-2 text-xs text-slate-500">
        New plan activates immediately. Billing resets today.
      </p>
    );
  }

  if (type === "downgrade") {
    return (
      <p className="mt-2 text-xs text-slate-500">
        You’ll keep current features until{" "}
        <strong>{new Date(cycleEndsAt).toDateString()}</strong>.
      </p>
    );
  }

  return null;
}
