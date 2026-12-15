import { NextResponse } from "next/server";
import { db } from "../../../lib/db";
import { currentAdmin } from "../../../lib/auth";
export const runtime="nodejs";
export async function GET(){if(!await currentAdmin())return NextResponse.json({error:"Unauthorized"},{status:401});return NextResponse.json(db.prepare("select * from reviews order by sort_order,id").all());}
