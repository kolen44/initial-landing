import { NextRequest } from 'next/server';
import createIntlMiddleware from 'next-intl/middleware';
import { v4 as uuidv4 } from 'uuid';

export default function middleware(request: NextRequest) {
  // Use the incoming request
  const nextUrl = request.nextUrl;
  const userIdCookie = request.cookies.get('user_id');

  // Create and call the next-intl middleware
  const handleI18nRouting = createIntlMiddleware({
    locales: ['ru'],
    defaultLocale: 'ru',
    localePrefix: 'as-needed',
  });
  const response = handleI18nRouting(request);

  // Alter the response and add necessary for us data to headers and Cookies
  response.headers.set('x-origin', nextUrl.origin);
  response.headers.set('x-pathname', nextUrl.pathname);

  if (!userIdCookie) {
    const newUserId = uuidv4();

    response.headers.set('x-user-id', newUserId);
    response.cookies.set('user_id', newUserId);
  }

  return response;
}

// Match all paths except for the api and paths containing dot (files)
export const config = { matcher: '/((?!.*\\.|api\\/).*)' };
