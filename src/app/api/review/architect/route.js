import { OpenAI } from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req) {
  const { businessName, category, selectedChips, language } = await req.json();

  const prompt = `
    You are an AI assistant for ${businessName}, a ${category}.
    The customer had a great experience and tapped these keywords: ${selectedChips.join(", ")}.
    Task: Write a professional, authentic, 5-star Google review in ${language}.
    Constraint: Keep it under 35 words. Do not use hashtags. Use natural human tone.
  `;

  const completion = await openai.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: "gpt-4o-mini",
  });

  return Response.json({ reviewText: completion.choices[0].message.content });
}