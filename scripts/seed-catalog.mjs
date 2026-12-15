import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import Database from "better-sqlite3";

const root = process.cwd();
const dataPath = process.env.DATABASE_PATH || path.join(root, "data", "aquatechvision.db");
fs.mkdirSync(path.dirname(dataPath), { recursive: true });
const db = new Database(dataPath);
db.exec(`create table if not exists products (id integer primary key autoincrement,slug text not null unique,name_me text not null,name_en text,description_me text not null default '',description_en text not null default '',category text not null,category_me text,price real,currency text not null default 'EUR',in_stock integer not null default 1,image_url text not null,technical_data_sheet_url text,technical_notice_url text,product_parts_url text,featured integer not null default 0,created_at text not null default current_timestamp,updated_at text not null default current_timestamp);create table if not exists categories (id integer primary key autoincrement,category_key text not null unique,name_en text not null,name_me text not null,created_at text not null default current_timestamp);`);
const productColumns = db.prepare("pragma table_info(products)").all();
if (productColumns.some((column) => column.name === "category_en")) {
  db.exec(`begin;
    drop index if exists products_category_idx;
    drop index if exists products_featured_idx;
    alter table products rename to products_legacy;
    create table products (id integer primary key autoincrement,slug text not null unique,name_me text not null,name_en text,description_me text not null default '',description_en text not null default '',category text not null,category_me text,price real,currency text not null default 'EUR',in_stock integer not null default 1,image_url text not null,technical_data_sheet_url text,technical_notice_url text,product_parts_url text,featured integer not null default 0,created_at text not null default current_timestamp,updated_at text not null default current_timestamp);
    insert into products (id,slug,name_me,name_en,description_me,description_en,category,category_me,price,currency,in_stock,image_url,technical_data_sheet_url,technical_notice_url,product_parts_url,featured,created_at,updated_at)
    select id,slug,name_me,name_en,description_me,description_en,category,category_en,price,currency,in_stock,image_url,technical_data_sheet_url,technical_notice_url,product_parts_url,featured,created_at,updated_at from products_legacy;
    drop table products_legacy;
  commit;`);
}
if (!db.prepare("pragma table_info(products)").all().some((column) => column.name === "category_me")) db.exec("alter table products add column category_me text");
db.exec("update products set category_me = category where category_me is null or category_me = ''");
const categoryTranslations = { Chemicals: "Hemija", Cleaning: "Čišćenje", Desinfaction: "Dezinfekcija", DrainageEquipment: "Oprema za odvodnjavanje", ElectricalCabinets: "Električni ormari", EmbeddedElements: "Ugradbeni elementi", Filters: "Filteri", Jacuzzi: "Jacuzzi", Lighting: "Rasvjeta", PoolsideEquipment: "Oprema uz bazen", Pumps: "Pumpe", Pvc: "PVC", Spa: "Spa" };
for (const [category, montenegrinName] of Object.entries(categoryTranslations)) db.prepare("update products set category_me = ? where category = ?").run(montenegrinName, category);
const saveCategory = db.prepare("insert into categories (category_key,name_en,name_me) values (?,?,?) on conflict(category_key) do update set name_en=excluded.name_en, name_me=excluded.name_me");
for (const category of db.prepare("select distinct category,category_me from products").all()) saveCategory.run(category.category.toLocaleLowerCase("en"), category.category, category.category_me || category.category);
const source = `${fs.readFileSync(path.join(root, "catalog-data.js"), "utf8")}\nglobalThis.catalog = STORE_CATALOG;`;
const context = {}; vm.createContext(context); vm.runInContext(source, context);
const slugify = (value) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const insert = db.prepare("insert or ignore into products (slug,name_me,name_en,description_me,description_en,category,category_me,price,in_stock,image_url,technical_data_sheet_url,technical_notice_url,product_parts_url,featured) values (?,?,?,?,?,?,?,?,?,?,?,?,?,?)");
let count = 0;
for (const group of context.catalog) for (const product of group.products) {
  const result = insert.run(slugify(product.name), product.name, product.name_en || null, typeof product.description === "string" ? product.description : product.description?.me || "", product.description?.en || "", group.category, group.category_me || group.category, product.price ?? null, 1, product.image, product.documents?.technicalDataSheet || null, product.documents?.technicalNotice || null, product.documents?.productParts || null, 0);
  count += result.changes;
}
console.log(`Seeded ${count} products into ${dataPath}`);
