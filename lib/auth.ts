import { cookies } from 'next/headers'

const ADMIN_SESSION_COOKIE = 'admin-session'

export async function isAdminAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies()
    const session = cookieStore.get(ADMIN_SESSION_COOKIE)
    return session?.value === 'true'
  } catch {
    return false
  }
}

export async function setAdminSession(): Promise<void> {
  try {
    const cookieStore = await cookies()
    cookieStore.set(ADMIN_SESSION_COOKIE, 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60, // 24 hours
      path: '/',
    })
  } catch (error) {
    console.error('Error setting admin session:', error)
    throw error
  }
}

export async function clearAdminSession(): Promise<void> {
  try {
    const cookieStore = await cookies()
    cookieStore.delete(ADMIN_SESSION_COOKIE)
  } catch (error) {
    console.error('Error clearing admin session:', error)
    throw error
  }
}

export function verifyPassword(password: string): boolean {
  const adminPassword = process.env.ADMIN_PASSWORD
  if (!adminPassword) {
    console.error('ADMIN_PASSWORD environment variable not set')
    return false
  }
  return password === adminPassword
}
