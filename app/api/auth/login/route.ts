import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { db } from "../../../lib/db";
import { createSession, sessionCookie } from "../../../lib/auth";
export const runtime = "nodejs";
export async function POST(request: Request) {
  const { email, password } = await request.json();
  const admin = db.prepare("select * from admins where email = ?").get(String(email || "").toLowerCase()) as { id:number; email:string; name:string; password_hash:string } | undefined;
  if (!admin || !await bcrypt.compare(String(password || ""), admin.password_hash)) return NextResponse.json({ error: "Incorrect email or password" }, { status: 401 });
  db.prepare("update admins set last_login_at = current_timestamp where id = ?").run(admin.id);
  const response = NextResponse.json({ id: admin.id, email: admin.email, name: admin.name });
  response.cookies.set(sessionCookie(await createSession(admin))); return response;
}
