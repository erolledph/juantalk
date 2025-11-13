import Link from 'next/link'
import Image from 'next/image'
import { formatDate, truncateText } from '@/lib/utils'
import { BlogPost } from '@/lib/github'
import { Calendar, Clock, User, ArrowRight } from 'lucide-react'

interface BlogPostCardProps {
  post: BlogPost
}

export function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <article className="group flex flex-col h-full">
      {/* Image Container */}
      {post.image && (
        <Link href={`/blog/${post.slug}`} className="overflow-hidden rounded-lg mb-4">
          <div className="relative h-56 w-full bg-gray-200 dark:bg-gray-800">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
            />
          </div>
        </Link>
      )}

      {/* Category Tag */}
      {post.tags && post.tags.length > 0 && (
        <div className="mb-3">
          <span className="inline-block text-xs font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-wide">
            {post.tags[0]}
          </span>
        </div>
      )}

      {/* Title */}
      <Link href={`/blog/${post.slug}`}>
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors duration-200">
          {post.title}
        </h3>
      </Link>

      {/* Excerpt */}
      <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 flex-grow">
        {truncateText(post.excerpt || post.content, 120)}
      </p>

      {/* Meta Information */}
      <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-500 mb-4">
        <div className="flex items-center gap-1.5">
          <Calendar className="h-4 w-4" />
          {formatDate(post.date)}
        </div>
        {post.readingTime && (
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {post.readingTime} min
          </div>
        )}
      </div>

      {/* Author */}
      {post.author && (
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-4 pb-4 border-b border-gray-100 dark:border-gray-800">
          <User className="h-4 w-4" />
          {post.author}
        </div>
      )}

      {/* CTA Link */}
      <Link
        href={`/blog/${post.slug}`}
        className="inline-flex items-center gap-2 text-orange-600 dark:text-orange-400 font-medium group/link hover:text-orange-700 dark:hover:text-orange-300 transition-colors duration-200"
      >
        Read More
        <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
      </Link>
    </article>
  )
}
