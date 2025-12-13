"use client";

import { useUsername } from "@/hooks/use-username";
import { client } from "@/lib/client";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { useRealtime } from "@/lib/realtime-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Send, Copy, Check, Bomb, Clock, Users, MessageCircle, Hash, Share2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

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
    
    // Check if this is a new room (creator) by checking sessionStorage
    const isCreator = typeof window !== "undefined" && sessionStorage.getItem(`creator_${roomId}`) === "true";
const {data:ttlData}=useQuery({
    queryKey:["ttl",roomId],
    queryFn:async()=>{
const res=await client.room.ttl.get({query:{roomId}})
return res.data?.ttl ?? null;
    }
})
    const [copyStatus,setCopyStatus]=useState("COPY");
    const [timeRemaining,setTimeRemaining]=useState<number | null>(null);
    const [isDestructOpen, setIsDestructOpen] = useState(false);
    const [showWelcomeDialog, setShowWelcomeDialog] = useState(isCreator);
    const [shareCopyStatus, setShareCopyStatus] = useState<"idle" | "copied">("idle");
    const [roomUrl, setRoomUrl] = useState("");
    const MAX_CHARS = 1000;
    const charCount = input.length;
    const isOverLimit = charCount > MAX_CHARS;
     
    // Set room URL after component mounts with slight delay to ensure page is fully rendered
    useEffect(() => {
        const timer = setTimeout(() => {
            if (typeof window !== "undefined") {
                const origin = window.location.origin;
                setRoomUrl(`${origin}/room/${roomId}`);
            }
        }, 100);
        return () => clearTimeout(timer);
    }, [roomId]);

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
        const res = await client.room.delete(null,{query:{roomId}})
        return res;
    },
    onSuccess: () => {
        router.push("/?destroyed=true");
    },
    onError: (error) => {
        console.error("Failed to destroy room:", error);
        setIsDestructOpen(false);
        router.push("/?destroyed=true");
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

    const handleShareLink = async () => {
        const shareUrl = roomUrl || window.location.href;
        if (navigator.share) {
            try {
                await navigator.share({
                    title: "Join Anonymous Chat Room",
                    text: `Join my secure chat room: ${roomId}`,
                    url: shareUrl,
                });
            } catch {
                // User cancelled or error occurred
            }
        } else {
            // Fallback to copy
            navigator.clipboard.writeText(shareUrl);
            setShareCopyStatus("copied");
            setTimeout(() => setShareCopyStatus("idle"), 2000);
        }
    };

  return <main className="flex min-h-screen flex-col h-screen overflow-hidden bg-linear-to-br from-zinc-950 via-black to-zinc-950">
   {/* Welcome Dialog */}
   <Dialog open={showWelcomeDialog} onOpenChange={setShowWelcomeDialog}>
        <DialogContent className="bg-zinc-950 border-zinc-800 max-w-[calc(100%-2rem)] sm:max-w-md">
            <button
                onClick={() => setShowWelcomeDialog(false)}
                className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
            >
                <X className="h-4 w-4 text-zinc-400" />
                <span className="sr-only">Close</span>
            </button>
            <DialogHeader>
                <DialogTitle className="text-green-500 flex items-center gap-2 text-lg sm:text-xl pr-8">
                    <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
                    Room Created Successfully!
                </DialogTitle>
                <DialogDescription className="text-zinc-400 text-sm sm:text-base">
                    Share this link with others to start chatting securely. This room will self-destruct after {ttlData ? Math.round(ttlData / 60) : "--"} minutes.
                </DialogDescription>
            </DialogHeader>
            <div className="space-y-3 mt-4">
                {/* Room Link Display */}
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-3 sm:p-4">
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Room Link</p>
                    <p className="text-green-500 font-mono text-xs sm:text-sm break-all">
                        {roomUrl || "Loading..."}
                    </p>
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2">
                    <Button
                        onClick={() => {
                            navigator.clipboard.writeText(roomUrl);
                            setShareCopyStatus("copied");
                            setTimeout(() => {
                                setShareCopyStatus("idle");
                                setShowWelcomeDialog(false);
                            }, 1500);
                        }}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white gap-2 h-10 sm:h-11 text-sm sm:text-base"
                    >
                        {shareCopyStatus === "copied" ? (
                            <><Check className="h-4 w-4" /> Copied!</>
                        ) : (
                            <><Copy className="h-4 w-4" /> Copy Link</>
                        )}
                    </Button>
                    <Button
                        onClick={handleShareLink}
                        variant="outline"
                        className="flex-1 border-zinc-700 hover:bg-zinc-800 gap-2 h-10 sm:h-11 text-sm sm:text-base"
                    >
                        <Share2 className="h-4 w-4" />
                        Share
                    </Button>
                </div>

                {/* Info Badge */}
                <div className="flex items-center gap-2 bg-amber-950/20 border border-amber-500/30 rounded-lg p-2.5 sm:p-3">
                    <Clock className="h-4 w-4 text-amber-500 shrink-0" />
                    <p className="text-xs sm:text-sm text-amber-200/90">
                        Messages will be deleted automatically after {ttlData ? Math.round(ttlData / 60) : "--"} minutes
                    </p>
                </div>
            </div>
        </DialogContent>
    </Dialog>
   
   <header className="border-b border-zinc-800/50 backdrop-blur-md bg-zinc-900/80 p-2 sm:p-3 shadow-lg flex-shrink-0">
<div className="flex items-center justify-between max-w-7xl mx-auto w-full gap-1.5 sm:gap-2">
{/* Left: Room Info - Simplified for mobile */}
<div className="flex items-center gap-1.5 sm:gap-3 flex-1 min-w-0">
    <div className="flex flex-col min-w-0 flex-1">
<span className="text-[8px] sm:text-xs text-zinc-500 uppercase tracking-wider flex items-center gap-0.5">
<Hash className="h-2 w-2 sm:h-3 sm:w-3" />
<span className="hidden sm:inline">Room</span>
</span>
<div className="flex items-center gap-0.5 sm:gap-1 mt-0.5 min-w-0">
<span className="font-bold text-green-500 font-mono text-[9px] sm:text-sm truncate">{roomId}</span>
<Button 
  onClick={()=>copyLink()} 
  variant="ghost" 
  size="sm"
  className="h-4 sm:h-6 px-0.5 sm:px-2 text-[8px] sm:text-xs flex-shrink-0"
>
    {copyStatus === "COPIED" ? <Check className="h-2 w-2 sm:h-3 sm:w-3" /> : <Copy className="h-2 w-2 sm:h-3 sm:w-3" />}
    <span className="hidden sm:inline ml-1">{copyStatus}</span>
</Button>
</div>
    </div>
<div className="h-5 sm:h-7 w-px bg-zinc-800 flex-shrink-0"></div>

<div className="flex flex-col items-center flex-shrink-0">
<span className="text-[8px] sm:text-xs text-zinc-500 uppercase tracking-wider flex items-center gap-0.5">
<Clock className="h-2 w-2 sm:h-3 sm:w-3" />
<span className="hidden sm:inline">Time</span>
</span>
<Badge 
  variant="outline" 
  className={`text-[9px] sm:text-sm font-bold font-mono mt-0.5 px-1 sm:px-2 h-4 sm:h-auto border ${(timeRemaining ?? ttlData) !== null && (timeRemaining ?? ttlData)! <= 60 ? 'text-red-500 border-red-500/50 bg-red-950/20':'text-amber-500 border-amber-500/50 bg-amber-950/20'}`}
>
{(timeRemaining ?? ttlData)!==null ? formatTimeRemaining((timeRemaining ?? ttlData)!):"--:--"}
</Badge>
</div>

</div>

{/* Right: Destruct Button */}
<AlertDialog open={isDestructOpen} onOpenChange={setIsDestructOpen}>
  <AlertDialogTrigger asChild>
    <Button 
      variant="destructive"
      size="sm"
      className="flex items-center gap-1 sm:gap-2 h-6 sm:h-8 text-[9px] sm:text-sm px-2 sm:px-3 flex-shrink-0"
    >
      <Bomb className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" />
      <span className="hidden xs:inline">Destruct</span>
    </Button>
  </AlertDialogTrigger>
  <AlertDialogContent className="bg-zinc-950 border-zinc-800">
    <AlertDialogHeader>
      <AlertDialogTitle className="text-red-500 flex items-center gap-2">
        <Bomb className="h-5 w-5" />
        Destroy Room?
      </AlertDialogTitle>
      <AlertDialogDescription className="text-zinc-400">
        This will permanently delete all messages and close the room for all participants. This action cannot be undone.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel className="border-zinc-800">Cancel</AlertDialogCancel>
      <AlertDialogAction
        onClick={() => {
          destroyRoom();
          setIsDestructOpen(false);
        }}
        className="bg-red-600 hover:bg-red-700"
      >
        <Bomb className="h-4 w-4 mr-2" />
        Yes, Destroy Room
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
</div>
   </header>



   <ScrollArea className="flex-1 px-3 sm:px-6 max-w-7xl mx-auto w-full overflow-y-auto">
   <div className="space-y-3 sm:space-y-4 py-3 sm:py-6">
{/* Messages */}
<AnimatePresence mode="popLayout">
{messages?.messages.length===0 && (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    className="flex items-center justify-center min-h-[40vh] sm:h-[60vh]"
  >
    <Card className="bg-zinc-900/50 border-zinc-800 p-8 sm:p-12 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-3 sm:gap-4">
        <motion.div
          animate={{ 
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1.1, 1]
          }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
        >
          <MessageCircle className="h-12 w-12 sm:h-16 sm:w-16 text-zinc-600" />
        </motion.div>
        <p className="text-zinc-500 text-xs sm:text-sm font-mono text-center">
          No messages yet. Say hi! 👋
        </p>
      </div>
    </Card>
  </motion.div>
)}
    {messages?.messages.map((msg, index)=>(
      <motion.div
        key={msg.id}
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ 
          type: "spring",
          stiffness: 500,
          damping: 30,
          delay: index * 0.05
        }}
        className={`flex ${msg.sender === username ? 'justify-end' : 'justify-start'}`}
      >
                <div className={`max-w-[75%] ${msg.sender === username ? 'items-end' : 'items-start'} flex flex-col group`}>
                    <div className="flex items-baseline gap-2 mb-1.5 px-1">
<span className={
    `text-xs font-bold flex items-center gap-1.5 ${msg.sender===username ? 'text-green-400':'text-blue-400'}`
}>
    <Hash className="h-3 w-3" />
    {msg.sender===username ? 'You' : msg.sender}
</span>
<Separator orientation="vertical" className="h-3 bg-zinc-700" />
<span className="text-[10px] text-zinc-600 font-mono">
    {format(msg.timestamp,"HH:mm:ss") }
</span>
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                    <Card className={`p-4 shadow-lg transition-all group-hover:shadow-xl ${
                      msg.sender === username 
                        ? 'bg-linear-to-br from-green-950/40 to-green-900/20 border-green-900/50 group-hover:border-green-800/70' 
                        : 'bg-linear-to-br from-zinc-900/60 to-zinc-950/40 border-zinc-800 group-hover:border-zinc-700'
                    }`}>
                    <p className="text-sm text-zinc-200 leading-relaxed wrap-break-word">
{msg.text}
                    </p>
                    </Card>
                    </motion.div>

                </div>
      </motion.div>
               ))}
