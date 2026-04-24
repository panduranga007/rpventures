import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const isDirector = request.cookies.get('director_auth')?.value === 'true';
  const path = request.nextUrl.pathname;

  // Protect the Master routing page and the Letterhead tool
  // Allow /login, /delvino, /sol and all public assets to pass freely
  if (path === '/' || path.startsWith('/sol/letterhead')) {
    if (!isDirector) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};
