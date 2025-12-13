import { treaty } from '@elysiajs/eden'
import type { App } from '../app/api/[[...slugs]]/route'

// Use empty string to use relative URLs (same origin)
export const client = treaty<App>('').api



