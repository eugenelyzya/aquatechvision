import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { currentAdmin } from "../../lib/auth";

export const runtime = "nodejs";
const allowed = new Map([["image/jpeg", ".jpg"], ["image/png", ".png"], ["image/webp", ".webp"], ["image/gif", ".gif"]]);
const allowedExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
const uploadsRoot = () => process.env.UPLOADS_PATH || path.join(process.cwd(), "public", "uploads");

export async function POST(request: Request) {
  try {
    if (!await currentAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const candidate = (await request.formData()).get("image");
    if (!candidate || typeof candidate === "string" || !("arrayBuffer" in candidate)) {
      return NextResponse.json({ error: "Choose an image file before saving." }, { status: 400 });
    }
    const file = candidate as Blob & { name?: string; type: string; size: number };
    const extension = allowed.get(file.type) || path.extname(file.name || "").toLowerCase();
    if (!allowedExtensions.has(extension)) return NextResponse.json({ error: "Upload a JPG, PNG, WebP or GIF image." }, { status: 400 });
    if (file.size > 5 * 1024 * 1024) return NextResponse.json({ error: "Image must be smaller than 5 MB." }, { status: 400 });
    const filename = `${randomUUID()}${extension === ".jpeg" ? ".jpg" : extension}`;
    const directory = path.join(uploadsRoot(), "products");
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, filename), Buffer.from(await file.arrayBuffer()));
    return NextResponse.json({ url: `/api/uploads/products/${filename}` }, { status: 201 });
  } catch (error) {
    console.error("Product image upload failed", error);
    return NextResponse.json({ error: "Server could not save the image. Check that public/uploads/products is writable." }, { status: 500 });
  }
}
