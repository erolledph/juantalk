# 📚 TEMPLATE-STRUCTURE.md - Understanding Chronicle Blog

A reference guide for understanding the template structure, design philosophy, and how to extend it.

## What is Chronicle Blog?

**A production-ready blogging platform template** that combines:
- ✅ Complete backend logic (GitHub CMS, Firebase real-time, API routes)
- ✅ Modern frontend (Next.js, TypeScript, Tailwind CSS)
- ✅ SEO optimization (dynamic metadata, sitemaps, structured data)
- ✅ Performance (SSG for existing posts, SSR for new posts)
- ✅ Full customization (swap themes, add features, modify components)

## Design Philosophy

### 1. **Separation of Concerns**

```
Frontend (Presentation)
├── Components (reusable UI)
├── Pages (routes/templates)
└── Styles (Tailwind CSS)

Backend (Logic)
├── API Routes (business logic)
├── Libraries (utilities, integrations)
└── Middleware (route protection)

Content (Data)
└── GitHub (Markdown posts)
```

### 2. **Progressive Enhancement**

```
Core Features (Always included)
├── Blog reading (fast, minimal JS)
├── Admin dashboard (password-protected)
└── API routes (flexible, extensible)

Optional Features (Add as needed)
├── Comments (Firebase Firestore)
├── Newsletter (Firestore subscribers)
├── Analytics (Google Analytics)
└── Search (client-side or Meilisearch)
```

### 3. **Build Time vs Runtime**

```
Build Time (Fast, pre-computed)
├── SSG for existing posts
├── Sitemap generation
├── Metadata extraction
└── Asset optimization

Runtime (Flexible, dynamic)
├── New post rendering (ISR)
├── Comment submissions
├── Form processing
└── API requests
```

## File Organization

### `/app` - Next.js App Router

```
app/
├── layout.tsx              # Root layout wrapper
│   └── Providers, metadata, favicon
├── page.tsx                # Homepage
│   └── Magazine-style layout (customizable)
├── (public)/               # Public pages group
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── privacy/page.tsx
│   ├── terms/page.tsx
│   └── disclaimer/page.tsx
├── blog/
│   ├── page.tsx           # Blog listing
│   ├── [slug]/page.tsx    # Individual post (SSG)
│   └── [slug]/layout.tsx  # Post wrapper layout
├── admin/
│   ├── layout.tsx         # Admin wrapper
│   ├── login/page.tsx     # Auth page
│   ├── dashboard/page.tsx # Overview
│   └── create/page.tsx    # New post form
└── api/
    ├── auth/
    │   ├── login/route.ts    # Password verification
    │   └── logout/route.ts   # Session cleanup
    ├── posts/
    │   ├── route.ts          # GET all posts
    │   └── delete/route.ts   # DELETE post (admin)
    ├── comments/
    │   ├── route.ts          # GET & POST comments
    │   └── reply/route.ts    # Admin replies
    ├── subscribe/route.ts    # Newsletter signup
    ├── robots.ts             # robots.txt
    └── sitemap.ts            # XML sitemap
```

### `/components` - Reusable Components

```
components/
├── blog/
│   ├── BlogPostCard.tsx         # Post card (magazine style)
│   ├── CommentSection.tsx       # Comments + form
│   ├── SubscribeForm.tsx        # Newsletter signup
│   └── MarkdownRenderer.tsx     # Markdown → HTML
└── layout/
    ├── Header.tsx              # Navigation + theme toggle
    └── Footer.tsx              # Site footer + links
```

### `/lib` - Business Logic

```
lib/
├── github.ts               # GitHub API integration
│   ├── fetchPostsFromGitHub()
│   ├── createPostOnGitHub()
│   ├── deletePostOnGitHub()
│   └── Post parsing utilities
├── firebase.ts             # Firebase client config
│   └── Firestore, Storage initialization
├── auth.ts                 # Admin authentication
│   ├── isAdminAuthenticated()
│   ├── setAdminSession()
│   └── clearAdminSession()
└── utils.ts                # Helper functions
    ├── formatDate()
    ├── generateSlug()
    ├── calculateReadingTime()
    └── Email validation
```

