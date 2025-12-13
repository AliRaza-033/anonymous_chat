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

// Check if room exists
const createdAt = await redis.hget<number>(`meta:${roomId}`, 'createdAt');

if(!createdAt){
    return NextResponse.redirect(new URL('/?error=room-not-found',req.url));
}

// Get connected users from Redis Set
const connectedCount = await redis.scard(`connected:${roomId}`);
const existingToken = req.cookies.get('x-auth-token')?.value;

// Check if user is already connected
if(existingToken) {
    const isConnected = await redis.sismember(`connected:${roomId}`, existingToken);
    if(isConnected) {
        return NextResponse.next();
    }
}

// Check if room is full (max 2 users)
if(connectedCount >= 2){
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

// Add user to connected set
await redis.sadd(`connected:${roomId}`, token);

// Set expiry on the connected set to match room TTL
const ttl = await redis.ttl(`meta:${roomId}`);
if(ttl > 0) {
    await redis.expire(`connected:${roomId}`, ttl);
}

return response;
}

export const config={
    matcher:"/room/:path*"
}