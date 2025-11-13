# 🎨 Chronicle Blog - Customization Guide

Complete guide to customize Chronicle Blog for your brand, design preferences, and specific use cases.

## Table of Contents

1. [Quick Branding](#quick-branding)
2. [Color Schemes](#color-schemes)
3. [Typography](#typography)
4. [Layout Variations](#layout-variations)
5. [Blog Design Styles](#blog-design-styles)
6. [Adding Components](#adding-components)
7. [SEO Customization](#seo-customization)
8. [Advanced Customization](#advanced-customization)

---

## Quick Branding

### Step 1: Update Environment Variables

Edit `.env.local`:

```env
# Update your blog branding
NEXT_PUBLIC_SITE_NAME=Your Blog Name
NEXT_PUBLIC_SITE_DESCRIPTION=Your blog's tagline/description
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### Step 2: Update Website Metadata

Edit `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Your Blog Name - Tagline",
  description: "Your blog description",
  openGraph: {
    title: "Your Blog Name",
    description: "Your blog description",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: process.env.NEXT_PUBLIC_SITE_NAME,
    images: [
      {
        url: "https://your-domain.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Your Blog Name",
      },
    ],
  },
}
```

### Step 3: Add Your Logo & Favicon

1. Place logo in `public/logo.png` (or .svg)
2. Place favicon in `public/favicon.ico`
3. Update `app/layout.tsx`:

```typescript
<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
```

### Step 4: Update Homepage Content

Edit `app/page.tsx` - Replace hero section:

```typescript
<h1 className="mb-6 text-5xl font-bold tracking-tight...">
  Your Compelling Headline
</h1>
<p className="mb-8 text-xl text-gray-600...">
  Your tagline or mission statement here
</p>
```

---

## Color Schemes

### Default Color Palette

The template uses blue/purple primary colors. Here's how to customize:

### Option 1: Change Primary Color (Blue → Red)

Edit `tailwind.config.ts`:

```typescript
const config: Config = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fef2f2",
          600: "#dc2626",
          700: "#b91c1c",
          800: "#991b1b",
        },
      },
    },
  },
}
```

Then replace all instances:
- `bg-blue-600` → `bg-red-600`
- `text-blue-600` → `text-red-600`
- `hover:bg-blue-700` → `hover:bg-red-700`

### Option 2: Pre-Built Color Schemes

**Tech Blue (Current)**
```
Primary: #2563eb
Secondary: #a855f7
Accent: #0891b2
```

**Modern Teal**
```css
Primary: #14b8a6 (teal-500)
Secondary: #06b6d4 (cyan-500)
Accent: #0d9488 (teal-600)
```

**Professional Purple**
```css
Primary: #9333ea (purple-600)
Secondary: #7c3aed (violet-600)
Accent: #6d28d9 (violet-700)
```

**Warm Orange**
```css
Primary: #ea580c (orange-600)
Secondary: #f97316 (orange-500)
Accent: #ea580c (orange-700)
```

### Option 3: Dark Mode Customization

Edit `app/globals.css`:

```css
/* Light mode (default) */
:root {
  --background: #ffffff;
  --foreground: #000000;
  --muted: #f3f4f6;
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  :root {
    --background: #0f172a;
    --foreground: #f8fafc;
    --muted: #1e293b;
  }
}
```

### Implementing Color Changes

1. **Create new component styles:**

```typescript
// components/blog/BlogPostCard.tsx - Replace color classes
<div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/30">
  {/* Your content */}
</div>
```

2. **Update button colors:**

```typescript
// Change primary buttons
className="bg-blue-600 hover:bg-blue-700"
// To:
className="bg-teal-600 hover:bg-teal-700"
```

---

## Typography

### Change Font Family

Edit `app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&display=swap');

html {
  font-family: 'Merriweather', serif;
}
```

### Available Font Pairings

**Modern (Default)**
- Headers: Inter, sans-serif
- Body: Inter, sans-serif

**Elegant**
- Headers: Playfair Display, serif
- Body: Lora, serif

**Professional**
- Headers: Work Sans, sans-serif
- Body: Source Serif Pro, serif

**Casual**
- Headers: Fredoka, sans-serif
- Body: Poppins, sans-serif

### Adjust Font Sizes

Edit `tailwind.config.ts`:

```typescript
theme: {
  fontSize: {
    'xs': ['12px', '16px'],
    'sm': ['14px', '20px'],
    'base': ['16px', '24px'],
    'lg': ['18px', '28px'],
    'xl': ['20px', '28px'],
    '2xl': ['24px', '32px'],
    '3xl': ['30px', '36px'],
    '4xl': ['36px', '40px'],
    '5xl': ['48px', '56px'],
  }
}
```

### Line Height & Spacing

Edit `tailwind.config.ts`:

```typescript
extend: {
  lineHeight: {
    'tight': '1.2',
    'snug': '1.375',
    'normal': '1.5',
    'relaxed': '1.625',
    'loose': '2',
  },
}
```

---

## Layout Variations

### Magazine-Style (Current)

Features:
- Hero section with featured image
- Featured posts grid (3 columns)
- Featured posts hero with large image
- Newsletter signup section
- Call-to-action section

**Current file:** `app/page.tsx`

### Blog-Focused Layout

Remove homepage features, go straight to posts:

```typescript
// app/page.tsx
export default async function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-12">
        <h1>Latest Posts</h1>
        {/* Show all posts here */}
        <BlogGrid posts={posts} />
      </main>
      <Footer />
    </div>
  )
}
```

### Minimal Hero Layout

Replace hero section in `app/page.tsx`:

```typescript
<section className="py-12 text-center">
  <h1 className="mb-4 text-4xl font-bold">
    {process.env.NEXT_PUBLIC_SITE_NAME}
  </h1>
  <p className="mb-8 text-lg text-gray-600">
    {process.env.NEXT_PUBLIC_SITE_DESCRIPTION}
  </p>
  {/* Quick search bar or CTA buttons */}
