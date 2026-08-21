import { auth } from "@/auth";
import { redirect } from "next/navigation";
import SupportDashboardClient from "./SupportDashboardClient";

export default async function SupportDashboardPage() {
  const session = await auth();

  // 1. If not logged in, redirect to auth
  if (!session) {
    redirect("/auth");
  }

  const role = session.user?.role;
  const onboarded = session.user?.onboarded;
  const adminRole = process.env.NEXT_PUBLIC_ADMIN_ROLE || "admin";

  // 2. If the user has the Support role, render the dashboard client component
  if (role === "support") {
    return <SupportDashboardClient />;
  }

  // 3. Otherwise, redirect based on their role/state
  if (role === adminRole || role === "admin") {
    redirect("/admin");
  } 
  
  if (role === "marketing" || role === "m_manager") {
    redirect("/marketing");
  } 
  
  if (!onboarded) {
    redirect("/onboarding");
  } 

  // Normal user dashboard fallback
  redirect("/dashboard");
}