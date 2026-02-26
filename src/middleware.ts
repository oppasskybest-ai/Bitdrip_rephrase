import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const isConnected = request.cookies.get('wallet_connected')?.value
  const { pathname } = request.nextUrl

  // Redirect connected users away from landing/connect to dashboard
  if ((pathname === '/' || pathname === '/connect') && isConnected) {
    const alreadyRedirected = request.cookies.get('redirect_attempted')?.value
    if (alreadyRedirected) {
      const response = NextResponse.next()
      response.cookies.delete('redirect_attempted')
      return response
    }
    const response = NextResponse.redirect(new URL('/dashboard', request.url))
    response.cookies.set('redirect_attempted', '1', { maxAge: 5, path: '/' })
    return response
  }

  // PORTFOLIO MODE: allow viewing dashboard without wallet connection
  // Remove this block when real wallet auth is implemented
  if (pathname.startsWith('/dashboard') && !isConnected) {
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/connect', '/dashboard/:path*'],
}




