import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const mediaTypes: Record<string, string> = {
  ".gif": "image/gif",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp"
};

const uploadsRoot = () => process.env.UPLOADS_PATH || path.join(process.cwd(), "public", "uploads");

export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const parts = (await params).path;
  const relativePath = parts.join(path.sep);
  const root = path.resolve(uploadsRoot());
  const filePath = path.resolve(root, relativePath);
  const extension = path.extname(filePath).toLowerCase();

  if (!relativePath || !filePath.startsWith(`${root}${path.sep}`) || !mediaTypes[extension]) {
    return new NextResponse("Not found", { status: 404 });
  }

  try {
    const body = await readFile(filePath);
    return new NextResponse(body, {
      headers: {
        "Content-Type": mediaTypes[extension],
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
