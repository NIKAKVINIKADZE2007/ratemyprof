import createMiddleware from 'next-intl/middleware';
import { routing } from './features/i18/routing';

export default createMiddleware(routing);

export const config = {
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};
