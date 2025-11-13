'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { isAdminAuthenticated } from '@/lib/auth'

interface PostFormData {
  title: string
  author: string
  excerpt: string
  content: string
  tags: string
  image: string
}

export default function CreatePostPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPreview, setShowPreview] = useState(false)
  const [formData, setFormData] = useState<PostFormData>({
    title: '',
    author: 'Admin',
    excerpt: '',
    content: '',
    tags: '',
    image: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      if (!formData.title || !formData.content) {
        setError('Title and content are required')
        setIsLoading(false)
        return
      }

      // Note: This is a placeholder. You'll need to implement the actual
      // GitHub API integration on the backend
      // For now, this simulates the creation process
      
      alert('Post creation feature is coming soon!\n\nPlease set up:\n1. GitHub OAuth token\n2. GitHub repository\n3. Firebase Firestore\n\nSee the .env.example file for configuration.')

      setFormData({
        title: '',
        author: 'Admin',
        excerpt: '',
        content: '',
        tags: '',
        image: '',
      })
    } catch (err) {
      setError('Failed to create post. Please try again.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Create New Post
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Write and publish a new blog article
        </p>
      </div>

      {error && (
        <div className="rounded-lg bg-red-100 p-4 text-red-700 dark:bg-red-900 dark:text-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Title */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
              Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter post title"
              required
              maxLength={200}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* Author */}
          <div>
            <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
              Author
            </label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Author name"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
              Tags (comma-separated)
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="javascript, react, nextjs"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* Image URL */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
              Featured Image URL
            </label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* Excerpt */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
              Excerpt ({formData.excerpt.length}/200)
            </label>
            <textarea
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              placeholder="Brief description of your post..."
              maxLength={200}
              rows={2}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* Content */}
          <div className="md:col-span-2">
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-medium text-gray-900 dark:text-white">
                Content (Markdown) *
              </label>
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="text-sm text-blue-600 hover:underline dark:text-blue-400"
              >
                {showPreview ? 'Edit' : 'Preview'}
              </button>
            </div>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your post in Markdown format..."
              required
              rows={10}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 font-mono dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
            <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
              💡 Tip: Use Markdown syntax for formatting. # for headings, ** for bold, etc.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={isLoading}
            className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50 dark:bg-blue-700 dark:hover:bg-blue-800"
          >
            {isLoading ? 'Publishing...' : 'Publish Post'}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-lg border border-gray-300 px-6 py-2 font-medium text-gray-900 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-white dark:hover:bg-gray-900"
          >
            Cancel
          </button>
        </div>
      </form>

      {/* Setup Instructions */}
      <div className="rounded-lg border-l-4 border-blue-600 bg-blue-50 p-6 dark:border-blue-400 dark:bg-blue-950">
        <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
          ⚙️ To enable post creation:
        </h3>
        <ol className="space-y-1 text-sm text-blue-800 dark:text-blue-200 list-decimal list-inside">
          <li>Set <code className="bg-white dark:bg-gray-800 px-1 rounded text-xs">GITHUB_TOKEN</code>, <code className="bg-white dark:bg-gray-800 px-1 rounded text-xs">GITHUB_OWNER</code>, and <code className="bg-white dark:bg-gray-800 px-1 rounded text-xs">GITHUB_REPO</code> in .env.local</li>
          <li>Create a <code className="bg-white dark:bg-gray-800 px-1 rounded text-xs">posts</code> folder in your GitHub repository</li>
          <li>Configure GitHub webhook to Cloudflare Pages</li>
        </ol>
      </div>
    </div>
  )
}
