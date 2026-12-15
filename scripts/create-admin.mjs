import bcrypt from "bcryptjs";
import Database from "better-sqlite3";
import path from "node:path";
const [email,password,name="Administrator"] = process.argv.slice(2);
if (!email || !password) throw new Error("Usage: npm run admin:create -- email@example.com password [name]");
const db=new Database(process.env.DATABASE_PATH || path.join(process.cwd(),"data","aquatechvision.db"));
db.exec("create table if not exists admins (id integer primary key autoincrement,email text not null unique,password_hash text not null,name text not null,created_at text not null default current_timestamp,last_login_at text)");
db.prepare("insert into admins (email,password_hash,name) values (?,?,?) on conflict(email) do update set password_hash=excluded.password_hash,name=excluded.name").run(email.toLowerCase(),await bcrypt.hash(password,12),name);
console.log(`Administrator ${email} created.`);
