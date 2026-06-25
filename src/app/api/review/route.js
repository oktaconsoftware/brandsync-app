import { reviewMessage } from "@/lib/whatsapp";

export async function POST(req) {
  const { customerPhone, business } = await req.json();

  if (!customerPhone || !business) {
    return new Response("Missing data", { status: 400 });
  }

  const message = reviewMessage(
    business.name,
    business.reviewLink
  );

  const whatsappUrl =
    "https://wa.me/" +
    customerPhone +
    "?text=" +
    encodeURIComponent(message);

  return Response.json({ whatsappUrl });
}
