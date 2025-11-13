import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  // Check if user is accessing admin routes
  const pathname = request.nextUrl.pathname

  // Admin routes that require authentication
  const adminRoutes = ['/admin/dashboard', '/admin/create', '/admin/edit', '/admin/comments']

  const isAdminRoute = adminRoutes.some(route => pathname.startsWith(route))

  if (isAdminRoute) {
    // Check for admin session cookie
    const session = request.cookies.get('admin-session')

    if (!session || session.value !== 'true') {
      // Redirect to login
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
