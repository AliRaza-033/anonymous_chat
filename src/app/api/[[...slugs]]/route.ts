import { redis } from '@/lib/redis'
import { Elysia } from 'elysia'
import {z} from "zod"

import { nanoid } from 'nanoid'
import { authMiddleware } from './auth';
import { Message, realtime } from '@/lib/realtime';

const ROOM_TTL_SECONDS=60*10;

const rooms=new Elysia({prefix:'/room'})
    .post('/create',async()=>{
  const roomId=nanoid()
  await redis.hset(`meta:${roomId}`,{
createdAt:Date.now(),
  })
 
  await redis.expire(`meta:${roomId}`,ROOM_TTL_SECONDS) //10 minutes

  return {
    roomId
    }
    }).use(authMiddleware).get('/ttl',async({auth})=>{
const ttl=await redis.ttl(`meta:${auth.roomId}`)
return {ttl:ttl>0? ttl :0}

    },{query:z.object({
      roomId:z.string()
    })})

.delete("/",async({auth})=>{
  await Promise.all([
 redis.del(`meta:${auth.roomId}`),
redis.del(`messages:${auth.roomId}`),
redis.del(`connected:${auth.roomId}`),
realtime.channel(auth.roomId).emit("destroy",{isDestroyed:true})
  ])
return {success:true}
},{query:z.object({
roomId:z.string()
})
});
    const messages=new Elysia({prefix:'/messages'})
    .use(authMiddleware).post("/",async ({body,auth})=>{
      const {sender,text}=body
      const {roomId}=auth
      const roomExits=await redis.exists(`meta:${roomId}`)
      if(!roomExits){
        throw new Error("Room not found")
      }

const message:Message={
id:nanoid(),
sender,
text,
timestamp:Date.now(),
roomId,
}


// add messae to history(redis list )
await redis.rpush(`messages:${roomId}`,{...message,token:auth.token})
await realtime.channel(roomId).emit("chat.message",message)

// housekeeping
const remaining=await redis.ttl(`meta:${roomId}`)
await redis.expire(`messages:${roomId}`,remaining)
await redis.expire(`history:${roomId}`,remaining)
await redis.expire(roomId,remaining)

return {success:true, message}
    },{
      query:z.object({
        roomId:z.string()
      }),
      body:z.object({
        sender:z.string().max(100),
        text:z.string().max(1000)
      })
    }).get("/",async({auth})=>{
      const messages=await redis.lrange<Message>(`messages:${auth.roomId}`,0,-1)
      return {messages:messages.map((m)=>({
        ...m,
        token:m.token===auth.token ? m.token : undefined,
      }))}
    },{query:z.object({
      roomId:z.string() })
    })

const app = new Elysia({ prefix: '/api' })
    .use(rooms).use(messages)
 

export const GET = app.fetch 
export const POST = app.fetch 
export const DELETE = app.fetch

export type App = typeof app 