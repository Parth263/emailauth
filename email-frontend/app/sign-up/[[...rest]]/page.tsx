// app/sign-up/[[...rest]]/page.tsx - Clerk SignUp component (client)
'use client';
import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <main style={{maxWidth:640, margin:'4rem auto'}}>
      <h1>Sign up</h1>
      <SignUp />
    </main>
  );
}
