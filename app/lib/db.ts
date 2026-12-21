import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const databasePath = process.env.DATABASE_PATH || path.join(process.cwd(), "data", "aquatechvision.db");
fs.mkdirSync(path.dirname(databasePath), { recursive: true });
const globalDatabase = globalThis as unknown as { aquatechDb?: Database.Database };
export const db = globalDatabase.aquatechDb || new Database(databasePath);
if (process.env.NODE_ENV !== "production") globalDatabase.aquatechDb = db;
db.pragma("journal_mode = WAL");

const productsTable = `create table if not exists products (id integer primary key autoincrement,slug text not null unique,name_me text not null,name_en text,description_me text not null default '',description_en text not null default '',category text not null,category_me text,price real,currency text not null default 'EUR',in_stock integer not null default 1,image_url text not null,technical_data_sheet_url text,technical_notice_url text,product_parts_url text,featured integer not null default 0,created_at text not null default current_timestamp,updated_at text not null default current_timestamp);`;
db.exec(`${productsTable}create table if not exists admins (id integer primary key autoincrement,email text not null unique,password_hash text not null,name text not null,created_at text not null default current_timestamp,last_login_at text);create table if not exists categories (id integer primary key autoincrement,category_key text not null unique,name_en text not null,name_me text not null,created_at text not null default current_timestamp);create table if not exists reviews (id integer primary key autoincrement,name text not null,image_url text not null,role_me text not null default '',role_en text not null default '',quote_me text not null default '',quote_en text not null default '',sort_order integer not null default 0,published integer not null default 1,created_at text not null default current_timestamp,updated_at text not null default current_timestamp);create table if not exists seo_metadata (entity_type text not null, entity_id integer not null, title_me text not null, title_en text not null, description_me text not null, description_en text not null, canonical_path text not null, json_ld text not null, updated_at text not null default current_timestamp, primary key(entity_type, entity_id));`);
const initialReviews = [
  ["Ryan Mitchell","assets/tidara/5DxgkRZAHnNzyFruhkv4ukGkg.jpg?width=240&height=179","Vlasnik bazena","Homeowner","Aquatech Vision nam je pomogao da izaberemo pravu opremu i jasno objasnio svaki detalj. Naš bazen sada radi tiho i efikasno.","Aquatech Vision helped us select the right equipment and explained every detail clearly. Our pool now runs quietly and efficiently.",1],
  ["David Romero","assets/tidara/zyntindeHSLAE8P06rXuMGiILTQ.jpg?width=240&height=240","Vlasnik vile","Villa Owner","Ugradnja je bila organizovana, precizna i završena tačno kada je obećano. Bilo je zadovoljstvo sarađivati s tako profesionalnim timom.","The installation was organised, precise, and finished exactly when promised. It was a pleasure working with such a professional team.",2],
  ["Marcus Bell","assets/tidara/Ax98V5eMcdqjd5QEnUtucB552I.jpg?width=240&height=240","Vlasnik bazena","Homeowner","Redovno održavanje održava vodu kristalno čistom tokom cijele sezone. Konačno uživamo u bazenu bez brige o tehničkoj strani.","Regular maintenance keeps the water crystal clear all season. We finally enjoy our pool without worrying about the technical side.",3],
  ["James Carter","assets/tidara/42jkta0Ba5KgZOS2UgX6TXa8rc.jpg?width=240&height=240","Upravnik objekta","Property Manager","Od planiranja do puštanja u rad, komunikacija je bila odlična. Završeni bazen je upravo ono što smo zamislili.","From planning through commissioning, the communication was excellent. The finished pool is exactly what we envisioned.",4]
];
const reviewCount = db.prepare("select count(*) as count from reviews").get() as { count: number };
if (!reviewCount.count) { const insertReview = db.prepare("insert into reviews (name,image_url,role_me,role_en,quote_me,quote_en,sort_order) values (?,?,?,?,?,?,?)"); for (const review of initialReviews) insertReview.run(...review); }

