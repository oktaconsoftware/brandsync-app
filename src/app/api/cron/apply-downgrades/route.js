import { applyDowngrades } from "../../../../../../scripts/applyDowngrades";

export async function GET() {
  await applyDowngrades();
  return new Response("OK");
}
