import { legacyPage } from "../lib/legacy-page";
export const runtime = "nodejs";
export async function GET() {
  const response = await legacyPage("admin.html");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
