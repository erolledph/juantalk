# ⚡ QUICK REFERENCE - Chronicle Blog

A handy one-page reference for common tasks and customizations.

## 🚀 Essential Commands

```bash
# Install & Setup
npm install
cp .env.example .env.local
# Edit .env.local with your config

# Development
npm run dev               # Start local server (port 3000)
npm run build            # Build for production
npm run start            # Run production build

# Linting
npm run lint             # Check for errors
```

## 📝 File Locations

| What | File | Lines |
|------|------|-------|
| Homepage | `app/page.tsx` | 163 |
| Blog Listing | `app/blog/page.tsx` | 50 |
| Blog Post | `app/blog/[slug]/page.tsx` | 150 |
| Admin Login | `app/admin/login/page.tsx` | 80 |
| Admin Dashboard | `app/admin/dashboard/page.tsx` | 160 |
| Create Post | `app/admin/create/page.tsx` | 200 |
| Post Card Component | `components/blog/BlogPostCard.tsx` | 70 |
| Comments Component | `components/blog/CommentSection.tsx` | 100 |
| Header/Nav | `components/layout/Header.tsx` | 80 |
| GitHub Integration | `lib/github.ts` | 150 |
| Firebase Setup | `lib/firebase.ts` | 30 |
| Authentication | `lib/auth.ts` | 50 |

## 🎨 Quick Customizations

### Change Blog Name

**File:** `.env.local`
```env
NEXT_PUBLIC_SITE_NAME=Your Blog Name
NEXT_PUBLIC_SITE_DESCRIPTION=Your tagline
```

### Change Primary Color (Blue → Red)

**File:** `tailwind.config.ts` - Find & Replace:
```
bg-blue-600 → bg-red-600
text-blue-600 → text-red-600
dark:bg-blue-700 → dark:bg-red-700
```

### Change Font

**File:** `app/globals.css`
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap');

html {
  font-family: 'YourFont', sans-serif;
}
```

### Add Logo

1. Place in `public/logo.png`
2. Update `components/layout/Header.tsx`:
```typescript
<Image src="/logo.png" alt="Logo" width={40} height={40} />
```

## 📚 Blog Post Format

Create file: `posts/your-post.md`

```markdown
---
title: Your Post Title
date: 2025-11-13
author: Your Name
excerpt: One-line summary
tags: tag1, tag2, tag3
image: https://images.example.com/header.jpg
---

# Your Heading

Your content in Markdown...
```

**Required fields:** title, date, author, excerpt, tags, image

## 🔐 Admin Access

**URL:** `http://localhost:3000/admin/login`
**Password:** Whatever you set in `ADMIN_PASSWORD` env var

## 🌐 Environment Variables

### Required

```env
GITHUB_OWNER=your-username
GITHUB_REPO=your-repo-name
GITHUB_TOKEN=ghp_xxxxx
ADMIN_PASSWORD=secure-password
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### Optional

```env
NEXT_PUBLIC_SITE_NAME=Blog Name
NEXT_PUBLIC_SITE_DESCRIPTION=Description
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_GA_ID=G-XXXXX
```

## 📱 Responsive Breakpoints

Used in Tailwind CSS:

```
Mobile:  < 640px   (default)
Tablet:  640px     (sm:)
Desktop: 1024px    (lg:)
Wide:    1280px    (xl:)
```

Example:
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
  {/* Mobile: 1 col, Tablet: 2 cols, Desktop: 3 cols */}
</div>
```

## 🎯 Component Props Reference

### BlogPostCard

```typescript
<BlogPostCard post={post} />

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  date: string
  author: string
  image: string
  tags: string[]
  readingTime: number
}
```

### CommentSection

```typescript
<CommentSection postSlug={slug} />

// Comments from Firestore:
interface Comment {
  id: string
  postSlug: string
  name: string
  email: string
  content: string
  approved: boolean
  isAdmin: boolean
  createdAt: Date
}
```

### SubscribeForm

```typescript
<SubscribeForm />
// or
<SubscribeForm variant="minimal" postSlug="my-post" />
```

## 🔗 API Endpoints

### Public

```
GET  /api/posts
GET  /api/comments?slug=post-slug
POST /api/comments         { name, email, content, postSlug }
POST /api/subscribe        { email, postSlug? }
```

### Admin

```
POST /api/auth/login       { password }
POST /api/auth/logout
POST /api/posts            { title, author, tags, image, excerpt, content }
DELETE /api/posts/delete   { slug }
POST /api/comments/reply   { commentId, content }
```

## 🎨 Color Palettes

### Default (Blue/Purple)
```
Primary: #2563eb (blue-600)
Secondary: #a855f7 (purple-600)
Accent: #0891b2 (cyan-600)
```

