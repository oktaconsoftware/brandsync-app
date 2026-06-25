import Google from "next-auth/providers/google";

export default {
  secret: process.env.AUTH_SECRET, // Add this line
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
};