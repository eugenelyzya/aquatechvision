import { readFile } from "node:fs/promises";
import path from "node:path";

export async function legacyPage(file: string) {
  const source = await readFile(path.join(process.cwd(), "public", file), "utf8");
  return new Response(source, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}
