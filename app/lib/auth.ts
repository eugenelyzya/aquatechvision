import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
const secret = new TextEncoder().encode(process.env.AUTH_SECRET || "change-this-local-development-secret-before-production");
export const cookieName = "aquatech_admin";
export async function createSession(admin: {id:number;email:string;name:string}) { return new SignJWT({email:admin.email,name:admin.name}).setProtectedHeader({alg:"HS256"}).setSubject(String(admin.id)).setIssuedAt().setExpirationTime("7d").sign(secret); }
export async function currentAdmin() { const token=(await cookies()).get(cookieName)?.value; if(!token)return null; try {const {payload}=await jwtVerify(token,secret);return {id:Number(payload.sub),email:String(payload.email),name:String(payload.name)};} catch{return null;} }
export function sessionCookie(value:string) { return {name:cookieName,value,httpOnly:true,sameSite:"lax" as const,secure:process.env.NODE_ENV==="production",path:"/",maxAge:60*60*24*7}; }