### Config Files

```
Root
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS theme
├── tsconfig.json           # TypeScript configuration
├── middleware.ts           # Route protection middleware
├── wrangler.toml           # Cloudflare Pages config
├── postcss.config.js       # PostCSS plugins
├── .env.example            # Environment template
├── .gitignore              # Git ignore rules
└── package.json            # Dependencies
```

## Data Flow

### Reading a Post

```
User visits /blog/post-slug
    ↓
Next.js matches [slug] route
    ↓
generateStaticParams() during build
    ↓
Already generated? → Serve static HTML (50-100ms)
↓
Not generated? → Render on demand (SSR)
    ↓
github.ts fetchPostsFromGitHub()
    ↓
Parse markdown frontmatter
    ↓
Render component with content
    ↓
Browser caches result
```

### Creating a Post

```
Admin at /admin/create
    ↓
Form submission POST /api/posts
    ↓
Auth middleware checks admin-session cookie
    ↓
github.ts createPostOnGitHub()
    ↓
GitHub API creates file in /posts folder
    ↓
GitHub Webhook triggered
    ↓
Cloudflare Pages rebuilds
    ↓
generateStaticParams() runs
    ↓
New post included in build
    ↓
Deployment completes
    ↓
Post live! ✨
```

### Posting a Comment

```
Reader submits comment on post
    ↓
POST /api/comments
    ↓
Validate & sanitize input
    ↓
Store in Firebase Firestore
    ↓
Status: pending (awaiting approval)
    ↓
Admin reviews at /admin/dashboard
    ↓
Admin approves comment
    ↓
Update: approved = true
    ↓
Reader sees comment on post
    ↓
GET /api/comments fetches approved comments
```

## Component Architecture

### BlogPostCard Component

**Purpose:** Reusable card for displaying posts

**Props:**
```typescript
interface BlogPostCard {
  post: BlogPost
  variant?: 'default' | 'minimal' | 'featured'
}
```

**Variants You Can Create:**
- `default` - Image + title + excerpt (current)
- `minimal` - Title + author + date (lightweight)
- `featured` - Large image + overlay text
- `list` - Thumbnail + text + link (sidebar style)

### CommentSection Component

**Purpose:** Display and collect comments

**Features:**
- Shows approved comments only
- Comment form with validation
- Admin replies highlighted
- Thread/reply support

**Firebase Collection:**
```typescript
comments/
├── {commentId}
│   ├── postSlug
│   ├── name
│   ├── email
│   ├── content
│   ├── approved (boolean)
│   ├── isAdmin (boolean)
│   ├── createdAt
│   └── parentId (for replies)
```

### SubscribeForm Component

**Purpose:** Collect email subscriptions

**Variants:**
- `default` - Full width form
- `minimal` - Inline input with button

**Firebase Collection:**
```typescript
subscribers/
├── {subscriberId}
│   ├── email
│   ├── subscribedAt
│   └── postSlug (optional - which post converted)
```

## Customization Patterns

### 1. Changing Post Card Design

**Current:** Magazine-style with image, title, excerpt

```typescript
// components/blog/BlogPostCard.tsx
export function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <div className="rounded-lg border bg-white p-6">
      <Image src={post.image} alt={post.title} />
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <Link href={`/blog/${post.slug}`}>Read More</Link>
    </div>
  )
}
```

**To Make Minimal:**

```typescript
// Change to:
return (
  <div className="border-b pb-4">
    <Link href={`/blog/${post.slug}`}>
      <h3 className="font-bold">{post.title}</h3>
    </Link>
    <p className="text-sm text-gray-600">{post.date}</p>
  </div>
)
```

### 2. Adding a New Page

```typescript
// app/resources/page.tsx
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export const metadata = {
  title: 'Resources | Chronicle',
}

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1>Resources</h1>
        {/* Your content */}
      </main>
      <Footer />
    </div>
  )
}
```

### 3. Adding a New API Route

