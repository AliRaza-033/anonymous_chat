<div align="center">

# 🔐 Anonymous Chat

### Secure, Anonymous, Self-Destructing Chat Rooms

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-anonymous--chat--free.vercel.app-22c55e?style=for-the-badge)](https://anonymous-chat-free.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

<br />

<img src="public/anonymous-chat.svg" alt="Anonymous Chat Logo" width="120" height="120" />

<br />

**Create private chat rooms that self-destruct after 10 minutes. No sign-up required. No data stored permanently.**

[**🔗 Try Live Demo**](https://anonymous-chat-free.vercel.app) · [**🐛 Report Bug**](https://github.com/AliRaza-033/anonymous_chat/issues) · [**✨ Request Feature**](https://github.com/AliRaza-033/anonymous_chat/issues)

</div>

---

## ✨ Features

<table>
  <tr>
    <td align="center" width="33%">
      <img src="https://img.icons8.com/fluency/48/lock.png" width="40"/>
      <br /><b>Private Rooms</b>
      <br />Create secure chat rooms with unique IDs
    </td>
    <td align="center" width="33%">
      <img src="https://img.icons8.com/fluency/48/time-machine.png" width="40"/>
      <br /><b>Auto Self-Destruct</b>
      <br />Rooms expire automatically after 10 minutes
    </td>
    <td align="center" width="33%">
      <img src="https://img.icons8.com/fluency/48/chat.png" width="40"/>
      <br /><b>Real-time Messaging</b>
      <br />Instant message delivery via WebSockets
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <img src="https://img.icons8.com/fluency/48/user-shield.png" width="40"/>
      <br /><b>Anonymous Identity</b>
      <br />Auto-generated usernames for privacy
    </td>
    <td align="center" width="33%">
      <img src="https://img.icons8.com/fluency/48/delete-forever.png" width="40"/>
      <br /><b>Manual Destroy</b>
      <br />Destroy rooms instantly when needed
    </td>
    <td align="center" width="33%">
      <img src="https://img.icons8.com/fluency/48/share.png" width="40"/>
      <br /><b>Easy Sharing</b>
      <br />Copy room link with one click
    </td>
  </tr>
</table>

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 16 (App Router, Turbopack) |
| **Language** | TypeScript 5.0 |
| **Backend** | Elysia.js + Eden Treaty |
| **Database** | Redis (Upstash) |
| **Real-time** | Upstash Realtime (WebSockets) |
| **Styling** | Tailwind CSS v4 |
| **UI Components** | shadcn/ui + Radix UI |
| **Animations** | Framer Motion |
| **State Management** | TanStack Query (React Query) |
| **Validation** | Zod |
| **Runtime** | Bun |
| **Deployment** | Vercel |

---

## 🚀 Live Demo

**👉 [https://anonymous-chat-free.vercel.app](https://anonymous-chat-free.vercel.app)**

### How It Works:

1. **Create a Room** - Click "Create Secure Room" to generate a private chat room
2. **Share the Link** - Copy the room URL and share it with your chat partner
3. **Chat Anonymously** - Messages are delivered in real-time with auto-generated usernames
4. **Auto-Destruct** - Room and all messages are permanently deleted after 10 minutes

---

## 📸 Screenshots

<div align="center">

### Homepage
*Sleek dark interface with animated sparkles background*

### Chat Room
*Real-time messaging with countdown timer and destruct option*

</div>

---

## 🏃 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (v1.0 or higher)
- [Upstash Redis](https://upstash.com/) account (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AliRaza-033/anonymous_chat.git
   cd anonymous_chat
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Add your Upstash credentials:
   ```env
   UPSTASH_REDIS_REST_URL=your_redis_url
   UPSTASH_REDIS_REST_TOKEN=your_redis_token
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   bun dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

---

## 📁 Project Structure

```
anonymous_chat/
├── public/                 # Static assets
│   └── anonymous-chat.svg  # App icon
├── src/
│   ├── app/
│   │   ├── api/           # Elysia.js API routes
│   │   │   └── [[...slugs]]/
│   │   │       ├── route.ts    # Room & message handlers
│   │   │       └── auth.ts     # Auth middleware
│   │   ├── room/
│   │   │   └── [roomId]/  # Dynamic chat room page
│   │   ├── page.tsx       # Homepage
│   │   └── layout.tsx     # Root layout with providers
│   ├── components/
│   │   ├── ui/            # shadcn/ui components
│   │   └── providers.tsx  # React Query provider
│   ├── hooks/             # Custom React hooks
│   └── lib/               # Utilities & clients
│       ├── client.ts      # Eden Treaty API client
│       ├── redis.ts       # Upstash Redis client
│       └── realtime.ts    # Realtime WebSocket setup
├── .env.example           # Environment variables template
└── package.json
```

---

## ⚙️ Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST API URL | ✅ |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST API Token | ✅ |
| `NEXT_PUBLIC_SITE_URL` | Production URL (for API calls) | ✅ (Production) |

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/AliRaza-033/anonymous_chat)

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

<div align="center">

**Ali Raza**

[![GitHub](https://img.shields.io/badge/GitHub-AliRaza--033-181717?style=for-the-badge&logo=github)](https://github.com/AliRaza-033)

*Built with ❤️ using Next.js and Upstash*

</div>

---

<div align="center">

### ⭐ Star this repository if you found it helpful!

</div>
