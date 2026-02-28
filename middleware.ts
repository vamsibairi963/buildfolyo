import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

// 1. Define the ONLY routes that are PRIVATE.
// Because we only list these two, EVERYTHING ELSE (Pricing, Previews, Portfolios) is automatically PUBLIC!
const isProtectedRoute = createRouteMatcher([
  '/dashboard(.*)', 
  '/builder(.*)'
])

// 2. The Bouncer: Intercepts the user's request
export default clerkMiddleware(async (auth, req) => {
  // If the URL matches /dashboard or /builder, check their ID
  if (isProtectedRoute(req)) {
    await auth.protect() // This throws them to the Sign-In page if they aren't logged in
  }
})

// 3. Next.js Config (Tells Next.js to run this file on every page load)
export const config = {
  matcher: [
    // Skip Next.js internals and static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}