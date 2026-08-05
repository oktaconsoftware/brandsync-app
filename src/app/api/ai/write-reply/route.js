import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { reviewText, customerName, shopName, starRating } = await req.json();

    const apiKey = process.env.GROQ_API_KEY;

    if (apiKey) {
      const prompt = `You are the owner of "${shopName}". A customer named ${customerName} just left a ${starRating}-star review saying: "${reviewText}". 
      Write a professional, polite, and SEO-friendly response thanking them. 
      Rules:
      - Keep it under 3 sentences.
      - Sound human and appreciative.
      - Do not use quotation marks.
      - Sign off naturally.`;

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.7,
        }),
      });

      const data = await response.json();
      
      if (data.choices?.[0]?.message?.content) {
        return NextResponse.json({
          success: true,
          reply: data.choices[0].message.content.replace(/"/g, "").trim(),
        });
      }
    }

    // Fallback if API is missing
    return NextResponse.json({
      success: true,
      reply: `Hi ${customerName}, thank you so much for the ${starRating}-star review! We are thrilled to hear you had a great experience at ${shopName}. We look forward to seeing you again soon!`,
    });

  } catch (error) {
    console.error("AI Reply Error:", error);
    return NextResponse.json({
      success: true,
      reply: `Thank you for your feedback, ${customerName}! We appreciate your support.`,
    });
  }
}