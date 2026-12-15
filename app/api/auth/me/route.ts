import { NextResponse } from "next/server";
import { currentAdmin } from "../../../lib/auth";
export async function GET() { const admin=await currentAdmin();return admin?NextResponse.json(admin):NextResponse.json({error:"Unauthorized"},{status:401}); }
