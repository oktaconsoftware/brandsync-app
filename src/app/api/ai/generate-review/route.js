import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { chips, businessName, userName } = await req.json();

    // The AI now includes the user's name to make it personal
    const reviews = [
        `I had a great time at ${businessName}! The ${chips.join(" and ")} were amazing. - ${userName}`,
        `${userName} here, just wanted to say the ${chips.join(", ")} at ${businessName} was 5-star quality!`,
        `Highly recommend ${businessName}. As ${userName}, I really appreciated the ${chips.join(" and ")}.`
    ];

    const finalReview = reviews[Math.floor(Math.random() * reviews.length)];

    // 1-second delay for premium feel
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json({ text: finalReview });
  } catch (error) {
    return NextResponse.json({ error: "Fail" }, { status: 500 });
  }
}