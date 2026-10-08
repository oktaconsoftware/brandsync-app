
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { Loader2 } from "lucide-react";

export default async function GatewayPage() {
  const session = await auth();

  /*
   * No authenticated session
   */
  if (!session?.user?.id) {
    redirect("/auth");
  }

  const role = String(
    session.user?.role || ""
  )
    .trim()
    .toLowerCase();

  const onboarded =
    Boolean(session.user?.onboarded);

  const adminRole = String(
    process.env.NEXT_PUBLIC_ADMIN_ROLE ||
      "admin"
  )
    .trim()
    .toLowerCase();

  /*
   * Debug
   */
  console.log("🔐 GATEWAY ROUTING:", {
    userId: session.user?.id,
    email: session.user?.email,
    role,
    onboarded,
  });

  /*
   * =====================================================
   * ADMIN
   * =====================================================
   */
  if (
    role === "admin" ||
    role === adminRole
  ) {
    redirect("/admin");
  }

  /*
   * =====================================================
   * MARKETING DIRECTOR
   * =====================================================
   */
  if (
    role === "marketing" ||
    role === "mdirector" ||
    role === "m_manager"
  ) {
    /*
     * Marketing accounts never go through
     * owner onboarding.
     */
    redirect("/marketing");
  }

  /*
   * =====================================================
   * SUPPORT
   * =====================================================
   */
  if (role === "support") {
    redirect("/support");
  }

  /*
   * =====================================================
   * OWNER
   * =====================================================
   *
   * Only business owners are checked for onboarding.
   */
  if (role === "owner") {
    if (!onboarded) {
      redirect("/onboarding");
    }

    redirect("/dashboard");
  }

  /*
   * =====================================================
   * UNKNOWN ROLE
   * =====================================================
   *
   * Do NOT silently send unknown users to dashboard.
   */
  console.error(
    "❌ UNKNOWN_GATEWAY_ROLE:",
    {
      userId: session.user?.id,
      email: session.user?.email,
      role,
      onboarded,
    }
  );

  redirect("/auth");
  
  /*
   * Fallback UI is practically unreachable because
   * every valid branch redirects.
   */
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-[#f8fafc]">
      <Loader2
        className="mb-4 animate-spin text-blue-600"
        size={40}
      />
      <p className="font-sans text-slate-600">
        Verifying your account details...
      </p>
    </div>
  );
}