```typescript
// app/api/search/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { fetchPostsFromGitHub } from '@/lib/github'

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q')
  
  if (!query) {
    return NextResponse.json({ error: 'Query required' }, { status: 400 })
  }
  
  const posts = await fetchPostsFromGitHub(
    process.env.GITHUB_OWNER!,
    process.env.GITHUB_REPO!,
    process.env.GITHUB_TOKEN!
  )
  
  const results = posts.filter(post =>
    post.title.toLowerCase().includes(query.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(query.toLowerCase())
  )
  
  return NextResponse.json(results)
}
```

### 4. Adding Analytics

```typescript
// app/layout.tsx
import Script from 'next/script'

export default function RootLayout() {
  return (
    <html>
      <head>
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
        />
        <Script
          strategy="afterInteractive"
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

## Environment Variables Explained

### Required

```
GITHUB_OWNER          # Your GitHub username
GITHUB_REPO           # Repository name for posts
GITHUB_TOKEN          # Personal access token (repo scope)
ADMIN_PASSWORD        # Password for /admin/login
NEXT_PUBLIC_SITE_URL  # Your domain
```

### Optional

```
NEXT_PUBLIC_FIREBASE_*    # Enable comments/newsletter
INDEXNOW_KEY              # SEO index submission
NEXT_PUBLIC_GA_ID         # Google Analytics
```

### Public vs Secret

```
NEXT_PUBLIC_*     ← Visible in browser (use for frontend)
NEXT_PUBLIC_SITE_URL     ← OK to be public
NEXT_PUBLIC_FIREBASE_*   ← OK to be public (limited by Firestore rules)

No prefix       ← Server-side only (secure)
ADMIN_PASSWORD          ← Secret, never exposed
GITHUB_TOKEN            ← Secret, never exposed
```

## Testing Checklist

Before deploying:

- [ ] `npm run build` succeeds locally
- [ ] Posts render correctly at `/blog/[slug]`
- [ ] Admin login works at `/admin/login`
- [ ] Admin can create post via `/admin/create`
- [ ] Comments appear when submitted
- [ ] Newsletter signup works
- [ ] Dark mode toggle functions
- [ ] Mobile responsive on small screens
- [ ] Lighthouse score > 90
- [ ] All env vars set in Cloudflare dashboard

## Performance Targets

| Metric | Target | Status |
|--------|--------|--------|
| TTFB | < 100ms | ✅ |
| FCP | < 1.5s | ✅ |
| LCP | < 2.5s | ✅ |
| CLS | < 0.1 | ✅ |
| Total JS | < 200KB | ✅ |
| Lighthouse | > 90 | ✅ |

## Security Best Practices

- ✅ Never commit `.env.local`
- ✅ Use Cloudflare secrets for sensitive vars
- ✅ Admin password should be strong (20+ characters)
- ✅ GitHub token should have minimal scopes (repo only)
- ✅ Enable Firestore security rules
- ✅ Sanitize user comments before display
- ✅ Use HTTPS everywhere
- ✅ Set CSP headers in Cloudflare

## Troubleshooting

### Build Fails

```
1. Check npm run build locally
2. Review build logs in Cloudflare
3. Verify GITHUB_TOKEN has repo scope
4. Ensure posts folder exists
```

### Posts Not Showing

```
1. Verify posts are in /posts folder with .md extension
2. Check frontmatter format (YAML)
3. Run npm run build to regenerate
```

### Admin Login Fails

```
1. Clear cookies: DevTools > Application > Cookies
2. Verify ADMIN_PASSWORD matches
3. Check middleware.ts is protecting routes
```

### Comments Not Working

```
1. Set up Firebase project
2. Create Firestore database
3. Add Firebase credentials to env
4. Check Firestore security rules allow writes
```

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Firebase Docs](https://firebase.google.com/docs)
- [GitHub API](https://docs.github.com/en/rest)
- [Cloudflare Pages](https://pages.cloudflare.com)

## Getting Help

1. Check [CUSTOMIZATION-GUIDE.md](./CUSTOMIZATION-GUIDE.md) for design changes
2. Review [README.md](./README.md) for setup help
3. Search [BLUEPRINT.md](./BLUEPRINT.md) for technical details
4. Check error logs in browser DevTools

---

**Chronicle Blog** - Built for creators, by developers. Start your blog today! 🚀
