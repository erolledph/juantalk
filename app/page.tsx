import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { BlogPostCard } from '@/components/blog/BlogPostCard'
import { SubscribeForm } from '@/components/blog/SubscribeForm'
import { fetchPostsFromGitHub, BlogPost } from '@/lib/github'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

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
        {/* Hero Section - Elegant & Minimal */}
        <section className="py-20 text-center sm:py-32 space-y-8">
          <div className="space-y-4">
            <span className="inline-block px-4 py-2 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-sm font-medium">
              Welcome to JuanTalk
            </span>
            <h1 className="text-6xl sm:text-7xl font-serif font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
              Random Thoughts,<br />Real Insights
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Exploring Asia, Philippines culture, agriculture, weather patterns, and life&apos;s fascinating peculiarities through authentic observations.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-medium rounded-lg hover:shadow-lg transition-shadow duration-200"
            >
              Start Reading <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href="#newsletter"
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white font-medium rounded-lg hover:border-orange-600 dark:hover:border-orange-500 transition-colors duration-200"
            >
              Subscribe Now
            </a>
          </div>
        </section>

        {/* Featured Posts Section */}
        {featuredPosts.length > 0 && (
          <section className="py-24 border-t border-gray-100 dark:border-gray-800">
            <div className="mb-16 space-y-2">
              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-gray-900 dark:text-white">
                Latest Articles
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Discover our most recent insights and observations
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {featuredPosts.map(post => (
                <BlogPostCard key={post.id} post={post} />
              ))}
            </div>

            <div className="mt-16 text-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-6 py-3 font-medium text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 transition-colors border-b-2 border-orange-600 dark:border-orange-400"
              >
                View All Articles <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </section>
        )}

        {/* Newsletter Section */}
        <section id="newsletter" className="py-24 border-t border-gray-100 dark:border-gray-800">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-4">
                Stay in the Loop
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Get the latest thoughts delivered to your inbox. No spam, just authentic insights.
              </p>
            </div>
            <SubscribeForm />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 border-t border-gray-100 dark:border-gray-800">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-6">
              Got random thoughts to share?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Have insights on Asia, Philippines, agriculture, weather, lotto, or life observations? We&apos;d love to hear from you.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-medium rounded-lg hover:shadow-lg transition-shadow duration-200"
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
