'use client'

import { useState } from 'react'
import { formatDate } from '@/lib/utils'
import { Heart, Reply, MessageSquare } from 'lucide-react'

interface Comment {
  id: string
  postSlug: string
  author: string
  email?: string
  content: string
  parentId?: string
  approved: boolean
  isAdmin?: boolean
  createdAt: string
}

interface CommentSectionProps {
  postSlug: string
  comments?: Comment[]
}

export function CommentSection({ postSlug, comments = [] }: CommentSectionProps) {
  const [newComment, setNewComment] = useState({
    author: '',
    email: '',
    content: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  const approvedComments = comments.filter(c => c.approved).sort((a, b) => {
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage('')

    try {
      const response = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newComment,
          postSlug,
        }),
      })

      if (response.ok) {
        setNewComment({ author: '', email: '', content: '' })
        setMessage('Comment submitted! Awaiting moderation.')
      } else {
        setMessage('Failed to submit comment. Please try again.')
      }
    } catch (error) {
      setMessage('Error submitting comment.')
      console.error(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="border-t border-gray-200 py-8 dark:border-gray-800">
      <h2 className="mb-8 text-2xl font-bold text-gray-900 dark:text-white">
        Comments ({approvedComments.length})
      </h2>

      {/* Comments List */}
      {approvedComments.length > 0 ? (
        <div className="mb-8 space-y-6">
          {approvedComments.map(comment => (
            <div
              key={comment.id}
              className="rounded-lg border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white">
                  {comment.author[0]?.toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {comment.author}
                    </p>
                    {comment.isAdmin && (
                      <span className="rounded-full bg-blue-600 px-2 py-1 text-xs font-bold text-white">
                        Admin
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {formatDate(comment.createdAt)}
                  </p>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300">{comment.content}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="mb-8 text-gray-600 dark:text-gray-400">
          No comments yet. Be the first to share your thoughts!
        </p>
      )}

      {/* Comment Form */}
      <div className="rounded-lg border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-900">
        <h3 className="mb-6 text-lg font-semibold text-gray-900 dark:text-white">
          Leave a Comment
        </h3>

        {message && (
          <div
            className={`mb-4 rounded-lg p-4 text-sm font-medium ${
              message.includes('failed') || message.includes('Error')
                ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-100'
                : 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100'
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <input
              type="text"
              placeholder="Your Name *"
              value={newComment.author}
              onChange={e =>
                setNewComment({ ...newComment, author: e.target.value })
              }
              required
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
            <input
              type="email"
              placeholder="Your Email (optional)"
              value={newComment.email}
              onChange={e =>
                setNewComment({ ...newComment, email: e.target.value })
              }
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>
          <textarea
            placeholder="Your Comment *"
            value={newComment.content}
            onChange={e =>
              setNewComment({ ...newComment, content: e.target.value })
            }
            required
            rows={5}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50 dark:bg-blue-700 dark:hover:bg-blue-800"
          >
            {isSubmitting ? 'Submitting...' : 'Post Comment'}
          </button>
        </form>
      </div>
    </section>
  )
}
