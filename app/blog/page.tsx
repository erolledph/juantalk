import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { BlogPostCard } from '@/components/blog/BlogPostCard'
import { SubscribeForm } from '@/components/blog/SubscribeForm'
import { fetchPostsFromGitHub, BlogPost } from '@/lib/github'

export const metadata = {
  title: 'Blog | Jumble',
  description: 'Read our latest articles, stories, and insights.',
}

export default async function BlogPage() {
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

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Latest Articles
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Explore {posts.length} {posts.length === 1 ? 'article' : 'articles'} from our writers.
          </p>
        </div>

        {/* Blog Grid */}
        {posts.length > 0 ? (
          <>
            <div className="grid gap-8 mb-16 md:grid-cols-2 lg:grid-cols-3">
              {posts.map(post => (
                <BlogPostCard key={post.id} post={post} />
              ))}
            </div>

            {/* Newsletter */}
            <div className="mt-20 mb-20">
              <SubscribeForm />
            </div>
          </>
        ) : (
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-12 text-center dark:border-gray-800 dark:bg-gray-900">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              No blog posts yet. Check back soon!
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
