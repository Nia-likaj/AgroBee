import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Minimal middleware template for guarding routes.
// Assumes an auth cookie `token` (firebase id token) and optional `role` cookie exist.

const AUTH_COOKIE = 'token'
const ROLE_COOKIE = 'role'

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Protect dashboard and profile routes
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/profile')) {
    const token = req.cookies.get(AUTH_COOKIE)
    if (!token) {
      const url = req.nextUrl.clone()
      url.pathname = '/login'
      return NextResponse.redirect(url)
    }
  }

  // Protect admin routes and check role cookie (app must set role cookie on sign-in)
  if (pathname.startsWith('/admin')) {
    const token = req.cookies.get(AUTH_COOKIE)
    const role = req.cookies.get(ROLE_COOKIE)
    if (!token || role !== 'admin') {
      const url = req.nextUrl.clone()
      url.pathname = '/'
      return NextResponse.redirect(url)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/profile/:path*', '/admin/:path*'],
}
