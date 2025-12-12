"use client";

import { useUsername } from "@/hooks/use-username";
import { client } from "@/lib/client";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { useRealtime } from "@/lib/realtime-client";

const formatTimeRemaining=(seconds:number)=>{
    const mins=Math.floor(seconds/60);
    const secs=seconds%60;
    return `${mins.toString().padStart(2,'0')}:${secs.toString().padStart(2,'0')}`;
}

const Page=()=> {
   const router=useRouter();
    const {username}=useUsername()
    const params=useParams();
    const [input, setInput] = useState("")
    const inputRef=useRef<HTMLInputElement>(null)
      const roomId=params.roomId as  string;
const {data:ttlData}=useQuery({
    queryKey:["ttl",roomId],
    queryFn:async()=>{
const res=await client.room.ttl.get({query:{roomId}})
return res.data?.ttl ?? null;
    }
})
    const [copyStatus,setCopyStatus]=useState("COPY");
    const [timeRemaining,setTimeRemaining]=useState<number | null>(null);
     const {data:messages,refetch}=useQuery({
        queryKey:["messages",roomId],
        queryFn:async()=>{
            const res=await client.messages.get({query:{roomId}})
            return res.data
        }
    })

    useEffect(() => {
const currentTime = timeRemaining ?? ttlData;

if(currentTime===null || currentTime===undefined || currentTime<0){
  return
}
if(currentTime===0){
    router.push("/?destroyed=true");
    return;
}
const interval=setInterval(() => {
    setTimeRemaining((prev)=>{
      const current = prev ?? ttlData ?? 0;
      if(current<=1){
    clearInterval(interval)
    return 0;
      }
    return (current-1);
    })
    }, 1000)
    return () => clearInterval(interval)
    }, [timeRemaining,ttlData,router])
const {mutate:sendMessage,isPending}=useMutation({
    mutationFn:async({text}:{text:string})=>{
        await client.messages.post({
            sender:username,
            text
        },{
            query:{
                roomId
            }
        })
        setInput("")
    }
})

useRealtime({
    channels:[roomId],
    events:["chat.message","destroy"],
    onData:(event)=>{
if(event.event==="chat.message"){
refetch();
}
if(event.event==="destroy"){
router.push("/?destroyed=true");
}
    }
})

const {mutate:destroyRoom}=useMutation({
    mutationFn:async()=>{
        await client.room.delete(null,{query:{roomId}})

    }
})
    const copyLink=()=>{
        const url=window.location.href
        navigator.clipboard.writeText(url)
        setCopyStatus("COPIED")
        setTimeout(() => {
            setCopyStatus("COPY")
        }, 2000);

    }

  return <main className="flex min-h-screen flex-col max-h-screen  overflow-hidden">
    
   <header className="border-b border-zinc-800 flex items-center bg-zinc-900/30 ">
<div className="flex items-center gap-4">
    <div className="flex flex-col ">
<span className="text-xs text-zinc-500 uppercase">Room Id </span>
<div className="flex items-center gap-2 ">
<span className="font-bold text-green-500">{roomId}</span>
<button onClick={()=>copyLink()} className="text-[10px] bg-zinc-800 hover:bg-zinc-700 px-2 py-0.5 rounded text-zinc-400 hover:text-zinc-200 transition-colors">
    {copyStatus}
</button>
</div>
    </div>
<div className="h-8 w-px bg-zinc-800 "></div>

<div className="flex flex-col ">
<span className="text-xs text-zinc-500 uppercase">Self Destruct</span>
<span className={`text-sm font-bold flex items-center gap-2 ${(timeRemaining ?? ttlData) !== null && (timeRemaining ?? ttlData)! <= 60 ? 'text-red-500':'text-amber-500'}`}>
{(timeRemaining ?? ttlData)!==null ? formatTimeRemaining((timeRemaining ?? ttlData)!):"--:--"}
</span>
</div>

</div>
<button onClick={()=>{destroyRoom()}} className="text-xs bg-zinc-800 hover:bg-red-600 px-3 py-1.5 rounded text-zinc-400 hover:text-white font-bold transition-all group flex items-center gap-2 disabled:opacity-50">
    <span className="group-hover:animate-pulse "></span>Destruct now
</button>
   </header>





   <div className="flex-1 overflow-y-auto scrollbar-thin space-y-4 p-4 "
>
{/* Messages */}

{messages?.messages.length===0 && <div className="flex items-center justify-center h-full ">
    <p className="text-zinc-600 text-small font-mono ">
        No messages yet. Say hi! 👋
    </p>
    </div>}
    {messages?.messages.map((msg)=>(
               <div key={msg.id} className="flex flex-col items-start">
                <div className="max-w-[80%] group">
                    <div className="items-baseline gap-3 mb-1">
<span className={
    `text-xs font-bold ${msg.sender===username ? 'text-green-500':'text-blue-500'}`
}>
    {msg.sender===username ? 'You' : msg.sender}
</span>
<span className="text-[10px] text-zinc-600 ">
    {format(msg.timestamp,"HH:mm:ss") }
</span>
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed break-all ">
{msg.text}
                    </p>

                </div>



               </div>
               ))}

   </div>
   <div className="border-t border-zinc-800 p-4 bg-zinc-900/30 ">
<div className="flex  gap-4 ">
    <div className="flex-1 relative group">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-green-500 animate-pulse">
            {">"}
        </span>
        <input value={input} onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e)=>{if(e.key=="Enter" && input.trim()){
          sendMessage({text:input})
inputRef.current?.focus();
        }}}
        type="text" placeholder="Type your message..." className="w-full bg-black border border-zinc-800 focus:border-zinc-700 focus:outline-none transition-colors text-zinc-100 placeholder:text-zinc-700 py-3 pl-8 pr-4 text-sm " autoFocus />
    </div>

<button onClick={()=>{sendMessage({text:input})
inputRef.current?.focus();
}} 
disabled={!input.trim() || isPending}
className="bg-zinc-800 text-zinc-400 px-6 text-sm font-bold hover:text-zinc-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ">
SEND

</button>
</div>
   </div>
    </main>
}
export default Page;