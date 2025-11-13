import { NextRequest, NextResponse } from 'next/server'

// Mock comments data for now - will be replaced with Firebase
let mockComments: any[] = []

export async function GET(request: NextRequest) {
  try {
    // This would fetch from Firebase in production
    return NextResponse.json(mockComments)
  } catch (error) {
    console.error('Error fetching comments:', error)
    return NextResponse.json(
      { error: 'Failed to fetch comments' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { postSlug, author, email, content, parentId } = body

    if (!postSlug || !author || !content) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const comment = {
      id: `comment-${Date.now()}`,
      postSlug,
      author,
      email: email || null,
      content,
      parentId: parentId || null,
      approved: false,
      isAdmin: false,
      createdAt: new Date().toISOString(),
    }

    mockComments.push(comment)

    return NextResponse.json(comment, { status: 201 })
  } catch (error) {
    console.error('Error creating comment:', error)
    return NextResponse.json(
      { error: 'Failed to create comment' },
      { status: 500 }
    )
  }
}