</section>
```

### Multi-Section Layout

Add multiple sections:

```typescript
<section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
  {/* Section 1: Latest Posts */}
</section>

<section className="py-16 bg-white">
  {/* Section 2: Popular Posts */}
</section>

<section className="py-16 bg-gray-50">
  {/* Section 3: Categories */}
</section>

<section className="py-16 bg-blue-600 text-white">
  {/* Section 4: Newsletter CTA */}
</section>
```

---

## Blog Design Styles

### Style 1: Magazine (Current)

**Features:**
- Large featured image
- Title overlay on image
- Grid layout (3 columns)
- Tags and author visible
- Reading time displayed

**Component:** `components/blog/BlogPostCard.tsx`

### Style 2: Minimal Card

Create `components/blog/BlogPostCardMinimal.tsx`:

```typescript
export function BlogPostCardMinimal({ post }: { post: BlogPost }) {
  return (
    <div className="border-b border-gray-200 pb-8 dark:border-gray-800">
      <Link href={`/blog/${post.slug}`}>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white hover:text-blue-600">
          {post.title}
        </h3>
      </Link>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
        {new Date(post.date).toLocaleDateString()} · {post.readingTime} min read
      </p>
      <p className="mt-4 text-gray-700 dark:text-gray-300">
        {post.excerpt}
      </p>
    </div>
  )
}
```

Use in `app/blog/page.tsx`:

```typescript
{posts.map(post => (
  <BlogPostCardMinimal key={post.id} post={post} />
))}
```

### Style 3: Image Left, Text Right

Create `components/blog/BlogPostCardSideBySide.tsx`:

```typescript
export function BlogPostCardSideBySide({ post }: { post: BlogPost }) {
  return (
    <div className="grid gap-8 md:grid-cols-2 items-center">
      <Image
        src={post.image}
        alt={post.title}
        width={500}
        height={300}
        className="rounded-lg"
      />
      <div>
        <h3 className="text-2xl font-bold text-gray-900">
          {post.title}
        </h3>
        <p className="mt-2 text-gray-600">{post.excerpt}</p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-4 inline-block text-blue-600 hover:underline"
        >
          Read More →
        </Link>
      </div>
    </div>
  )
}
```

### Style 4: List with Thumbnails

```typescript
export function BlogPostCardList({ post }: { post: BlogPost }) {
  return (
    <div className="flex gap-4 items-start border-b pb-4">
      <Image
        src={post.image}
        alt={post.title}
        width={120}
        height={80}
        className="rounded flex-shrink-0"
      />
      <div className="flex-1">
        <Link href={`/blog/${post.slug}`}>
          <h3 className="font-bold text-gray-900 hover:text-blue-600">
            {post.title}
          </h3>
        </Link>
        <p className="text-sm text-gray-600 mt-1">{post.excerpt}</p>
      </div>
    </div>
  )
}
```

### Style 5: Grid with Category Tags

Add category badges:

```typescript
<div className="inline-block mb-2">
  <span className="inline-block px-3 py-1 text-sm font-semibold text-white bg-blue-600 rounded-full">
    {post.category}
  </span>
</div>
```

---

## Adding Components

### Add Search Functionality

Create `components/blog/SearchPosts.tsx`:

```typescript
'use client'

import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'

