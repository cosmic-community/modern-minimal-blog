# Modern Minimal Blog

![Modern Minimal Blog](https://imgix.cosmicjs.com/874645e0-fe25-11f0-a969-0bcd7c3c4c42-photo-1633356122544-f134324a6cee-1769809758408.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A beautifully crafted, modern minimal blog built with Next.js 16 and Cosmic CMS. Features seamless dark/light mode, category filtering, author profiles, and a typography-first design approach.

## Features

- 🌓 **Dark/Light Mode** - System-aware with manual toggle and persistent preference
- 📱 **Fully Responsive** - Mobile-first design that looks great everywhere
- 🏷️ **Category Filtering** - Browse posts by topic with color-coded badges
- 👤 **Author Pages** - Dedicated profiles showcasing each author's work
- ⭐ **Featured Posts** - Hero section highlighting your best content
- 📖 **Beautiful Reading Experience** - Clean typography with markdown support
- ⚡ **Server-Side Rendering** - Optimized performance with Next.js 16
- 🎨 **Modern Design** - Minimalist aesthetic with subtle animations

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=697d27074678c20337c84372&clone_repository=697d66d6706389f7552a9f27)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> No content model prompt provided - app built from existing content structure

### Code Generation Prompt

> "Blog, Next.js, light / dark mode, modern minimal"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- **Framework**: [Next.js 16](https://nextjs.org/) - React framework with App Router
- **CMS**: [Cosmic](https://www.cosmicjs.com/docs) - Headless CMS for content management
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **Typography**: [Inter Font](https://fonts.google.com/specimen/Inter) - Modern sans-serif typeface
- **Icons**: Custom SVG icons for theme toggle and social links
- **Deployment**: Optimized for [Vercel](https://vercel.com/)

## Getting Started

### Prerequisites

- Node.js 18+ or Bun runtime
- A Cosmic account with your blog content

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set up environment variables (see below)
4. Run the development server:
   ```bash
   bun dev
   ```
5. Open [http://localhost:3000](http://localhost:3000)

### Environment Variables

Create a `.env.local` file with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

### Fetching Blog Posts

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: posts } = await cosmic.objects
  .find({ type: 'blog-posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a Single Post

```typescript
const { object: post } = await cosmic.objects
  .findOne({ type: 'blog-posts', slug: 'my-post-slug' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This blog integrates with the following Cosmic object types:

- **Blog Posts** (`blog-posts`) - Articles with content, featured images, authors, and categories
- **Authors** (`authors`) - Writer profiles with bios, avatars, and social links
- **Categories** (`categories`) - Topic organization with colors and descriptions

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add your environment variables
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Deploy to Netlify

1. Push your code to GitHub
2. Import the repository in Netlify
3. Set build command: `bun run build`
4. Set publish directory: `.next`
5. Add environment variables
6. Deploy!

<!-- README_END -->