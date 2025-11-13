import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { BlogPostCard } from '@/components/blog/BlogPostCard'
import { SubscribeForm } from '@/components/blog/SubscribeForm'
import { fetchPostsFromGitHub, BlogPost } from '@/lib/github'
import Link from 'next/link'
import { ArrowRight, BookOpen, Users, Zap } from 'lucide-react'

export default async function Home() {
  let posts: BlogPost[] = []

  try {
    const owner = process.env.GITHUB_OWNER
    const repo = process.env.GITHUB_REPO
    const token = process.env.GITHUB_TOKEN

    if (owner && repo && token) {
      posts = await fetchPostsFromGitHub(owner, repo, token)
    }
  } catch (error) {
    console.error('Failed to fetch posts:', error)
  }

  const featuredPosts = posts.slice(0, 3)

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="py-20 text-center sm:py-32">
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
            JuanTalk
          </h1>
          <p className="mb-8 text-xl text-gray-600 dark:text-gray-300">
            Random thoughts on Asia, Philippines, agriculture, weather, lotto, and life.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-8 py-3 font-medium text-white transition-colors hover:bg-orange-700 dark:bg-orange-700 dark:hover:bg-orange-800"
            >
              Read Blog <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href="#newsletter"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-8 py-3 font-medium text-gray-900 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-white dark:hover:bg-gray-900"
            >
              Subscribe
            </a>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-8 dark:border-gray-800 dark:bg-gray-900">
              <div className="mb-4 rounded-full bg-orange-100 p-3 w-fit dark:bg-orange-900">
                <Zap className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                Fresh Perspectives
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Unique insights on Asia, Philippines culture, agriculture, and everyday observations.
              </p>
            </div>

            <div className="rounded-lg border border-gray-200 bg-gray-50 p-8 dark:border-gray-800 dark:bg-gray-900">
              <div className="mb-4 rounded-full bg-green-100 p-3 w-fit dark:bg-green-900">
                <BookOpen className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                Diverse Topics
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                From weather patterns and lotto musings to agricultural insights and life reflections.
              </p>
            </div>

            <div className="rounded-lg border border-gray-200 bg-gray-50 p-8 dark:border-gray-800 dark:bg-gray-900">
              <div className="mb-4 rounded-full bg-purple-100 p-3 w-fit dark:bg-purple-900">
                <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                Community Driven
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Share your thoughts, comment on posts, and connect with like-minded readers.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <section className="py-16 sm:py-24">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                Featured Articles
              </h2>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                Check out our latest and most popular posts.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {featuredPosts.map(post => (
                <BlogPostCard key={post.id} post={post} />
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-900 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-white dark:hover:bg-gray-900"
              >
                View All Articles <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </section>
        )}

        {/* Newsletter Section */}
        <section id="newsletter" className="py-16 sm:py-24">
          <div className="rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 p-8 dark:from-blue-900/30 dark:to-purple-900/30 md:p-12">
            <div className="max-w-2xl mx-auto">
              <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">
                Stay Updated
              </h2>
              <p className="mb-8 text-gray-600 dark:text-gray-300">
                Subscribe to get the latest articles delivered directly to your inbox every week.
              </p>
              <SubscribeForm />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-24">
          <div className="rounded-lg border border-gray-200 bg-white p-8 text-center dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
              Got random thoughts to share?
            </h2>
            <p className="mb-6 text-gray-600 dark:text-gray-300">
              If you have insights on Asia, Philippines, agriculture, weather, lotto, or life observations, we&apos;d love to hear from you!
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-6 py-3 font-medium text-white transition-colors hover:bg-orange-700 dark:bg-orange-700 dark:hover:bg-orange-800"
            >
              Get in Touch
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