export function SearchPosts({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return posts.filter(post =>
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(query.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    )
  }, [posts, query])

  return (
    <div className="mb-8">
      <div className="relative">
        <input
          type="text"
          placeholder="Search posts..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg"
        />
        <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
      </div>
      <p className="mt-2 text-sm text-gray-600">
        Found {filtered.length} post{filtered.length !== 1 ? 's' : ''}
      </p>
    </div>
  )
}
```

### Add Categories Filter

```typescript
export function CategoryFilter({ 
  categories, 
  selected, 
  onChange 
}: { 
  categories: string[]
  selected: string | null
  onChange: (cat: string | null) => void
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange(null)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition ${
          !selected
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
        }`}
      >
        All
      </button>
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition ${
            selected === cat
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
```

### Add Reading Progress Bar

```typescript
'use client'

import { useEffect, useState } from 'react'

export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = window.scrollY
      setProgress(height ? (scrolled / height) * 100 : 0)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 h-1 bg-blue-600 z-50" 
         style={{ width: `${progress}%` }} />
  )
}
```

Use in `app/layout.tsx`:

```typescript
<ReadingProgressBar />
```

---

## SEO Customization

### Add Meta Tags

Edit `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL!),
  title: {
    template: "%s | Your Blog Name",
    default: "Your Blog Name",
  },
  description: process.env.NEXT_PUBLIC_SITE_DESCRIPTION,
  keywords: ["blog", "technology", "tutorial"], // Add your keywords
  authors: [
    {
      name: "Your Name",
      url: "https://yourwebsite.com",
    },
  ],
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  openGraph: {
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@yourhandle",
  },
}
```

### Add JSON-LD Schema

Create `lib/schema.ts`:

```typescript
export function generateBlogPostSchema(post: BlogPost, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: post.author,
    },
    articleBody: post.content,
  }
}
```

Use in `app/blog/[slug]/page.tsx`:

```typescript
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(generateBlogPostSchema(post, url)),
  }}
/>
```

### Improve Core Web Vitals

```typescript
// app/page.tsx - Preload critical resources
<link rel="preload" as="image" href="/hero-image.jpg" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
```

---

## Advanced Customization

### Create Custom Theme

Create `app/theme.ts`:

```typescript
export const theme = {
  colors: {
    primary: '#2563eb',
    secondary: '#a855f7',
    accent: '#0891b2',
    background: '#ffffff',
    surface: '#f9fafb',
    text: '#000000',
    textMuted: '#6b7280',
  },
  fonts: {
    heading: 'Inter, sans-serif',
    body: 'Inter, sans-serif',
  },
  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem',
  },
}
```

### Custom CSS Classes

Edit `app/globals.css`:

```css
@layer components {
  .btn-primary {
    @apply px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition;
  }

  .card {
    @apply bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 shadow-sm;
  }

  .prose-custom {
    @apply max-w-none prose prose-blue dark:prose-invert;
  }
}
```

### Add Analytics

```typescript
// app/layout.tsx
import Script from 'next/script'

export default function RootLayout(...) {
  return (
    <html>
      <head>
        <Script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
        />
        <Script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
            `,
          }}
        />
      </head>
      {/* ... */}
    </html>
  )
}
```

### Custom Blog Post Layout

Edit `app/blog/[slug]/page.tsx` - Modify the layout around `<MarkdownRenderer />`:

```typescript
<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
  <article className="lg:col-span-2">
    {/* Main content */}
  </article>
  <aside className="space-y-8">
    {/* Sidebar: Related posts, ads, etc. */}
  </aside>
</div>
```

---

## Deployment Customization

### Change Build Output

Edit `wrangler.toml`:

```toml
pages_build_output_dir = ".next"
# Or for Vercel:
# output = "standalone"
```

### Custom Domain

1. Update `.env.local`:
   ```env
   NEXT_PUBLIC_SITE_URL=https://your-domain.com
   ```

2. Cloudflare Pages:
   - Add custom domain in settings
   - Update DNS records

### Environment-Specific Config

Create `.env.production`:

```env
NEXT_PUBLIC_SITE_NAME=Chronicle Blog
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

---

## Quick Reference

| Item | File | Change |
|------|------|--------|
| Blog name | `.env.local` | `NEXT_PUBLIC_SITE_NAME` |
| Colors | `tailwind.config.ts` | Theme colors |
| Font | `app/globals.css` | @import fonts |
| Homepage | `app/page.tsx` | Hero section |
| Blog card | `components/blog/BlogPostCard.tsx` | Design |
| Dark mode | `app/globals.css` | CSS variables |
| SEO | `app/layout.tsx` | Metadata |

---

## Next Steps

1. **Customize branding** - Update site name, colors, fonts
2. **Create first post** - Write in `posts/` folder
3. **Deploy to Cloudflare** - Push to GitHub and connect
4. **Monitor analytics** - Add Google Analytics
5. **Optimize SEO** - Submit to search engines
6. **Engage readers** - Enable comments and newsletter

---

**Questions?** Check the [README.md](./README.md) and [BLUEPRINT.md](./BLUEPRINT.md) for more information.
