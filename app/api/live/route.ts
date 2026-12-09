import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
export async function POST(req:Request){
 const secret=req.headers.get('x-flight-secret'); if(!process.env.FLIGHT_INGEST_SECRET||secret!==process.env.FLIGHT_INGEST_SECRET)return NextResponse.json({error:'Unauthorised telemetry source.'},{status:401});
 const body=await req.json().catch(()=>null); if(!body?.flightId)return NextResponse.json({error:'flightId is required.'},{status:400});
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!url||!key)return NextResponse.json({error:'Database is not configured.'},{status:503});
 const allowed=['latitude','longitude','altitude_ft','groundspeed_kt','status'];const patch:Record<string,unknown>={updated_at:new Date().toISOString()};for(const k of allowed)if(body[k]!==undefined)patch[k]=body[k];
 const db=createClient(url,key);const {error}=await db.from('flights').update(patch).eq('id',body.flightId);if(error)return NextResponse.json({error:error.message},{status:500});return NextResponse.json({ok:true});
}