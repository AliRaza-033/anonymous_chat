"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useState } from "react"
import { RealtimeProvider } from "@upstash/realtime/client"
import { ThemeProvider } from "@/components/theme-provider"

export const Providers=({children}:{children: React.ReactNode})=>{
const [queryClient]=useState(()=>new QueryClient())
return (
<ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      forcedTheme="dark"
      disableTransitionOnChange
    >
<RealtimeProvider>
<QueryClientProvider client={queryClient}>
    {children}
    </QueryClientProvider>  
    </RealtimeProvider>
    </ThemeProvider>
)
}