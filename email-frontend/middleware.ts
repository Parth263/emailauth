/**
 * middleware.ts
 * - Uses clerkMiddleware() from @clerk/nextjs/server (App Router)
 * - Place at project root or src/ if you use src/
 */
import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    // run middleware for app routes & API routes, skip _next and static assets
    "/((?!_next|[^?]*\\.(?:html?|css|js|map|json|ico|png|jpg|jpeg|svg|webp)).*)",
    "/api/:path*",
  ],
};
