import { NextResponse } from "next/server";
import { db, generateProductSeo, publicProduct, resolveCategory, type ProductRow } from "../../../lib/db";
import { currentAdmin } from "../../../lib/auth";

export const runtime = "nodejs";
const productFields = ["slug", "name_me", "name_en", "description_me", "description_en", "category", "price", "currency", "in_stock", "image_url", "technical_data_sheet_url", "technical_notice_url", "product_parts_url", "featured"] as const;

function normalizeProductInput(item: Record<string, unknown>) {
  const normalized = { ...item };
  if ("in_stock" in normalized) normalized.in_stock = normalized.in_stock ? 1 : 0;
  if ("featured" in normalized) normalized.featured = normalized.featured ? 1 : 0;
  if ("price" in normalized) normalized.price = normalized.price === "" || normalized.price == null ? null : Number(normalized.price);
  for (const field of ["slug", "name_me", "name_en", "description_me", "description_en", "category", "currency", "image_url", "technical_data_sheet_url", "technical_notice_url", "product_parts_url"] as const) {
    if (typeof normalized[field] === "string") normalized[field] = normalized[field].trim();
  }
  return normalized;
}

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const row = db.prepare("select * from products where id = ? or slug = ?").get((await params).id, (await params).id) as ProductRow | undefined;
  return row ? NextResponse.json(publicProduct(row)) : NextResponse.json({ error: "Not found" }, { status: 404 });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!await currentAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const item = normalizeProductInput(await request.json());
    if ("category" in item) {
      const category = resolveCategory(item.category);
      item.category = category.name_en;
      item.category_me = category.name_me;
    }
    const updates = [...productFields.filter((field) => field in item), ...("category_me" in item ? ["category_me"] : [])];
    if (!updates.length) return NextResponse.json({ error: "Nothing to update" }, { status: 400 });
    db.prepare(`update products set ${updates.map((field) => `${field} = ?`).join(", ")}, updated_at = current_timestamp where id = ?`).run(...updates.map((field) => item[field]), (await params).id);
    const row = db.prepare("select * from products where id = ?").get((await params).id) as ProductRow | undefined;
    if (row) generateProductSeo(row);
    return row ? NextResponse.json(publicProduct(row)) : NextResponse.json({ error: "Not found" }, { status: 404 });
  } catch {
    return NextResponse.json({ error: "Could not save the product. Check the required fields and try again." }, { status: 400 });
  }
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!await currentAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  db.prepare("delete from products where id = ?").run((await params).id);
  db.prepare("delete from seo_metadata where entity_type = 'product' and entity_id = ?").run((await params).id);
  return new NextResponse(null, { status: 204 });
}
