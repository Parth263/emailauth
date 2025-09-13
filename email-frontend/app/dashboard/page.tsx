// app/dashboard/page.tsx - server protected route using auth() from @clerk/nextjs/server
import { auth } from '@clerk/nextjs/server';
import Link from 'next/link';

export default async function DashboardPage() {
  const { isAuthenticated, redirectToSignIn, userId } = await auth();

  if (!isAuthenticated) {
    return redirectToSignIn();
  }

  return (
    <main style={{marginTop:24}}>
      <h1>Dashboard</h1>
      <p>
        Welcome — your Clerk user id: <code style={{background:'#f6f6f6', padding:'2px 6px'}}>{userId}</code>
      </p>
      <p><Link href="/">← Back to home</Link></p>
    </main>
  );
}
