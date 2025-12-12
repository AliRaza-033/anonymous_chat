# Anonymous Chat

A private, self-destructing chat room application with real-time messaging capabilities.

## Features

- 🔒 **Private Rooms**: Create secure chat rooms with unique IDs
- ⏱️ **Self-Destruct**: Rooms automatically expire after 10 minutes
- 💬 **Real-time Messaging**: Instant message delivery using WebSockets
- 👤 **Anonymous Identity**: Auto-generated usernames for privacy
- 🗑️ **Manual Destroy**: Option to destroy rooms immediately
- 📋 **Copy Room Link**: Easy sharing of room URLs

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Backend**: Elysia.js API routes
- **Database**: Redis (Upstash)
- **Real-time**: Upstash Realtime
- **Styling**: Tailwind CSS
- **State Management**: TanStack Query (React Query)

## Getting Started

First, install dependencies:

```bash
bun install
```

Then, run the development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment Variables

Create a `.env.local` file with the following variables:

```env
UPSTASH_REDIS_REST_URL=your_redis_url
UPSTASH_REDIS_REST_TOKEN=your_redis_token
```

## Project Structure

- `/src/app` - Next.js app routes
- `/src/components` - React components
- `/src/lib` - Client libraries and utilities
- `/src/hooks` - Custom React hooks
- `/src/app/api` - API routes with Elysia.js

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).
