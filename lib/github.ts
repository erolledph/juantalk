import matter from 'gray-matter'

export interface BlogPost {
  id: string
  slug: string
  title: string
  content: string
  excerpt: string
  date: string
  author: string
  tags: string[]
  image?: string
  readingTime?: number
}

export async function fetchPostsFromGitHub(
  owner: string,
  repo: string,
  token: string
): Promise<BlogPost[]> {
  try {
    // Fetch list of files in /posts directory
    const response = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/contents/posts`,
      {
        headers: {
          Authorization: `token ${token}`,
          Accept: 'application/vnd.github.v3+json',
        },
      }
    )

    if (!response.ok) {
      console.error('Failed to fetch posts from GitHub:', response.statusText)
      return []
    }

    const files = await response.json()

    // Filter for markdown files and fetch content
    const posts: BlogPost[] = []

    for (const file of files) {
      if (file.name.endsWith('.md')) {
        const contentResponse = await fetch(file.download_url)
        const markdown = await contentResponse.text()

        // Parse frontmatter
        const { data, content } = matter(markdown)

        const slug = file.name.replace('.md', '')
        const readingTime = calculateReadingTime(content)

        posts.push({
          id: slug,
          slug,
          title: data.title || 'Untitled',
          content,
          excerpt: data.excerpt || '',
          date: data.date || new Date().toISOString().split('T')[0],
          author: data.author || 'Anonymous',
          tags: data.tags ? data.tags.split(',').map((tag: string) => tag.trim()) : [],
          image: data.image || '',
          readingTime,
        })
      }
    }

    // Sort by date (newest first)
    return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  } catch (error) {
    console.error('Error fetching posts from GitHub:', error)
    return []
  }
}

export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200
  const words = content.trim().split(/\s+/).length
  return Math.ceil(words / wordsPerMinute)
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export async function createPostOnGitHub(
  owner: string,
  repo: string,
  token: string,
  title: string,
  content: string,
  metadata: {
    author: string
    excerpt: string
    tags: string[]
    image?: string
  }
): Promise<boolean> {
  try {
    const slug = generateSlug(title)
    const date = new Date().toISOString().split('T')[0]

    const frontmatter = `---
title: ${title}
date: ${date}
author: ${metadata.author}
excerpt: ${metadata.excerpt}
tags: ${metadata.tags.join(', ')}
${metadata.image ? `image: ${metadata.image}` : ''}
---

${content}`

    const encodedContent = Buffer.from(frontmatter).toString('base64')

    const response = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/contents/posts/${slug}.md`,
      {
        method: 'PUT',
        headers: {
          Authorization: `token ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `Add post: ${title}`,
          content: encodedContent,
          branch: 'main',
        }),
      }
    )

    return response.ok
  } catch (error) {
    console.error('Error creating post on GitHub:', error)
    return false
  }
}

export async function deletePostOnGitHub(
  owner: string,
  repo: string,
  token: string,
  slug: string
): Promise<boolean> {
  try {
    // First, get the file SHA
    const getResponse = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/contents/posts/${slug}.md`,
      {
        headers: {
          Authorization: `token ${token}`,
          Accept: 'application/vnd.github.v3+json',
        },
      }
    )

    if (!getResponse.ok) {
      return false
    }

    const { sha } = await getResponse.json()

    // Delete the file
    const deleteResponse = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/contents/posts/${slug}.md`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `token ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `Delete post: ${slug}`,
          sha,
          branch: 'main',
        }),
      }
    )

    return deleteResponse.ok
  } catch (error) {
    console.error('Error deleting post from GitHub:', error)
    return false
  }
}
