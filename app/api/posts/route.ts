import { NextRequest, NextResponse } from 'next/server'
import { fetchPostsFromGitHub, createPostOnGitHub } from '@/lib/github'

export async function GET() {
  try {
    const owner = process.env.GITHUB_OWNER
    const repo = process.env.GITHUB_REPO
    const token = process.env.GITHUB_TOKEN

    if (!owner || !repo || !token) {
      return NextResponse.json(
        { error: 'GitHub configuration missing' },
        { status: 500 }
      )
    }

    const posts = await fetchPostsFromGitHub(owner, repo, token)
    return NextResponse.json(posts)
  } catch (error) {
    console.error('Error fetching posts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    // Verify admin session
    const session = request.cookies.get('admin-session')
    if (!session || session.value !== 'true') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { title, content, author, excerpt, tags, image } = body

    if (!title || !content) {
      return NextResponse.json(
        { error: 'Title and content are required' },
        { status: 400 }
      )
    }

    const owner = process.env.GITHUB_OWNER
    const repo = process.env.GITHUB_REPO
    const token = process.env.GITHUB_TOKEN

    if (!owner || !repo || !token) {
      return NextResponse.json(
        { error: 'GitHub configuration missing' },
        { status: 500 }
      )
    }

    const success = await createPostOnGitHub(owner, repo, token, title, content, {
      author: author || 'Admin',
      excerpt: excerpt || '',
      tags: tags || [],
      image: image || undefined,
    })

    if (!success) {
      return NextResponse.json(
        { error: 'Failed to create post on GitHub' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { message: 'Post created successfully and pushed to GitHub' },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating post:', error)
    return NextResponse.json(
      { error: 'Failed to create post' },
      { status: 500 }
    )
  }
}
