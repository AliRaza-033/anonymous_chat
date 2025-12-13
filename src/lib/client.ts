import { treaty } from '@elysiajs/eden'
import type { App } from '../app/api/[[...slugs]]/route'

// Use window.location.origin in browser, fallback for server-side
const getBaseUrl = () => {
  if (typeof window !== 'undefined') {
    // Browser should use relative path
    return window.location.origin;
  }
  // SSR should use localhost
  return 'http://localhost:3000';
};

export const client = treaty<App>(getBaseUrl()).api



