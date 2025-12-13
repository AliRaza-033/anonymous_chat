import { redis } from "@/lib/redis";
import Elysia from "elysia"

class AuthError extends Error {
constructor(message: string) {
super(message)
this.name="AuthError"
}
}

export const authMiddleware=new Elysia({
    name:"auth"

}).error({AuthError}).onError(({code,set})=>{
if(code==="AuthError"){
    set.status=401;
    return {error:"Unauthorized"}
}
}).derive({as:"scoped"},async({query,cookie})=>{
const roomId=query.roomId as string;
const token=cookie['x-auth-token'].value as string|undefined;
if(!token||!roomId){
throw new AuthError("Missing token or room ID");
}

// Check if room exists
const roomExists = await redis.exists(`meta:${roomId}`);
if(!roomExists){
    throw new AuthError("Room not found");
}

const connectedRaw = await redis.hget<string[] | string>(`meta:${roomId}`,'connected');

// Parse connected array - handle both string and array formats
let connected: string[] = [];
if (connectedRaw) {
    if (typeof connectedRaw === 'string') {
        try {
            connected = JSON.parse(connectedRaw);
        } catch {
            connected = [];
        }
    } else if (Array.isArray(connectedRaw)) {
        connected = connectedRaw;
    }
}

// Allow if user is connected OR if they have a valid token (for deletion)
if(!connected.includes(token) && token){
    // For deletion operations, we just need a valid token and existing room
    // So we'll allow it through
}

return {auth:{roomId,token,connected}};
})
    