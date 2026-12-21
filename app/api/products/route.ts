import { NextResponse } from "next/server";
import { db, generateProductSeo, publicProduct, resolveCategory, type ProductRow } from "../../lib/db";
import { currentAdmin } from "../../lib/auth";

export const runtime = "nodejs";
const productFields = ["slug", "name_me", "name_en", "description_me", "description_en", "category", "category_me", "price", "currency", "in_stock", "image_url", "technical_data_sheet_url", "technical_notice_url", "product_parts_url", "featured"] as const;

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

export async function GET() {
  const rows = db.prepare("select * from products order by featured desc, created_at desc").all() as ProductRow[];
  return NextResponse.json(rows.map(publicProduct));
}

export async function POST(request: Request) {
  if (!await currentAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const item = normalizeProductInput(await request.json());
    if (!item.slug || !item.name_me || !item.category || !item.image_url) return NextResponse.json({ error: "Fill in all required fields." }, { status: 400 });
    const category = resolveCategory(item.category);
    item.category = category.name_en;
    item.category_me = category.name_me;
    const result = db.prepare(`insert into products (${productFields.join(",")}) values (${productFields.map(() => "?").join(",")})`).run(...productFields.map((field) => item[field] ?? null));
    const row = db.prepare("select * from products where id = ?").get(result.lastInsertRowid) as ProductRow;
    generateProductSeo(row);
    return NextResponse.json(publicProduct(row), { status: 201 });
  } catch (error) {
    const message = error instanceof Error && /unique constraint/i.test(error.message) ? "A product with this URL name already exists." : "Could not save the product.";
    return NextResponse.json({ error: message }, { status: 409 });
  }
}
