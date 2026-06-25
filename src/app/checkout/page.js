export const dynamic = "force-dynamic";

import CheckoutClient from "./CheckoutClient";

export default async function Checkout({ searchParams }) {
  const params = await searchParams;
  const plan = params.plan;

  if (!plan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Invalid checkout session
      </div>
    );
  }

  return <CheckoutClient plan={plan} />;
}
