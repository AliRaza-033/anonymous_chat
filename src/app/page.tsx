"use client";

import { useMutation } from "@tanstack/react-query";
import { client } from "@/lib/client";
import { useRouter, useSearchParams } from "next/navigation";
import { useUsername } from "@/hooks/use-username";
import { Suspense, useState } from "react";
import { SparklesCore } from "@/components/custom/sparkles";
import { Space_Grotesk } from 'next/font/google';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Sparkles, Lock, Shield, Clock as ClockIcon, Users, Github, Info } from "lucide-react";
import { motion } from "framer-motion";

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'] });

const Page = () => {
  return (
    <Suspense>
      <Lobby />
    </Suspense>
  );
};

function Lobby() {
  const { username } = useUsername();
  const router = useRouter();
  const searchParams = useSearchParams();
  const wasDestroyed = searchParams.get("destroyed") === "true";
  const error = searchParams.get("error");
  const [open, setOpen] = useState(false);

  const [isNavigating, setIsNavigating] = useState(false);

  const { mutate: createRoom, isPending } = useMutation({
    mutationFn: async () => {
      const res = await client.room.create.post();
      if (res.status === 200) {
        setOpen(false);
        setIsNavigating(true);
        // Mark user as creator in sessionStorage
        if (typeof window !== "undefined") {
          sessionStorage.setItem(`creator_${res.data?.roomId}`, "true");
        }
        router.push(`/room/${res.data?.roomId}`);
      }
    },
  });

  return (
    <div className="h-screen relative w-full bg-black dark:bg-black flex flex-col items-center justify-center overflow-hidden">
      {/* Navigation Loader */}
      {isNavigating && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="h-16 w-16 text-green-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </motion.svg>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-zinc-400 text-sm font-medium"
            >
              Creating secure room...
            </motion.p>
          </motion.div>
        </div>
      )}

     
      <motion.a
        href="https://github.com/AliRaza-033"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed top-4 left-4 z-50"
      >
        <Button
          variant="outline"
          size="sm"
          className="bg-zinc-900/80 hover:bg-zinc-800/80 border-zinc-800 backdrop-blur-sm flex items-center gap-2"
        >
          <Github className="h-4 w-4" />
          <span className="hidden sm:inline">GitHub</span>
        </Button>
      </motion.a>

     
      <div className="w-full absolute inset-0 h-screen">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={100}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />
      </div>

     
      <div className="absolute top-20 sm:top-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4">
        {wasDestroyed && (
          <Alert variant="destructive" className="bg-red-950/50 border-red-900 backdrop-blur-sm shadow-xl">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <p className="font-bold">ROOM DESTROYED</p>
              <p className="text-xs mt-1">All messages were permanently deleted.</p>
            </AlertDescription>
          </Alert>
        )}
        {error === "room-not-found" && (
          <Alert variant="destructive" className="bg-red-950/50 border-red-900 backdrop-blur-sm">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <p className="font-bold">ROOM NOT FOUND</p>
              <p className="text-xs mt-1">The room does not exist or has expired.</p>
            </AlertDescription>
          </Alert>
        )}
        {error === "room-full" && (
          <Alert variant="destructive" className="bg-red-950/50 border-red-900 backdrop-blur-sm">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <p className="font-bold">ROOM FULL</p>
              <p className="text-xs mt-1">The room you are trying to access is full.</p>
            </AlertDescription>
          </Alert>
        )}
      </div>

    
      <div className="relative z-20 flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className={`${spaceGrotesk.className} text-4xl sm:text-5xl md:text-7xl lg:text-9xl font-bold text-center text-white tracking-tighter mb-4 px-4`}
        >
          <motion.span 
            animate={{ 
              color: ["#4ade80", "#22c55e", "#16a34a", "#22c55e", "#4ade80"],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block"
          >
            &gt;
          </motion.span> anonymous_chat
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-center text-slate-400 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-md px-6"
        >
          Secure, anonymous, self-destructing chat rooms
        </motion.p>

       
        <div className="w-full max-w-md relative mb-6 sm:mb-8">
          <div className="absolute inset-x-20 top-0 bg-linear-to-r from-transparent via-emerald-500 to-transparent h-0.5 w-3/4 blur-sm mx-auto" />
          <div className="absolute inset-x-20 top-0 bg-linear-to-r from-transparent via-emerald-500 to-transparent h-px w-3/4 mx-auto" />
          <div className="absolute inset-x-60 top-0 bg-linear-to-r from-transparent via-green-500 to-transparent h-1.25 w-1/4 blur-sm mx-auto" />
          <div className="absolute inset-x-60 top-0 bg-linear-to-r from-transparent via-green-500 to-transparent h-px w-1/4 mx-auto" />
        </div>

       
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                size="lg" 
                className="relative group overflow-hidden bg-linear-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold text-base px-8 py-6 h-auto shadow-2xl shadow-green-900/50 border border-green-500/20"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="mr-2"
                >
                  <Sparkles className="h-5 w-5" />
                </motion.div>
                Create Secure Room
              </Button>
            </motion.div>
          </DialogTrigger>
          <DialogContent className="sm:max-w-125 bg-zinc-950 border-zinc-800 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-white flex items-center gap-2">
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <Lock className="h-6 w-6 text-green-500" />
                </motion.div>
                Create Anonymous Room
              </DialogTitle>
              <DialogDescription className="text-zinc-400">
                A secure, self-destructing chat room will be created for you
              </DialogDescription>
            </DialogHeader>
            <Card className="border-zinc-800 bg-zinc-900/50">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-zinc-300">Your Anonymous Identity</CardTitle>
                <CardDescription className="text-xs text-zinc-500">
                  This is how you&apos;ll appear in the chat
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-zinc-400">Username</Label>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-zinc-950 border border-zinc-800 p-3 rounded-md text-sm text-zinc-300 font-mono">
                      {username}
                    </div>
                  </div>
                </div>

                <div className="bg-zinc-950/50 border border-zinc-800 rounded-lg p-4 space-y-3">
                  <h4 className="text-sm font-semibold text-green-400 flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Privacy Features
                  </h4>
                  <motion.ul className="text-xs text-zinc-400 space-y-2">
                    <motion.li 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                      className="flex items-center gap-2"
                    >
                      <ClockIcon className="h-3 w-3 text-green-500" />
                      Room auto-destructs after 10 minutes
                    </motion.li>
                    <motion.li 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="flex items-center gap-2"
                    >
                      <Lock className="h-3 w-3 text-green-500" />
                      All messages permanently deleted
                    </motion.li>
                    <motion.li 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      className="flex items-center gap-2"
                    >
                      <Users className="h-3 w-3 text-green-500" />
                      Maximum 2 participants
                    </motion.li>
                    <motion.li 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                      className="flex items-center gap-2"
                    >
                      <Shield className="h-3 w-3 text-green-500" />
                      No data retention
                    </motion.li>
                  </motion.ul>
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    onClick={() => createRoom()} 
                    disabled={isPending}
                    className="w-full bg-linear-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold shadow-lg hover:shadow-xl transition-all"
                    size="lg"
                  >
                    {isPending ? (
                      <>
                        <motion.svg 
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="-ml-1 mr-3 h-5 w-5 text-white" 
                          xmlns="http://www.w3.org/2000/svg" 
                          fill="none" 
                          viewBox="0 0 24 24"
                        >
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </motion.svg>
                        Creating Room...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-5 w-5" />
                        Create Room Now
                      </>
                    )}
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </DialogContent>
        </Dialog>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 text-center z-20 px-4"
      >
        <p className="text-zinc-600 text-[10px] sm:text-xs flex items-center gap-1.5 sm:gap-2 flex-wrap justify-center">
          <Info className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
          Created by{" "}
          <a
            href="https://github.com/AliRaza-033"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-500 hover:text-green-400 transition-colors underline underline-offset-2"
          >
            Ali Raza
          </a>
        </p>
      </motion.div>
    </div>
  );
}

export default Page;
