import { NextRequest, NextResponse } from "next/server";
import { redis } from "./lib/redis";
import { nanoid } from "nanoid";


export const proxy=async(req:NextRequest)=>{
    const pathname=req.nextUrl.pathname;
const roomMatch=pathname.match(/^\/room\/([^\/]+)/);
if(!roomMatch){
    return NextResponse.redirect(new URL('/',req.url));
}
const roomId=roomMatch[1];
const meta=await redis.hgetall<{connected:string[]|string,createdAt:number}>(`meta:${roomId}`);

if(!meta || !meta.createdAt){
    return NextResponse.redirect(new URL('/?error=room-not-found',req.url));
}

// Parse connected array - handle both string and array formats
let connected: string[] = [];
if (meta.connected) {
    if (typeof meta.connected === 'string') {
        try {
            connected = JSON.parse(meta.connected);
        } catch {
            connected = [];
        }
    } else if (Array.isArray(meta.connected)) {
        connected = meta.connected;
    }
}

const existingToken=req.cookies.get('x-auth-token')?.value;
if(existingToken && connected.includes(existingToken)){
    return NextResponse.next();
}
if(connected.length>=2){
    return NextResponse.redirect(new URL('/?error=room-full',req.url));
}

const response=NextResponse.next();
const token=nanoid();
response.cookies.set('x-auth-token',token,{
path:"/",
httpOnly:true,
secure:process.env.NODE_ENV==="production",
sameSite:"strict"
})

// Store as JSON string for consistent retrieval
await redis.hset(`meta:${roomId}`,{
    connected: JSON.stringify([...connected, token])
})
return response;
}

export const config={
    matcher:"/room/:path*"
}