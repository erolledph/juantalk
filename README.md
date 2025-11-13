# Chronicle Blog - Full-Stack Blogging Platform Template

⚠️ **COMMERCIAL LICENSE NOTICE** ⚠️

This project is **proprietary software** and is **NOT free to use**. This is a **commercial product** intended for sale or licensing purposes.

**License Terms:**
- ❌ **NOT** covered under MIT, Apache, GPL, or any open-source license
- ❌ **NOT** free to use, modify, or redistribute
- ❌ **NOT** for public GitHub forking or cloning
- ✅ **Licensed** for authorized purchase/licensing only
- ✅ **Commercial** deployment rights included with purchase

**Permitted Uses (With Valid License):**
- ✅ Deploy as a commercial blogging platform
- ✅ Customize for specific clients
- ✅ Use for commercial website hosting
- ✅ Integrate with commercial services

**Prohibited Uses:**
- ❌ Using without a valid commercial license
- ❌ Publicly sharing or redistributing the code
- ❌ Forking or cloning to create competing products
- ❌ Using in open-source projects
- ❌ Selling without explicit authorization

For licensing inquiries, contact: **[Your Business Email]**

---

A complete, production-ready blogging platform template featuring **SSG (Static Site Generation)** for existing posts and **SSR (Server-Side Rendering)** for future posts. Built with Next.js 16, TypeScript, Tailwind CSS, Firebase, and GitHub as a headless CMS.

**Current Design:** Magazine-style layout with featured posts, newsletter signup, and interactive comments.

> 📋 This is a **template** - Fully customizable frontend, complete backend logic, and deployment-ready. See [CUSTOMIZATION-GUIDE.md](./CUSTOMIZATION-GUIDE.md) for styling and design variations.

## 🎯 Key Features

### Performance & SEO
- ✅ **Static Site Generation (SSG)** - All existing blog posts pre-rendered at build time (50-100ms load time)
- ✅ **Dynamic Routes** - New posts automatically added and rendered at request time
- ✅ **SEO Optimized** - Auto-generated metadata, dynamic sitemaps, robots.txt, and Open Graph tags
- ✅ **Cloudflare CDN** - Global edge caching for lightning-fast delivery
- ✅ **Mobile-First** - Responsive design that works on all devices
- ✅ **Dark Mode** - Automatic system preference detection with manual toggle

### Content Management
- ✅ **GitHub as CMS** - Write posts in Markdown, store in GitHub repo
- ✅ **Admin Dashboard** - Create, edit, and manage posts from web interface
- ✅ **Automatic Build** - GitHub webhook triggers automatic deployment on push
- ✅ **Post Metadata** - YAML frontmatter for title, date, author, tags, images
- ✅ **Reading Time** - Automatically calculated for each post

### Engagement
- ✅ **Real-time Comments** - Powered by Firebase Firestore
- ✅ **Comment Moderation** - Admin approval before public display
- ✅ **Newsletter Signup** - Collect emails with duplicate prevention
- ✅ **Social Sharing** - Built-in Twitter, Facebook, LinkedIn, and copy-to-clipboard
- ✅ **Related Posts** - Smart recommendations based on tags

### Admin Features
- ✅ **Password-Protected** - Secure admin panel with HTTP-only cookies
- ✅ **Dashboard Stats** - View post count, comments, and subscribers
- ✅ **Bulk Actions** - Create, delete posts from admin interface
- ✅ **SEO Tools** - Quick links to Google Search Console, Bing Webmaster Tools

## 🚀 Quick Start

### Prerequisites
- Node.js v20+
- GitHub account
- Cloudflare account (free tier supported)
- Firebase account (optional, for comments feature)

### 1. Clone & Setup

```bash
# Clone this template
git clone https://github.com/your-username/chronicle-blog.git
cd chronicle-blog

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local
```

### 2. Configure Environment

Edit `.env.local`:

```env
# GitHub Settings
GITHUB_OWNER=your-username
GITHUB_REPO=your-blog-repo
GITHUB_TOKEN=ghp_xxxxx  # From github.com/settings/tokens

# Admin Password
ADMIN_PASSWORD=your-secure-password

# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Your Blog Name
NEXT_PUBLIC_SITE_DESCRIPTION=Your blog description

# Firebase (optional, for comments)
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
# ... other Firebase keys
```

