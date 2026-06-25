import { BUSINESS } from "@/lib/config";
import { reminderMessage } from "@/lib/whatsapp";

export async function POST(req) {
  const { customerPhone } = await req.json();

  if (!customerPhone) {
    return new Response("Phone required", { status: 400 });
  }

  const message = reminderMessage(
    BUSINESS.name,
    BUSINESS.googleReviewLink
  );

  const whatsappUrl = `https://wa.me/${customerPhone}?text=${encodeURIComponent(
    message
  )}`;

  return Response.json({ whatsappUrl });
}
