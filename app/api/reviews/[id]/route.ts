import { NextResponse } from "next/server";
import { db, generateReviewSeo, type ReviewRow } from "../../../lib/db";
import { currentAdmin } from "../../../lib/auth";
export const runtime="nodejs";
const fields=["name","image_url","role_me","role_en","quote_me","quote_en","sort_order","published"] as const;
export async function PATCH(request:Request,{params}:{params:{id:string}}){if(!await currentAdmin())return NextResponse.json({error:"Unauthorized"},{status:401});const item=await request.json();const updates=fields.filter(field=>field in item);if(!updates.length)return NextResponse.json({error:"Nothing to update"},{status:400});db.prepare(`update reviews set ${updates.map(field=>`${field}=?`).join(",")},updated_at=current_timestamp where id=?`).run(...updates.map(field=>item[field]),params.id);const review=db.prepare("select * from reviews where id=?").get(params.id) as ReviewRow | undefined;if(review)generateReviewSeo(review);return review?NextResponse.json(review):NextResponse.json({error:"Not found"},{status:404});}
export async function DELETE(_:Request,{params}:{params:{id:string}}){if(!await currentAdmin())return NextResponse.json({error:"Unauthorized"},{status:401});db.prepare("delete from reviews where id=?").run(params.id);db.prepare("delete from seo_metadata where entity_type='review' and entity_id=?").run(params.id);return new NextResponse(null,{status:204});}
