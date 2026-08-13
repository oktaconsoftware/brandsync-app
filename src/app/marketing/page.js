import { auth } from "@/auth";
import { redirect } from "next/navigation";
import MarketingDashboardClient from "./MarketingDashboardClient";

export const dynamic = "force-dynamic";

export default async function MarketingDashboard() {
  // 1. Authenticate and verify role (allow both marketing and m manager roles)
  const session = await auth();
  
  if (!session) redirect("/auth");
  
  const role = session.user?.role;
  if (role !== "marketing" && role !== "m_manager") {
    redirect("/dashboard");
  }

  // 2. Delegate render to the interactive Client Component
  return (
    <MarketingDashboardClient session={session} />
  );
}