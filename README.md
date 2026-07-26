# 🌍 Tourora - Travel & Tour Management Platform

A modern, responsive, and feature-rich travel booking and destination discovery platform built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Shadcn UI**.

---

## ✨ Features

- 🛫 **Destination & Package Discovery**
  - Explore curated travel packages.
  - Filter by destination, category, duration, and price.

- 📖 **Travel Stories & Blog**
  - Browse travel articles and destination guides.
  - Search and filter blogs by category.

- 🎨 **Modern UI/UX**
  - Responsive design.
  - Built with Shadcn UI components.
  - Lucide React icons.
  - Dark mode support.

- ⚡ **Optimized Performance**
  - Next.js 16 App Router.
  - Turbopack for fast development.
  - Optimized images using `next/image`.

- 📧 **Newsletter & Promotions**
  - Promotional offers section.
  - Newsletter subscription module.

- 🚫 **Custom 404 Page**
  - Friendly error page for invalid routes.

---

# 🛠️ Tech Stack

| Technology | Description |
|------------|-------------|
| **Framework** | Next.js 16 (App Router & Turbopack) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **UI Library** | Shadcn UI |
| **Icons** | Lucide React |
| **Images** | Unsplash |

---

# 📚 What I Learned

Throughout this project, I gained experience with:

- Configuring **Next.js** to securely load external images using `remotePatterns`.
- Building reusable and responsive components with **Shadcn UI** and **Tailwind CSS**.
- Using **TypeScript interfaces** for safer API data handling.
- Preventing runtime errors with defensive coding techniques.
- Understanding CSS stacking contexts (`isolate`) and `z-index`.
- Structuring applications using the **Next.js App Router**.
- Creating modern documentation and scalable project architecture.

---

# 🚀 Getting Started

## Prerequisites

Make sure you have installed:

- Node.js **v18** or later
- npm / yarn / pnpm / bun

---

## Installation

### Clone the repository

```bash
git clone https://github.com/your-username/tourora.git
cd tourora
```

### Install dependencies

```bash
npm install
```

or

```bash
yarn install
```

or

```bash
pnpm install
```

---

## Configure `next.config.js`

Allow external image domains.

```js
/** @type {import('next').NextConfig} */

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
  },
};

module.exports = nextConfig;
```

---

## Run Development Server

```bash
npm run dev
```

Then visit:

```
http://localhost:3000
```

---

# 📁 Project Structure

```text
public/
│
├── blogs.json                 # Mock blog data

src/
│
├── app/
│   ├── blogs/
│   ├── not-found.tsx
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── ui/
│   ├── DealsSection.tsx
│   ├── SubscribeSection.tsx
│   └── PopularBlogsSection.tsx
│
├── types/
│   └── product.ts

next.config.js
tailwind.config.js
package.json
```

---

# 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

# 🎯 Future Improvements

- 🔐 User Authentication
- ❤️ Wishlist & Favorites
- 💳 Online Payment Integration
- 📍 Interactive Maps
- ⭐ Reviews & Ratings
- 🌐 Multi-language Support
- 📱 Progressive Web App (PWA)

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature-name
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push your branch.

```bash
git push origin feature-name
```

5. Open a Pull Request.

---

# 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Shihab Ul Islam**

- GitHub: https://github.com/shihab-5

---

⭐ If you found this project helpful, don't forget to **star** the repository!