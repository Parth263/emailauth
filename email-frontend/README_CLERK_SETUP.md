# Clerk Setup (App Router) — Quick Steps

1. Copy `.env.example` to `.env.local` and add keys from your Clerk Dashboard:
   - NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY (publishable key)
   - CLERK_SECRET_KEY (secret key)
   - NEXT_PUBLIC_BASE_URL (e.g. http://localhost:3000)

2. Install dependencies (if not already done):
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Visit http://localhost:3000 to see your app!

## What's included:

- **middleware.ts** - Clerk middleware for route protection
- **AuthHeader** - Navigation with sign in/up buttons and user menu
- **Landing page** - Public homepage with auth links
- **Sign in/up pages** - Clerk authentication components
- **Dashboard** - Protected route that requires authentication
- **App Router layout** - ClerkProvider wrapping the entire app

## Next steps:

1. Set up your Clerk application at https://clerk.com
2. Add your environment variables to `.env.local`
3. Customize the styling and components as needed
4. Add more protected routes using the `auth()` function from `@clerk/nextjs/server`
