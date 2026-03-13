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

  // Define your core root domains (Include localhost for testing!)
  const rootDomains = [
    "localhost:3000",
    "buildfolyo.com",
    "www.buildfolyo.com",
    "buildfolyo.in",
    "www.buildfolyo.in",
    "buildfolyo.com.vercel.app",
    "buildbuildfolyo.com.vercel.app"
  ];

  // Check if the current visit is a SUBDOMAIN
  const isSubdomain = !rootDomains.includes(hostname);

  if (isSubdomain) {
    // Extract the username (e.g., "vamsi" from "vamsi.buildfolyo.com" or "vamsi.localhost:3000")
    const subdomain = hostname.split('.')[0];
    
    // SILENT REWRITE: Serve the /[username] route dynamically!
    // Example: vamsi.buildfolyo.com/about -> /vamsi/about
    return NextResponse.rewrite(new URL(`/${subdomain}${url.pathname}`, req.url));
  }

  // If it's a normal visit to buildfolyo.com, let Next.js handle it normally
  return NextResponse.next();
})

// 3. Next.js Config
export const config = {
  matcher: [
    // Skip Next.js internals and static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}