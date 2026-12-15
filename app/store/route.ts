import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function GET(request: Request) { return NextResponse.redirect(new URL(`/me/store${new URL(request.url).search}`, request.url), 308); }
