// app/sign-in/[[...rest]]/page.tsx - Clerk SignIn component (client)
'use client';
import { SignIn } from '@clerk/nextjs';

export default function SignInPage() {
  return (
    <main style={{maxWidth:640, margin:'4rem auto'}}>
      <h1>Sign in</h1>
      <SignIn />
    </main>
  );
}