const columns = db.prepare("pragma table_info(products)").all() as { name: string }[];
const hasColumn = (name: string) => columns.some((column) => column.name === name);
if (hasColumn("category_en")) {
  db.exec(`begin;
    drop index if exists products_category_idx;
    drop index if exists products_featured_idx;
    alter table products rename to products_legacy;
    ${productsTable}
    insert into products (id,slug,name_me,name_en,description_me,description_en,category,category_me,price,currency,in_stock,image_url,technical_data_sheet_url,technical_notice_url,product_parts_url,featured,created_at,updated_at)
    select id,slug,name_me,name_en,description_me,description_en,category,category_en,price,currency,in_stock,image_url,technical_data_sheet_url,technical_notice_url,product_parts_url,featured,created_at,updated_at from products_legacy;
    drop table products_legacy;
  commit;`);
} else if (!hasColumn("category_me")) {
  db.exec("alter table products add column category_me text");
}

const categoryTranslations: Record<string, string> = {
  Chemicals: "Hemija", Cleaning: "Čišćenje", Desinfaction: "Dezinfekcija", DrainageEquipment: "Oprema za odvodnjavanje", ElectricalCabinets: "Električni ormari", EmbeddedElements: "Ugradbeni elementi", Filters: "Filteri", Jacuzzi: "Jacuzzi", Lighting: "Rasvjeta", PoolsideEquipment: "Oprema uz bazen", Pumps: "Pumpe", Pvc: "PVC", Spa: "Spa"
};
for (const [category, montenegrinName] of Object.entries(categoryTranslations)) db.prepare("update products set category_me = ? where category = ?").run(montenegrinName, category);
db.exec("update products set category_me = category where category_me is null or category_me = ''; create index if not exists products_category_idx on products(category); create index if not exists products_featured_idx on products(featured);");
const knownCategories = db.prepare("select distinct category, category_me from products").all() as { category: string; category_me: string | null }[];
const saveCategory = db.prepare("insert into categories (category_key,name_en,name_me) values (?,?,?) on conflict(category_key) do update set name_en=excluded.name_en, name_me=excluded.name_me");
for (const category of knownCategories) saveCategory.run(category.category.toLocaleLowerCase("en"), category.category, category.category_me || category.category);

const categoryWords: Record<string, string> = {
  accessories: "Pribor", chemicals: "Hemija", cleaning: "Čišćenje", covers: "Pokrivači", drainage: "Odvodnjavanje", electrical: "Električni", equipment: "Oprema", filters: "Filteri", heating: "Grijanje", lighting: "Rasvjeta", parts: "Djelovi", pipes: "Cijevi", pool: "Bazen", pools: "Bazeni", pumps: "Pumpe", repair: "Popravka", robots: "Roboti", safety: "Sigurnost", spa: "Spa", testing: "Testiranje", valves: "Ventili", water: "Voda"
};
function translateCategory(name: string) {
  const known = categoryTranslations[name];
  if (known) return known;
  return name.split(/(\s+|[-/])/).map((part) => categoryWords[part.toLocaleLowerCase("en")] || part).join("");
}

export function resolveCategory(value: unknown) {
  const requested = String(value ?? "").trim().replace(/\s+/g, " ");
  if (!requested) throw new Error("Category is required.");
  const key = requested.toLocaleLowerCase("en");
  const existing = db.prepare("select name_en,name_me from categories where category_key = ?").get(key) as { name_en: string; name_me: string } | undefined;
  if (existing) return existing;
  const category = { name_en: requested, name_me: translateCategory(requested) };
  saveCategory.run(key, category.name_en, category.name_me);
  return category;
}

export type ProductRow = { id:number;slug:string;name_me:string;name_en:string|null;description_me:string;description_en:string|null;category:string;category_me:string|null;price:number|null;currency:string;in_stock:number;image_url:string;technical_data_sheet_url:string|null;technical_notice_url:string|null;product_parts_url:string|null;featured:number;created_at:string;updated_at:string; };
export function publicProduct(row: ProductRow) { return { id:row.id,slug:row.slug,name:row.name_me,name_en:row.name_en||row.name_me,description:row.description_me,description_en:row.description_en||row.description_me,category:row.category,category_me:row.category_me||row.category,price:row.price,currency:row.currency,in_stock:Boolean(row.in_stock),image_url:row.image_url,technical_data_sheet_url:row.technical_data_sheet_url,technical_notice_url:row.technical_notice_url,product_parts_url:row.product_parts_url,featured:Boolean(row.featured) }; }

