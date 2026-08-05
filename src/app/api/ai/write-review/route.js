import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { tags, shopName } = await req.json();

    if (!tags || tags.length === 0) {
      return NextResponse.json({ error: "No tags provided" }, { status: 400 });
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (apiKey) {
      const prompt = `Write a short, enthusiastic 5-star Google review for "${shopName || "this business"}". Highlights: ${tags.join(", ")}. Keep it under 3 sentences, no quotes.`;

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const data = await response.json();
      const reviewText = data.choices?.[0]?.message?.content;

      if (reviewText) {
        return NextResponse.json({
          success: true,
          review: reviewText.replace(/"/g, "").trim(),
        });
      }
    }

    return NextResponse.json({
      success: true,
      review: `Wonderful experience at ${shopName}! ${tags.join(", ")}. Highly recommend!`,
    });
  } catch (error) {
    console.error("Groq AI Error:", error);
    return NextResponse.json({
      success: true,
      review: `Great service at ${shopName}! Highly recommended.`,
    });
  }
}