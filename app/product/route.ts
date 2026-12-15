import { NextResponse } from "next/server";
import { db, type ProductRow } from "../lib/db";
export const runtime = "nodejs";
export async function GET(request: Request) {
  const url = new URL(request.url);
  let slug = url.searchParams.get("slug");
  if (!slug && url.searchParams.get("product")) {
    const product = db.prepare("select * from products where name_me = ? or name_en = ?").get(url.searchParams.get("product"), url.searchParams.get("product")) as ProductRow | undefined;
    slug = product?.slug || null;
  }
  return NextResponse.redirect(new URL(slug ? `/me/product/${encodeURIComponent(slug)}` : "/me/store", request.url), 308);
}
