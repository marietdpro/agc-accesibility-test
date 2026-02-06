import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
  const { url } = event;
  
  // Skip authentication for login page, static assets, and API routes
  if (url.pathname === '/login' || 
      url.pathname.startsWith('/api/') ||
      url.pathname.startsWith('/_app/') ||
      url.pathname.startsWith('/favicon')) {
    return resolve(event);
  }
  
  // Protect ALL routes except login
  const redirectTo = encodeURIComponent(url.pathname + url.search);
  throw redirect(302, `/login?redirectTo=${redirectTo}`);
};