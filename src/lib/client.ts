import { treaty } from '@elysiajs/eden'
import type { App } from '../app/api/[[...slugs]]/route'

// Use NEXT_PUBLIC_SITE_URL from env or fallback to window.location.origin
const getBaseUrl = () => {
  // Always use env variable if set (works in both dev and prod)
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  
  // Fallback for browser
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  
  // Last resort fallback
  return 'http://localhost:3000';
};

export const client = treaty<App>(getBaseUrl()).api;



