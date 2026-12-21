import { readFile } from "node:fs/promises";
import path from "node:path";
import { injectSeo, type SeoPage } from "./seo";

export async function legacyPage(file: string) {
  const source = await readFile(path.join(process.cwd(), "public", file), "utf8");
  return new Response(source, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

export async function localizedLegacyPage(file: string, page: SeoPage, transform?: (html: string) => string) {
  const source = await readFile(path.join(process.cwd(), "public", file), "utf8");
  return new Response(injectSeo(transform ? transform(source) : source, page), {
    headers: {
      "content-type": "text/html; charset=utf-8",
      // SEO pages include current catalogue data and must not serve an old
      // title/description after a product or review has been edited.
      "cache-control": "no-store"
    }
  });
}
