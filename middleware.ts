import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') || '';
  const xSite = request.headers.get('x-site');
  if (xSite) {
    return NextResponse.next();
  }
  if (host.includes('astrogtm.com')) {
    const response = NextResponse.redirect(new URL('/astrorank', request.url), 307);
    response.headers.set('Cache-Control', 'no-store');
    return response;
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!admin|astrorank|llms\.txt|robots\.txt|sitemap\.xml|_next|favicon\.ico|icon\.svg|og-default\.png).*)',
  ],
};
