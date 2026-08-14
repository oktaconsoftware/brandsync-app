import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { Loader2 } from "lucide-react";

export default async function GatewayPage() {
  // 1. Fetch the user session (This contains the fresh DB data from auth.js)
  const session = await auth();
  
  // If they aren't logged in somehow, kick them back to auth
  if (!session) {
    redirect("/auth");
  }

  const role = session.user?.role;
  const onboarded = session.user?.onboarded;
  const adminRole = process.env.NEXT_PUBLIC_ADMIN_ROLE || "admin";

  // 2. 🚀 SMART DATABASE ROUTING
  if (role === adminRole || role === "admin") {
    // Admins go directly to admin panel
    redirect("/admin");
  } 
  else if (role === "marketing" || role === "m_manager") {
    // Marketers and managers go to marketing hub
    redirect("/marketing");
  } 
  else if (role === "support") {
    redirect("/support");
  }
  else if (!onboarded) {
    // If they logged in with Google but HAVEN'T attached a business yet
    redirect("/onboarding");
  } 
  else {
    // They are a normal user AND their business is attached!
    redirect("/dashboard");
  }

  // Fallback UI (Users usually won't see this because the redirect is instant)
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#f8fafc]">
      <Loader2 className="animate-spin text-blue-600 mb-4" size={40} />
      <p className="text-slate-600 font-medium font-sans">Verifying your account details...</p>
    </div>
  );
}