import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
export async function POST(req:Request){
 const {userId}=await req.json().catch(()=>({userId:''}));
 if(!userId||typeof userId!=='string')return NextResponse.json({error:'Enter your SimBrief user ID.'},{status:400});
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!url||!key)return NextResponse.json({error:'Server database is not configured.'},{status:503});
 const response=await fetch('https://www.simbrief.com/api/xml.fetcher.php?userid='+encodeURIComponent(userId),{cache:'no-store'});
 if(!response.ok)return NextResponse.json({error:'SimBrief could not return a flight plan.'},{status:502});
 const xml=await response.text();
 const inside=(parent:string,child:string)=>{const p=xml.match(new RegExp('<'+parent+'[^>]*>([\\s\\S]*?)</'+parent+'>','i'))?.[1]||'';return p.match(new RegExp('<'+child+'[^>]*>([\\s\\S]*?)</'+child+'>','i'))?.[1]?.trim()||'';};
 const get=(tag:string)=>xml.match(new RegExp('<'+tag+'[^>]*>([\\s\\S]*?)</'+tag+'>','i'))?.[1]?.trim()||'';
 const origin=inside('origin','icao_code')||get('origin_icao'); const destination=inside('destination','icao_code')||get('destination_icao');
 if(!origin||!destination)return NextResponse.json({error:'No filed route found. Check the SimBrief user ID and ensure a flight plan is generated.'},{status:404});
 const db=createClient(url,key); const {error}=await db.from('flights').insert({flight_number:get('callsign')||null,aircraft:get('icaocode')||get('aircraft')||'Boeing aircraft',origin_icao:origin,destination_icao:destination,origin_name:inside('origin','name')||null,destination_name:inside('destination','name')||null,route:get('route')||null,status:'planned'});
 if(error)return NextResponse.json({error:error.message},{status:500}); return NextResponse.json({message:'SimBrief plan imported: '+origin+' → '+destination+'.'});
}