import { NextRequest, NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const authenticated = await isAdminAuthenticated()
    if (!authenticated) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { parentCommentId, author, content, postSlug } = body

    if (!parentCommentId || !content) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const reply = {
      id: `comment-${Date.now()}`,
      postSlug,
      author: author || 'Admin',
      content,
      parentId: parentCommentId,
      approved: true,
      isAdmin: true,
      createdAt: new Date().toISOString(),
    }

    // Would be saved to Firebase in production
    return NextResponse.json(reply, { status: 201 })
  } catch (error) {
    console.error('Error creating reply:', error)
    return NextResponse.json(
      { error: 'Failed to create reply' },
      { status: 500 }
    )
  }
}
