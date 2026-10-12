
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { db } from "./db"; 
// 👇 We added businesses and googleBusinessConnections here
import { users, marketers, businesses, googleBusinessConnections } from "./db/schema"; 
import { eq, sql } from "drizzle-orm";
import bcrypt from "bcryptjs";

const cleanImage = (img) => {
  if (img && img.startsWith("data:image/")) {
    return null; // Strips large base64 strings to prevent ERR_RESPONSE_HEADERS_TOO_BIG
  }
  return img;
};

export const authConfig = {
  adapter: DrizzleAdapter(db),
session: {
  strategy: "jwt",
  maxAge: 60 * 60 * 24 * 30, // 30 days
},
  secret: process.env.AUTH_SECRET,
  
  pages: {
    signIn: "/auth", 
  },
  
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true,
      // 👇 Added specific scopes needed for Google Reviews API
      authorization: {
        params: {
          scope: "openid email profile https://www.googleapis.com/auth/business.manage",
          access_type: "offline",
          prompt: "consent",
          response_type: "code",
        },
      },
    }),
Credentials({
  async authorize(credentials) {
    const emailLower = String(
      credentials?.email ?? ""
    )
      .trim()
      .toLowerCase();

    const password =
      typeof credentials?.password === "string"
        ? credentials.password
        : "";

    // Missing credentials are normal validation failures.
    if (!emailLower || !password) {
      return null;
    }

    // Find the user without depending on email capitalization.
    const [dbUser] = await db
      .select()
      .from(users)
      .where(
        sql`lower(${users.email}) = ${emailLower}`
      )
      .limit(1);

    // Regular business user.
    if (dbUser) {
      // Google-only users cannot authenticate with a password
      // unless a password has been configured for their account.
      if (!dbUser.passwordHash) {
        return null;
      }

      const isValid = await bcrypt.compare(
        password,
        dbUser.passwordHash
      );

      if (!isValid) {
        return null;
      }

      return {
        id: dbUser.id,
        email: dbUser.email,
        name: dbUser.name,
        role: dbUser.role,
        onboarded: dbUser.onboarded,
        image: cleanImage(dbUser.image),
      };
    }

    // Check marketing managers only when no regular user exists.
    const [dbMarketer] = await db
      .select()
      .from(marketers)
      .where(
        sql`lower(${marketers.email}) = ${emailLower}`
      )
      .limit(1);

    if (
      !dbMarketer ||
      dbMarketer.role !== "m_manager" ||
      !dbMarketer.passwordHash
    ) {
      return null;
    }

    const isValid = await bcrypt.compare(
      password,
      dbMarketer.passwordHash
    );

    if (!isValid) {
      return null;
    }

    return {
      id: dbMarketer.id,
      email: dbMarketer.email,
      name: dbMarketer.name,
      role: dbMarketer.role,
      onboarded: true,
      image: cleanImage(dbMarketer.image),
    };
  },
})
  ],
  callbacks: {
    // 👇 NEW LOGIC: This runs when someone signs in, saving Google tokens invisibly
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        try {
          let [business] = await db.select().from(businesses).where(eq(businesses.userId, user.id)).limit(1);
          
          if (!business && user.email) {
            const [dbUser] = await db.select().from(users).where(eq(users.email, user.email)).limit(1);
            if (dbUser) {
              [business] = await db.select().from(businesses).where(eq(businesses.userId, dbUser.id)).limit(1);
            }
          }

          if (business) {
            const [existingConnection] = await db.select().from(googleBusinessConnections).where(eq(googleBusinessConnections.businessId, business.id)).limit(1);
            if (existingConnection) {
              await db.update(googleBusinessConnections).set({
                accessToken: account.access_token,
                refreshToken: account.refresh_token || existingConnection.refreshToken,
                updatedAt: new Date(),
              }).where(eq(googleBusinessConnections.businessId, business.id));
              console.log(`✅ Updated Google tokens for Business ID: ${business.id}`);
            } else {
              await db.insert(googleBusinessConnections).values({
                businessId: business.id,
                accessToken: account.access_token,
                refreshToken: account.refresh_token || null,
              });
              console.log(`✅ Saved new Google connection for Business ID: ${business.id}`);
            }
          }
        } catch (error) {
          console.error("🔥 Error saving Google connection to DB:", error);
        }
      }
      return true; // Let them log in no matter what!
    },

    // 👇 Your exact original JWT logic
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.onboarded = user.onboarded;
        token.image = cleanImage(user.image);
      } 
      else if (token?.email && (token.role === undefined || token.onboarded === undefined || token.image === undefined)) {
        const [dbUser] = await db.select().from(users).where(eq(users.email, token.email)).limit(1);
        if (dbUser) {
          token.role = dbUser.role;
          token.onboarded = dbUser.onboarded;
          token.image = cleanImage(dbUser.image);
        } else {
          const [dbMarketer] = await db.select().from(marketers).where(eq(marketers.email, token.email)).limit(1);
          if (dbMarketer) {
            token.role = dbMarketer.role;
            token.onboarded = true;
            token.image = cleanImage(dbMarketer.image);
          }
        }
      }

      if (trigger === "update" && session) {
        token.role = session.role ?? token.role;
        token.onboarded = session.onboarded ?? token.onboarded;
      }
      
      return token;
    },
    
    // 👇 Your exact original Session logic
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.onboarded = token.onboarded;
        session.user.image = token.image;
      }
      return session;
    },
  },
}; 

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);