import NextAuth from "next-auth";

const { auth } = NextAuth({
  providers: [], 
  secret: process.env.AUTH_SECRET,
});

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const userPlan = req.auth?.user?.plan; 
  const userRole = req.auth?.user?.role;
  const { nextUrl } = req;

  const isAuthPage = nextUrl.pathname === "/auth";
  const isPlansPage = nextUrl.pathname === "/plans";
  
  // Flag detection
  const hasResetFlag = nextUrl.searchParams.get("reset") === "true";
  const hasRefreshFlag = nextUrl.searchParams.get("refresh");

  // 🔥 1. ABSOLUTE BYPASS
  if (nextUrl.pathname.startsWith("/upgrade") || nextUrl.pathname.startsWith("/pricing") || nextUrl.pathname.startsWith("/plans")) {
    console.log(`[Middleware] ✅ Allowing access to ${nextUrl.pathname}`);
    return null; 
  }

  // 1. If logged in and trying to access /auth 
  if (isLoggedIn && isAuthPage) {
    // If resetting, allow them to see the auth page to change account
    if (hasResetFlag) return null; 
    
    // If they have a plan and NO reset flag, force them forward
    if (userPlan) return Response.redirect(new URL("/onboarding", nextUrl));
    
    // Otherwise, send to plans
    return Response.redirect(new URL("/plans", nextUrl));
  }

 
// 2. Logic for /plans page
  if (isLoggedIn && isPlansPage) {
    // If the URL has ?refresh=... we ALLOW the user to stay here 
    // even if the cookie/session still thinks they have a plan.
    if (nextUrl.searchParams.get("refresh")) {
      return null; // Stay on plans page
    }

    // If NO refresh flag and they have a plan, push them forward
    if (userPlan) {
      return Response.redirect(new URL("/onboarding", nextUrl));
    }
    return null; 
  }

  if (nextUrl.pathname.startsWith("/marketing")) {
    if (!isLoggedIn) return Response.redirect(new URL("/auth", nextUrl));
    if (userRole === "m_executive") return Response.redirect(new URL("/unauthorized", nextUrl));
    return null;
  }

  // 3. Protect routes
  const isProtected = ["/dashboard", "/onboarding", "/checkout", "/admin", "/marketing"].some(path => 
    nextUrl.pathname.startsWith(path)
  );

  if (isProtected && !isLoggedIn) {
    return Response.redirect(new URL("/auth", nextUrl));
  }

  return null;
});

export const config = {
  // Protects the dashboard, but explicitly ALLOWS /onboarding and /auth
  matcher: ["/dashboard/:path*", "/admin/:path*","/marketing/:path*", "/api/protected/:path*"],
};