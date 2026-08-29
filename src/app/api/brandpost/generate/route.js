import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const POST_TOPICS = [
  "Monday Motivation (Inspirational quote related to the industry)",
  "Pro Tip / Industry Secret (Educational)",
  "Customer Appreciation / Community Focus",
  "Did You Know? (Fun fact about the industry)",
  "Service/Product Spotlight (Soft selling)",
  "Behind the Scenes / Business Values",
];

export async function POST(req) {
  try {
    const body = await req.json();
    const { settings } = body;

    // Hardcoded Mock Data for instant UI testing!
    const aiContent = {
      headline: "Build Faster. Scale Smarter.",
      subtitle: "Transform your ideas into high-performance applications with our custom development solutions.",
      cta: "Start Your Project",
      caption: "Is your tech stack slowing you down? We build scalable architectures that grow with your business. Let's innovate together. 🚀💻 \n\n#WebDevelopment #TechInnovation #ScaleUp",
      hashtags: ["#WebDevelopment", "#TechInnovation", "#ScaleUp"]
    };

    const randomDesign = {
      headlineColor: "#FFFFFF",
      subtitleColor: "#F8FAFC",
      overlayOpacity: settings?.overlayOpacity || 45,
      textAlign: "center",
      accentColor: settings?.accentColor || "#3182ce" 
    };

    const newPost = {
      id: Date.now().toString(),
      postNumber: 1, 
      headline: aiContent.headline,
      subtitle: aiContent.subtitle,
      cta: aiContent.cta,
      caption: aiContent.caption,
      hashtags: aiContent.hashtags,
      design: randomDesign,
      footerStyle: settings?.footerStyle || "modern",
    };

    return NextResponse.json({
      success: true,
      post: newPost
    });

  } catch (error) {
    console.error("GENERATION ERROR:", error);
    return NextResponse.json(
      { success: false, error: "Failed to generate content" },
      { status: 500 }
    );
  }
}