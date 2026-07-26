# 🌍 Tourora - Travel & Tour Management Platform

A modern, responsive, and feature-rich travel booking and destination discovery platform built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Shadcn UI**.

---

## ✨ Features

- 🛫 **Destination & Package Discovery**: Explore curated travel packages with location, duration, pricing, and category filters.
- 📖 **Travel Stories & Insights Blog**: Integrated blog hub with category filtering and search functionality.
- 🎨 **Modern UI/UX**: Built with Shadcn UI components, responsive grids, Lucide icons, and full dark mode compatibility.
- ⚡ **Optimized Performance**: Next.js App Router with Turbopack for ultra-fast local development and optimal image loading (`next/image`).
- 📧 **Interactive Promos & Newsletter**: Special deals banner with newsletter signup module.
- 🚫 **Custom 404 Page**: User-friendly fallback error handling.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router & Turbopack)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [Shadcn UI](https://ui.shadcn.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Images:** [Unsplash API](https://unsplash.com/)

---

## learning:

* **Next.js Configuration:** How to whitelist external domain hosts in `next.config.js` to securely serve images with `next/image`.
* **Defensive Data Handling:** Techniques to prevent runtime crashes by using default fallbacks and strict TypeScript interfaces for API data.
* **Advanced CSS Layering:** How stacking contexts (`isolate`) and `z-index` work together to reliably position background images behind text and overlays.
* **Component Design:** Building responsive, modern travel interfaces using Tailwind CSS, Shadcn UI, and Lucide React icons.
* **Full-Stack Architecture:** How to fetch dynamic JSON data, structure App Router pages, and write clean project documentation.

## 🚀 Getting Started

### 1. Prerequisites

Make sure you have Node.js installed on your machine:
- **Node.js**: `v18.x` or higher
- **npm**, **yarn**, **pnpm**, or **bun**

### 2. Clone the Repository

```bash
git clone [https://github.com/your-username/caretrust-bank.git](https://github.com/your-username/caretrust-bank.git)
cd caretrust-bank
3. Install Dependencies
Bash
npm install
# or
yarn install
# or
pnpm install
4. Configure next.config.js
Ensure external image domains (like Unsplash) are authorized in your next.config.js:

JavaScript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
    ],
  },
};

module.exports = nextConfig;
5. Run the Development Server
Start the local development server:

Bash
npm run dev
# or
yarn dev
# or
pnpm dev
Open http://localhost:3000 in your browser to view the application.

📁 Project Structure
Plaintext
├── public/
│   └── blogs.json            # Mock JSON data for travel blogs
├── src/
│   ├── app/
│   │   ├── blogs/            # Blog listing & single post pages
│   │   ├── not-found.tsx     # Custom 404 Error Page
│   │   ├── layout.tsx        # Global Layout
│   │   └── page.tsx          # Homepage
│   ├── components/
│   │   ├── ui/               # Shadcn UI primitives (Button, Card, Input)
│   │   ├── DealsSection.tsx  # Promo deals card component
│   │   ├── SubscribeSection.tsx # Promo & Newsletter component
│   │   └── PopularBlogsSection.tsx # Grid gallery component for blogs
│   └── types/
│       └── product.ts        # TypeScript interfaces
├── next.config.js            # Next.js configuration
├── tailwind.config.js        # Tailwind CSS config
└── package.json

📜 Available Scripts
npm run dev - Starts the development server with Turbopack.

npm run build - Builds the application for production.

npm run start - Runs the built production application.

npm run lint - Runs ESLint to check for code issues.