export type ReviewRow = { id:number;name:string;image_url:string;role_me:string;role_en:string;quote_me:string;quote_en:string;sort_order:number;published:number;created_at:string;updated_at:string };

const seoUpsert = db.prepare("insert into seo_metadata (entity_type,entity_id,title_me,title_en,description_me,description_en,canonical_path,json_ld,updated_at) values (?,?,?,?,?,?,?,?,current_timestamp) on conflict(entity_type,entity_id) do update set title_me=excluded.title_me,title_en=excluded.title_en,description_me=excluded.description_me,description_en=excluded.description_en,canonical_path=excluded.canonical_path,json_ld=excluded.json_ld,updated_at=current_timestamp");
const truncateSeo = (value: string, limit = 155) => value.replace(/\s+/g, " ").trim().slice(0, limit).replace(/[,.\s]+$/, "");

// These values are never edited in the admin interface. They are generated from
// the catalog/review data each time an editor saves a record.
export function generateProductSeo(row: ProductRow) {
  const nameEn = row.name_en || row.name_me;
  const categoryMe = row.category_me || row.category;
  const descriptionMe = truncateSeo(row.description_me || `${row.name_me} — oprema za bazene kompanije Aquatech Vision u Ulcinju, Crna Gora.`);
  const descriptionEn = truncateSeo(row.description_en || row.description_me || `${nameEn} — professional pool equipment from Aquatech Vision in Ulcinj, Montenegro.`);
  const productUrl = `${(process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "https://aquatechvision.com").replace(/\/$/, "")}/me/product/${encodeURIComponent(row.slug)}`;
  const offers = row.price == null ? undefined : { "@type": "Offer", url: productUrl, price: row.price, priceCurrency: row.currency || "EUR", availability: row.in_stock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock", itemCondition: "https://schema.org/NewCondition" };
  const schema = { "@context": "https://schema.org", "@type": "Product", name: nameEn, description: descriptionEn, image: row.image_url.startsWith("http") ? row.image_url : `${(process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "https://aquatechvision.com").replace(/\/$/, "")}/${row.image_url.replace(/^\//, "")}`, sku: row.slug, category: row.category, url: productUrl, brand: { "@type": "Brand", name: "Aquatech Vision" }, ...(offers ? { offers } : {}) };
  seoUpsert.run("product", row.id, `${row.name_me} | Oprema za bazene | Aquatech Vision`, `${nameEn} | Pool equipment | Aquatech Vision`, `${descriptionMe} ${categoryMe}.`, `${descriptionEn} ${row.category}.`, `/product/${row.slug}`, JSON.stringify(schema));
}

export function generateReviewSeo(row: ReviewRow) {
  const quoteMe = truncateSeo(row.quote_me || `Iskustvo klijenta Aquatech Vision iz Ulcinja.`, 155);
  const quoteEn = truncateSeo(row.quote_en || row.quote_me || `Aquatech Vision client review from Ulcinj, Montenegro.`, 155);
  const schema = { "@context": "https://schema.org", "@type": "Review", author: { "@type": "Person", name: row.name }, reviewBody: row.quote_en || row.quote_me, itemReviewed: { "@type": "LocalBusiness", name: "Aquatech Vision" } };
  seoUpsert.run("review", row.id, `Recenzija klijenta ${row.name} | Aquatech Vision`, `Client review by ${row.name} | Aquatech Vision`, quoteMe, quoteEn, "/", JSON.stringify(schema));
}

for (const product of db.prepare("select * from products").all() as ProductRow[]) generateProductSeo(product);
for (const review of db.prepare("select * from reviews").all() as ReviewRow[]) generateReviewSeo(review);
