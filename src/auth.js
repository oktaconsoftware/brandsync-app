// import NextAuth from "next-auth";
// import Google from "next-auth/providers/google";
// import { DrizzleAdapter } from "@auth/drizzle-adapter";
// import { db } from "@/db"; 
// // Note: Ensure your schema import matches your project structure
// import * as schema from "@/db/schema"; 

// // src/auth.js

// export const { handlers, auth, signIn, signOut } = NextAuth({
//   adapter: DrizzleAdapter(db),
//   session: { strategy: "jwt" },
//   secret: process.env.AUTH_SECRET,
//   providers: [
//     Google({
//       clientId: process.env.GOOGLE_CLIENT_ID,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//     }),
//   ],
// callbacks: {
//     async redirect({ url, baseUrl, token }) {
//       // If the user is logging in
//       if (url.includes("/auth") || url === baseUrl) {
//         const userId = token?.sub; // The user ID is in the 'sub' field of the JWT
        
//         if (userId) {
//           // 1. Check if user has a plan
//           const [plan] = await db
//             .select()
//             .from(userPlans)
//             .where(eq(userPlans.userId, userId))
//             .limit(1);

//           if (!plan) return `${baseUrl}/plans`;

//           // 2. Check if user has completed onboarding
//           const [business] = await db
//             .select()
//             .from(businesses)
//             .where(eq(businesses.userId, userId))
//             .limit(1);

//           if (!business) return `${baseUrl}/onboarding`;

//           // 3. Everything exists -> Dashboard
//           return `${baseUrl}/dashboard`;
//         }
//       }
//       return url.startsWith(baseUrl) ? url : baseUrl;
//     },
//     // Ensure the userId is available in the token for the redirect check
//     async jwt({ token, user }) {
//       if (user) token.sub = user.id;
//       return token;
//     },
//   },
// });

import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { db } from "@/db"; 
import { users, userPlans, businesses } from "@/db/schema"; 
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

// Define the configuration
export const authConfig = {
  adapter: DrizzleAdapter(db),
  session: { strategy: "jwt" },
  secret: process.env.AUTH_SECRET,
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    Credentials({
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const [user] = await db.select().from(users).where(eq(users.email, credentials.email)).limit(1);
        if (!user || !user.passwordHash) return null;

        const isValid = await bcrypt.compare(credentials.password, user.passwordHash);
        if (!isValid) return null;

        return { id: user.id, email: user.email, name: user.name };
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    async session({ session, token }) {
      if (token?.id) session.user.id = token.id;
      return session;
    },
    async redirect({ url, baseUrl }) {
      if (url.includes("/auth") || url === baseUrl) {
        return `${baseUrl}/plans`; 
      }
      return url.startsWith(baseUrl) ? url : baseUrl;
    },
  },
};

// This line is what creates the 'auth' export you are trying to use
export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);