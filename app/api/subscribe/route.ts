import { NextRequest, NextResponse } from 'next/server'
import { validateEmail } from '@/lib/utils'

// Mock subscribers for now - will be replaced with Firebase
let mockSubscribers: any[] = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, postSlug } = body

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    if (!validateEmail(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Check if already subscribed
    if (mockSubscribers.some(sub => sub.email === email)) {
      return NextResponse.json(
        { error: 'Already subscribed' },
        { status: 409 }
      )
    }

    const subscriber = {
      id: `sub-${Date.now()}`,
      email,
      postSlug: postSlug || null,
      subscribedAt: new Date().toISOString(),
    }

    mockSubscribers.push(subscriber)

    return NextResponse.json(
      { success: true, message: 'Successfully subscribed' },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error subscribing:', error)
    return NextResponse.json(
      { error: 'Subscription failed' },
      { status: 500 }
    )
  }
}
