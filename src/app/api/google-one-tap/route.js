import { NextResponse } from "next/server";
import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export async function POST(req) {
  try {
    const { credential } = await req.json();
    
    // Verify the token sent from the frontend
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    
    const payload = ticket.getPayload();
    
    // Return the user's data to the Bridge Page
    return NextResponse.json({
      name: payload.name,
      email: payload.email,
      picture: payload.picture,
    });
  } catch (error) {
    console.error("Google Token Verification Error:", error);
    return NextResponse.json({ error: "Invalid identity token" }, { status: 400 });
  }
}