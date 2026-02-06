import { redirect, fail } from '@sveltejs/kit';
import type { RequestEvent } from '@sveltejs/kit';
import { PASSWORD } from '$env/static/private';

export const load = async ({ url }: RequestEvent) => {
  return {
    redirectTo: url.searchParams.get('redirectTo') || '/'
  };
};

export const actions = {
  default: async ({ request }: RequestEvent) => {
    const data = await request.formData();
    const password = data.get('password') as string;
    const redirectTo = data.get('redirectTo') as string || '/';
    
    if (!password) {
      return fail(400, { error: 'Password is required' });
    }
    
    if (password === PASSWORD) {
      // Redirect to originally requested page
      throw redirect(302, redirectTo);
    } else {
      return fail(401, { error: 'Invalid password. Please try again.' });
    }
  }
};