### Modern Teal
```
Primary: #14b8a6 (teal-500)
Secondary: #06b6d4 (cyan-500)
Accent: #0d9488 (teal-600)
```

### Professional Purple
```
Primary: #9333ea (purple-600)
Secondary: #7c3aed (violet-600)
Accent: #6d28d9 (violet-700)
```

## 🔍 SEO Checklist

- [ ] Blog name set in `.env.local`
- [ ] Site description set
- [ ] OG image added (`public/og-image.jpg`)
- [ ] Posts have featured images (1200x630px+)
- [ ] Post excerpts (100-160 characters)
- [ ] Keywords in first 100 words
- [ ] Proper heading hierarchy (H1 > H2 > H3)
- [ ] Internal links between posts
- [ ] Mobile responsive
- [ ] Dark mode works
- [ ] Lighthouse score > 90
- [ ] Sitemap submitted to Google
- [ ] Robots.txt configured

## 🚀 Deployment Checklist

- [ ] All env vars configured
- [ ] GitHub token generated (Settings > Developer settings > Personal access tokens)
- [ ] Token has `repo` scope
- [ ] Admin password is strong
- [ ] Posts folder exists in GitHub repo
- [ ] First post created
- [ ] Build succeeds: `npm run build`
- [ ] All pages load correctly
- [ ] Admin login works
- [ ] Comments work (if Firebase setup)
- [ ] Newsletter signup works
- [ ] Mobile responsive tested
- [ ] Lighthouse > 90 on all pages

## 🎯 Performance Targets

```
TTFB (Time to First Byte)     < 100ms  ✅
FCP (First Contentful Paint)  < 1.5s   ✅
LCP (Largest Contentful Paint) < 2.5s  ✅
CLS (Cumulative Layout Shift)  < 0.1   ✅
Total JS                       < 200KB  ✅
CSS                            < 50KB   ✅
```

## 🐛 Common Issues

### Posts not showing

```
1. Check posts/ folder exists in GitHub repo
2. Verify filename: post-name.md (lowercase, hyphens)
3. Check frontmatter YAML format
4. Run: npm run build
```

### Admin login fails

```
1. Clear cookies: DevTools > Application > Cookies
2. Verify ADMIN_PASSWORD correct
3. Check middleware.ts isn't broken
```

### Comments not working

```
1. Set NEXT_PUBLIC_FIREBASE_PROJECT_ID
2. Set other Firebase env vars
3. Create Firestore database
4. Update Firestore security rules
```

### Build fails

```
1. Run: npm run build locally
2. Check build output for errors
3. Verify all env vars set
4. Check GitHub token scope
```

## 📖 Documentation Files

| File | Purpose | Read When |
|------|---------|-----------|
| README.md | Setup & quick start | First time setup |
| CUSTOMIZATION-GUIDE.md | Design changes | Want to customize |
| BLUEPRINT.md | Technical details | Need architecture info |
| TEMPLATE-STRUCTURE.md | Code organization | Understanding structure |
| TEMPLATE-COMPLETE.md | Overview & checklist | High-level view |
| QUICK-REFERENCE.md | This file | Need quick lookup |

## 🔧 Common Code Changes

### Add a new static page

```typescript
// app/resources/page.tsx
export const metadata = { title: 'Resources' }

export default function ResourcesPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Your content */}
      </main>
      <Footer />
    </div>
  )
}
```

### Add analytics

```typescript
// app/layout.tsx
import Script from 'next/script'

// Inside <head>:
<Script strategy="afterInteractive"
  src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
/>
```

### Change post card style

```typescript
// components/blog/BlogPostCardMinimal.tsx
export function BlogPostCardMinimal({ post }: { post: BlogPost }) {
  return (
    <div className="border-b pb-4">
      <Link href={`/blog/${post.slug}`}>
        <h3 className="font-bold text-lg hover:text-blue-600">
          {post.title}
        </h3>
      </Link>
      <p className="text-sm text-gray-600">{post.date}</p>
    </div>
  )
}
```

## 💾 Deployment

### Cloudflare Pages

1. Connect GitHub repo to Cloudflare Pages
2. Build command: `npm run build`
3. Output directory: `.next`
4. Add environment secrets:
   - GITHUB_TOKEN
   - ADMIN_PASSWORD
5. Deploy!

### Vercel

1. Import project to Vercel
2. Add environment variables
3. Deploy (auto-deploys on git push)

## 📞 Quick Help

**Can't find something?**

1. Check table of contents in README.md
2. Search CUSTOMIZATION-GUIDE.md for design changes
3. Search BLUEPRINT.md for technical details
4. Search TEMPLATE-STRUCTURE.md for code examples

---

**Need more help?** Read the full documentation files above! 🚀
