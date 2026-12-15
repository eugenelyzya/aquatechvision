import { legacyPage } from "../lib/legacy-page";
export const runtime = "nodejs";
export async function GET() { return legacyPage("admin.html"); }
