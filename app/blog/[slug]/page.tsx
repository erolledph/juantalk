import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { BlogPostCard } from '@/components/blog/BlogPostCard'
import { CommentSection } from '@/components/blog/CommentSection'
import { SubscribeForm } from '@/components/blog/SubscribeForm'
import { MarkdownRenderer } from '@/components/blog/MarkdownRenderer'
import { fetchPostsFromGitHub, BlogPost } from '@/lib/github'
import { formatDate } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Clock, User, Share2 } from 'lucide-react'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  try {
    const owner = process.env.GITHUB_OWNER
    const repo = process.env.GITHUB_REPO
    const token = process.env.GITHUB_TOKEN

    if (!owner || !repo || !token) {
      return []
    }

    const posts = await fetchPostsFromGitHub(owner, repo, token)
    return posts.map(post => ({ slug: post.slug }))
  } catch (error) {
    console.error('Error generating static params:', error)
    return []
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  try {
    const owner = process.env.GITHUB_OWNER
    const repo = process.env.GITHUB_REPO
    const token = process.env.GITHUB_TOKEN

    if (!owner || !repo || !token) {
      return { title: 'Blog Post' }
    }

    const posts = await fetchPostsFromGitHub(owner, repo, token)
    const post = posts.find(p => p.slug === params.slug)

    if (!post) {
      return { title: 'Not Found' }
    }

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

    return {
      title: `${post.title} | Jumble Blog`,
      description: post.excerpt || post.content.substring(0, 160),
      openGraph: {
        title: post.title,
        description: post.excerpt,
        url: `${baseUrl}/blog/${post.slug}`,
        type: 'article',
        publishedTime: post.date,
        authors: [post.author],
        images: post.image ? [{ url: post.image }] : [],
      },
      twitter: {
        card: 'summary_large_image',
        title: post.title,
        description: post.excerpt,
        images: post.image ? [post.image] : [],
      },
    }
  } catch (error) {
    console.error('Error generating metadata:', error)
    return { title: 'Blog Post' }
  }
}

interface BlogPostPageProps {
  params: { slug: string }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  let allPosts: BlogPost[] = []
  let post: BlogPost | null = null

  try {
    const owner = process.env.GITHUB_OWNER
    const repo = process.env.GITHUB_REPO
    const token = process.env.GITHUB_TOKEN

    if (owner && repo && token) {
      allPosts = await fetchPostsFromGitHub(owner, repo, token)
      post = allPosts.find(p => p.slug === params.slug) || null
    }
  } catch (error) {
    console.error('Error fetching posts:', error)
  }

  if (!post) {
    notFound()
  }

  // Get related posts (same tags)
  const relatedPosts: BlogPost[] = allPosts
    .filter(
      p =>
        p.id !== (post as BlogPost).id &&
        p.tags.some(tag => (post as BlogPost).tags.includes(tag))
    )
    .slice(0, 3)

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const postUrl = `${baseUrl}/blog/${(post as BlogPost).slug}`

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Link href="/" className="hover:text-gray-900 dark:hover:text-white">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-gray-900 dark:hover:text-white">
            Blog
          </Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-white">{post.title}</span>
        </div>

        {/* Header */}
        <article>
          {/* Featured Image */}
          {post.image && (
            <div className="mb-8 -mx-4 sm:mx-0 overflow-hidden rounded-lg">
              <Image
                src={post.image}
                alt={post.title}
                width={800}
                height={400}
                className="w-full object-cover"
                priority
              />
            </div>
          )}

          {/* Title */}
          <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl">
            {post.title}
          </h1>

          {/* Metadata */}
          <div className="mb-8 border-b border-gray-200 pb-8 dark:border-gray-800">
            <div className="flex flex-wrap gap-6 text-sm text-gray-600 dark:text-gray-400 mb-4">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                {post.author}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {formatDate(post.date)}
              </div>
              {post.readingTime && (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {post.readingTime} min read
                </div>
              )}
            </div>

            {/* Excerpt */}
            {post.excerpt && (
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                {post.excerpt}
              </p>
            )}

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                  <span
                    key={tag}
                    className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="prose dark:prose-invert max-w-none mb-12">
            <MarkdownRenderer content={post.content} />
          </div>

          {/* Share Buttons */}
          <div className="border-t border-gray-200 pt-8 dark:border-gray-800">
            <p className="mb-4 text-sm font-medium text-gray-900 dark:text-white">
              Share this article
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://twitter.com/intent/tweet?url=${postUrl}&text=${post.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:hover:bg-blue-800"
              >
                <Share2 className="h-4 w-4" />
                Twitter
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${postUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:hover:bg-blue-800"
              >
                <Share2 className="h-4 w-4" />
                Facebook
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${postUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:hover:bg-blue-800"
              >
                <Share2 className="h-4 w-4" />
                LinkedIn
              </a>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(postUrl)
                  alert('URL copied to clipboard!')
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
              >
                <Share2 className="h-4 w-4" />
                Copy Link
              </button>
            </div>
          </div>

          {/* Comments */}
          <CommentSection postSlug={post.slug} comments={[]} />
        </article>

        {/* Newsletter */}
        <section className="my-12">
          <SubscribeForm postSlug={post.slug} />
        </section>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="border-t border-gray-200 pt-12 dark:border-gray-800">
            <h2 className="mb-8 text-2xl font-bold text-gray-900 dark:text-white">
              Related Articles
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              {relatedPosts.map(relatedPost => (
                <BlogPostCard key={relatedPost.id} post={relatedPost} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}
