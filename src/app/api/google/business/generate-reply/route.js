import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { customerName, rating, reviewText, businessName } = await req.json();

    // STRICT PROMPT GUARDRAILS
    const prompt = `
      You are the owner of a business named "${businessName}". 
      Write a polite, professional reply to this customer review.
      
      Customer Name: ${customerName}
      Rating: ${rating} out of 5 stars
      Review: "${reviewText}"
      
      Rules:
      1. If the rating is 4 or 5, say thank you enthusiastically.
      2. If the rating is 1, 2, or 3, apologize, do not argue, and ask them to contact support.
      3. Keep it under 40 words.
      4. Output ONLY the reply text, no quotes or intro.
    `;

    // 👉 INSERT YOUR AI GENERATION CODE HERE 👈
    // const aiResponse = await yourAiClient.generateText(prompt);
    
    // For testing right now, let's just return a placeholder:
    const mockResponse = rating >= 4 
        ? `Thank you so much for the ${rating}-star review, ${customerName}! We're thrilled you had a great experience at ${businessName}.` 
        : `Hi ${customerName}, we apologize that your experience wasn't perfect. We would love to make this right. Please contact us directly.`;

    return NextResponse.json({ reply: mockResponse });

  } catch (error) {
    console.error("AI Reply Error:", error);
    return NextResponse.json({ error: "Failed to generate reply" }, { status: 500 });
  }
}