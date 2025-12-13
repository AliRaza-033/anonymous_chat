import type { Metadata } from "next";
import {  JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  title: "anonymous_chat - Secure Self-Destructing Chat Rooms",
  description: "Create secure, anonymous, self-destructing chat rooms with end-to-end privacy. Messages auto-delete after 1 hour. No registration required.",
  keywords: ["anonymous chat", "secure messaging", "self-destructing messages", "private chat", "encrypted chat", "temporary chat room"],
  authors: [{ name: "Ali Raza", url: "https://github.com/AliRaza-033" }],
  creator: "Ali Raza",
  publisher: "Ali Raza",
  robots: "index, follow",
  icons: {
    icon: "/anonymous-chat.svg",
    apple: "/anonymous-chat.svg",
  },
  openGraph: {
    title: "anonymous_chat - Secure Self-Destructing Chat Rooms",
    description: "Create secure, anonymous, self-destructing chat rooms with end-to-end privacy. No registration required.",
    type: "website",
    locale: "en_US",
    siteName: "anonymous_chat",
    images: ["/anonymous-chat.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "anonymous_chat - Secure Self-Destructing Chat Rooms",
    description: "Create secure, anonymous, self-destructing chat rooms with end-to-end privacy.",
    creator: "@AliRaza",
    images: ["/anonymous-chat.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jetBrainsMono.variable}  antialiased`}
      >
      <Providers>  {children}
        </Providers>
      </body>
    </html>
  );
}
