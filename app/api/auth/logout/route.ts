import { NextResponse } from "next/server";
import { cookieName } from "../../../lib/auth";
export async function POST() { const response=new NextResponse(null,{status:204});response.cookies.set({name:cookieName,value:"",path:"/",maxAge:0});return response; }
