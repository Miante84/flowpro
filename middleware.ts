export { default } from 'next-auth/middleware'
export const config = { matcher: ['/((?!api|login|register|_next|favicon.ico|manifest.json|sw.js|icons|$).*)'] }
