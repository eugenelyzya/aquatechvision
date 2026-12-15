import { NextResponse } from "next/server";
import { db } from "../../lib/db";
import { currentAdmin } from "../../lib/auth";
export const runtime="nodejs";
const fields=["name","image_url","role_me","role_en","quote_me","quote_en","sort_order","published"] as const;
export async function GET(){return NextResponse.json(db.prepare("select * from reviews where published=1 order by sort_order,id").all());}
export async function POST(request:Request){if(!await currentAdmin())return NextResponse.json({error:"Unauthorized"},{status:401});try{const item=await request.json();if(!item.name||!item.image_url)return NextResponse.json({error:"Name and image are required."},{status:400});const result=db.prepare(`insert into reviews (${fields.join(",")}) values (${fields.map(()=>"?").join(",")})`).run(...fields.map(field=>item[field]??(field==="published"?1:field==="sort_order"?0:"")));return NextResponse.json(db.prepare("select * from reviews where id=?").get(result.lastInsertRowid),{status:201});}catch{return NextResponse.json({error:"Could not save review."},{status:400});}}