### 3. Create Blog Posts Folder

In your GitHub repository, create this structure:

```
your-repo/
├── posts/
│   ├── first-post.md
│   └── second-post.md
└── ...
```

### 4. Write Your First Post

Create `posts/hello-world.md`:

```markdown
---
title: Hello World
date: 2025-11-13
author: Your Name
excerpt: Your first blog post on Chronicle
tags: welcome, tutorial
image: https://images.unsplash.com/photo-...?w=800
---

# Welcome to Chronicle

This is your first blog post. Write in Markdown and it will be automatically published!

## Features

- SSG for blazing fast performance
- Beautiful design
- Full customization available
```

### 5. Run Locally

```bash
npm run dev
```

Visit `http://localhost:3000` to see your blog!

### 6. Deploy to Cloudflare Pages

1. Push your repo to GitHub
2. Go to [Cloudflare Pages](https://pages.cloudflare.com)
3. Connect your GitHub repo
4. Set build command: `npm run build`
5. Set output directory: `.next`
6. Add environment secrets:
   - `GITHUB_TOKEN`
   - `ADMIN_PASSWORD`
7. Deploy!
7. Deploy!

## 📁 Project Structure

```
chronicle-blog/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Homepage (magazine-style)
│   ├── robots.ts            # SEO robots.txt
│   ├── sitemap.ts           # Dynamic sitemap
│   ├── blog/
│   │   ├── page.tsx         # Blog listing
│   │   └── [slug]/
│   │       └── page.tsx     # Individual post with SSG
│   ├── admin/
│   │   ├── login/           # Admin authentication
│   │   ├── dashboard/       # Admin overview
│   │   └── create/          # Create new post form
│   ├── api/
│   │   ├── auth/            # Login/logout endpoints
│   │   ├── posts/           # Fetch/delete posts
│   │   ├── comments/        # Comments management
│   │   └── subscribe/       # Newsletter subscription
│   └── [static pages]/      # About, contact, privacy, terms
├── components/
│   ├── blog/                # Blog components
│   │   ├── BlogPostCard.tsx
│   │   ├── CommentSection.tsx
│   │   ├── SubscribeForm.tsx
│   │   └── MarkdownRenderer.tsx
│   └── layout/              # Layout components
│       ├── Header.tsx
│       └── Footer.tsx
├── lib/                     # Utilities & integrations
│   ├── firebase.ts         # Firebase client config
│   ├── github.ts           # GitHub API utilities
│   ├── auth.ts             # Admin authentication
│   └── utils.ts            # Helper functions
├── public/                 # Static files
├── .env.example           # Environment template
├── wrangler.toml          # Cloudflare Pages config
├── next.config.js         # Next.js configuration
├── tailwind.config.ts     # Tailwind styling
├── tsconfig.json          # TypeScript config
└── middleware.ts          # Route protection
```

## 📝 Usage Guide

### Create a Blog Post

#### Option 1: Via GitHub
1. Create file: `posts/my-article.md`
2. Add frontmatter and content
3. Commit & push
4. Webhook triggers build, post goes live

#### Option 2: Via Admin Dashboard
1. Go to `/admin/login`
2. Enter admin password
3. Click "Create New Post"
4. Fill form and publish
5. Post synced to GitHub and deployed

### Post Frontmatter Format

```markdown
---
title: Your Post Title
date: 2025-11-13
author: Author Name
excerpt: One-line summary for preview
tags: tag1, tag2, tag3
image: https://images.example.com/header.jpg
---

# Your content here...
```

**Fields:**
- `title` (required) - Post title
- `date` (required) - Publication date (YYYY-MM-DD)
- `author` (required) - Author name
- `excerpt` (required) - 1-2 sentence summary
- `tags` (required) - Comma-separated tags for categorization
- `image` (required) - Featured image URL (min 800x400px recommended)

### Admin Dashboard Features

Access `/admin/dashboard` after login:

- **Stats Cards** - Posts, comments, subscribers count
- **Quick Actions** - Create post, manage posts, review comments
- **Resources** - Links to search console tools and sitemap
- **Setup Guide** - Configuration checklist

## 🔐 Security

- ✅ Password-protected admin panel
- ✅ HTTP-only secure cookies (24-hour expiry)
- ✅ Server-side password verification
- ✅ Middleware route protection
- ✅ CSRF protection via Next.js
- ✅ Environment variables for secrets

**Never commit `.env.local`** - Use Cloudflare secrets instead.

## 🎨 Customization

See [CUSTOMIZATION-GUIDE.md](./CUSTOMIZATION-GUIDE.md) for:
- Changing blog name & description
- Color scheme modifications
- Typography adjustments
- Creating alternative design layouts
- Adding custom components
- SEO optimization tips

## 📊 SEO Features

- ✅ **Dynamic Metadata** - Auto-generated title, description per post
- ✅ **Open Graph Tags** - Social media previews
- ✅ **Structured Data** - Schema.org for rich snippets
- ✅ **Sitemap** - Auto-generated XML sitemap
- ✅ **Robots.txt** - Optimized crawl rules
- ✅ **Mobile-Friendly** - Responsive design
- ✅ **Page Speed** - 90+ Lighthouse scores
- ✅ **Indexing** - Google & Bing support

**Post SEO Checklist:**
- [ ] Compelling title (50-60 characters)
- [ ] Meta description (150-160 characters)
- [ ] Featured image (min 1200x630px)
- [ ] Internal links to related posts
- [ ] Keywords in first 100 words
- [ ] Structured markdown headings (H1 → H2 → H3)

## 🚀 Performance Metrics

- **First Contentful Paint (FCP):** < 1.5s
- **Largest Contentful Paint (LCP):** < 2.5s
- **Cumulative Layout Shift (CLS):** < 0.1
- **Time to Interactive (TTI):** < 3s
- **Lighthouse Score:** 95+

> Static posts load in **50-100ms** via Cloudflare CDN edge caching.

## 🔧 API Routes

### Public Endpoints

```
GET  /api/posts                    # Fetch all posts
GET  /api/comments?slug=xxx        # Get post comments
POST /api/comments                 # Submit comment
POST /api/subscribe                # Newsletter signup
```

### Admin Endpoints

```
POST /api/auth/login               # Admin authentication
POST /api/auth/logout              # Logout
POST /api/posts                    # Create post
DELETE /api/posts/delete           # Delete post
POST /api/comments/reply           # Admin reply to comment
```

## 📦 Deployment

### Cloudflare Pages (Recommended)
- Free tier available
- Global CDN edge caching
- Automatic builds on git push
- Preview deployments for PRs

### Vercel
- Drop-in Next.js hosting
- Automatic deployments
- Built-in analytics

### Self-Hosted
- Docker container deployment
- Any Node.js hosting (AWS, Digital Ocean, etc.)

## 🛠 Troubleshooting

### Posts not showing
- Verify `GITHUB_TOKEN` has `repo` scope
- Check posts folder exists in GitHub repo
- Ensure frontmatter format is correct

### Admin login fails
- Verify `ADMIN_PASSWORD` in `.env.local`
- Clear browser cookies
- Check middleware is enabled

### Comments not working
- Set up Firebase project
- Add Firebase credentials to env
- Enable Firestore database

### Deployment fails
- Check build logs in Cloudflare dashboard
- Verify all environment variables set
- Ensure `npm run build` succeeds locally

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [GitHub API Reference](https://docs.github.com/en/rest)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Cloudflare Pages](https://pages.cloudflare.com)

## 📄 License

MIT - Use this template freely for personal and commercial projects.

## 🤝 Contributing

Found a bug or want to improve the template? Open an issue or PR!

---

**Built with ❤️ for content creators, developers, and technical writers.**

Start blogging today with Chronicle Blog! 🚀
│   └── [slug]/page.tsx    # Individual post
├── admin/
│   ├── layout.tsx        # Admin layout
│   ├── login/page.tsx    # Login page
│   ├── dashboard/page.tsx # Admin dashboard
│   └── create/page.tsx   # Create post form
├── api/
│   ├── auth/             # Authentication endpoints
│   ├── posts/            # Post management
│   ├── comments/         # Comment system
│   └── subscribe/        # Newsletter subscription
└── (other static pages)

components/
├── layout/
│   ├── Header.tsx        # Navigation header
│   └── Footer.tsx        # Site footer
├── blog/
│   ├── BlogPostCard.tsx  # Post card component
│   ├── CommentSection.tsx # Comments display
│   ├── MarkdownRenderer.tsx # Markdown to HTML
│   └── SubscribeForm.tsx # Newsletter form

lib/
├── firebase.ts           # Firebase client config
├── github.ts            # GitHub API utilities
├── auth.ts              # Authentication logic
└── utils.ts             # Utility functions
```

## 🔑 API Routes

### Posts
- `GET /api/posts` - Fetch all posts
- `POST /api/posts` - Create new post (admin)
- `DELETE /api/posts/delete` - Delete post (admin)

### Comments
- `GET /api/comments` - Fetch comments
- `POST /api/comments` - Submit comment (public)
- `POST /api/comments/reply` - Reply to comment (admin)

### Newsletter
- `POST /api/subscribe` - Subscribe to newsletter (public)

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout

## 🚀 Deployment

### Cloudflare Pages

1. Connect your GitHub repository to Cloudflare Pages
2. Configure build settings:
   - Framework: Next.js
   - Build command: `npm run build`
   - Output directory: `.next`

3. Set environment variables in Cloudflare dashboard

4. Deploy!

### GitHub Webhook

1. Go to Repository Settings → Webhooks
2. Create webhook to Cloudflare Pages hook URL
3. Trigger: Push events to main branch

## 📊 Performance

Expected metrics:
- TTFB: < 100ms
- FCP: < 1.5s
- LCP: < 2.5s
- Core Web Vitals: 90+
- Lighthouse Score: 95+

## 🔐 Security

- Admin password protected endpoints
- HTTP-only, secure cookies
- CSRF protection
- Firebase security rules
- No sensitive data in client-side code

## 🌐 SEO

- Automatic XML sitemap
- Robots.txt configuration
- Meta tags on all pages
- Open Graph support
- Twitter Card integration
- Canonical URLs
- Bing IndexNow integration
- Automatic Googlebot indexing

## 🛠️ Configuration

### Firebase Setup

1. Create Firebase project at [firebase.google.com](https://firebase.google.com)
2. Create Firestore database
3. Enable Storage
4. Get credentials from Project Settings

### GitHub Token

1. Go to GitHub Settings → Developer settings
2. Create Personal Access Token
3. Select scopes: `repo`, `read:user`
4. Copy token to `.env.local`

## 📝 Writing Posts

Posts are written in Markdown with YAML frontmatter:

```markdown
---
title: Post Title
date: 2025-11-13
author: Author Name
excerpt: Brief description
tags: tag1,tag2
image: https://image-url.com/image.jpg
---

# Your Content

You can use all Markdown features:

- Lists
- **Bold** and *italic*
- [Links](https://example.com)
- Code blocks

\`\`\`javascript
console.log('Hello, World!')
\`\`\`
```

## 🤝 Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - feel free to use this for personal or commercial projects

## 🆘 Troubleshooting

### Posts not showing up?
- Verify GitHub token has correct scopes
- Check that posts folder exists in repo
- Ensure markdown files have correct frontmatter

### Comments not working?
- Verify Firebase credentials
- Check Firestore security rules
- Ensure collections exist in Firebase

### Build failing?
- Check environment variables are set
- Verify GitHub repo access
- Look at Cloudflare Pages build logs

## 📖 Documentation

For detailed architecture and implementation guide, see `BLUEPRINT.md`

## 🎓 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [GitHub API](https://docs.github.com/en/rest)
- [Cloudflare Pages](https://developers.cloudflare.com/pages)

## 📞 Support

For issues, questions, or feedback, please open an issue on GitHub or contact us through the Contact page.

---

**Built with ❤️ using Next.js, Firebase, and GitHub**