</AnimatePresence>

   </div>
   </ScrollArea>
   <div className="border-t border-zinc-800/50 p-2 sm:p-4 bg-zinc-900/50 backdrop-blur-sm flex-shrink-0">
   <div className="max-w-7xl mx-auto w-full">
<div className="flex gap-2 sm:gap-3">
    <div className="flex-1 space-y-1 sm:space-y-2">
        <Input 
        value={input} 
        onChange={(e) => {
          if(e.target.value.length <= MAX_CHARS) {
            setInput(e.target.value)
          }
        }}
        onKeyDown={(e)=>{if(e.key==="Enter" && input.trim() && !isOverLimit){
          sendMessage({text:input})
inputRef.current?.focus();
        }}}
        ref={inputRef}
        type="text" 
        placeholder="Type your message..." 
        className="flex-1 bg-zinc-950 border-zinc-800 focus-visible:border-green-500 text-zinc-100 placeholder:text-zinc-600 transition-all h-9 sm:h-10 text-sm"
        autoFocus 
        />
        <div className="flex items-center justify-between px-1">
          <span className={`text-[10px] sm:text-xs ${isOverLimit ? 'text-red-500 font-bold' : charCount > 800 ? 'text-amber-500' : 'text-zinc-600'}`}>
            {charCount} / {MAX_CHARS}
          </span>
          {isOverLimit && <span className="text-[10px] sm:text-xs text-red-500 animate-pulse">Limit exceeded!</span>}
        </div>
    </div>

<Button 
onClick={()=>{sendMessage({text:input})
inputRef.current?.focus();
}} 
disabled={!input.trim() || isPending || isOverLimit}
size="lg"
className="bg-linear-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white transition-all hover:scale-105 active:scale-95 h-9 sm:h-11 px-3 sm:px-4 text-xs sm:text-sm"
>
{isPending ? (
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
  >
    <Send className="h-3 w-3 sm:h-4 sm:w-4" />
  </motion.div>
) : (
  <Send className="h-3 w-3 sm:h-4 sm:w-4" />
)}
<span className="ml-1 sm:ml-2">SEND</span>
</Button>
</div>
</div>
   </div>
    </main>
}
export default Page;