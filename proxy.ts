import { portfolioSubdomain } from "@/lib/config/site";
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

// 1. Define the ONLY routes that are PRIVATE.
const isProtectedRoute = createRouteMatcher([
  '/dashboard(.*)', 
  '/builder(.*)'
])

// 2. The Middleware: Handles Auth & Subdomain Routing
export default clerkMiddleware(async (auth, req) => {
  
  // --- PART A: THE CLERK BOUNCER ---
  // If the URL matches /dashboard or /builder, verify their ID
  if (isProtectedRoute(req)) {
    await auth.protect() // This throws them to the Sign-In page if they aren't logged in
  }

  // --- PART B: MULTI-TENANT SUBDOMAIN ROUTING ---
  const url = req.nextUrl;
  const hostname = req.headers.get("host") || "";

  const subdomain = portfolioSubdomain(hostname);
  if (subdomain && !url.pathname.startsWith("/api/")) {
    const destination = url.clone();
    destination.pathname = `/${subdomain}${url.pathname}`;
    return NextResponse.rewrite(destination);
  }

  // If it's a normal visit to buildfolyo.com, let Next.js handle it normally
  return NextResponse.next();
})

// 3. Next.js Config
export const config = {
  matcher: [
    // Skip Next.js internals and static files
    '/((?!api/webhook/cashfree|api/webhooks/clerk|_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Cashfree and Clerk authenticate callbacks with signatures on the raw body.
    '/api/((?!webhook/cashfree|webhooks/clerk).*)',
    '/trpc(.*)',
  ],
}