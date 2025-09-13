// components/AuthHeader.tsx
'use client';
import Link from 'next/link';
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs';

export default function AuthHeader() {
  return (
    <header style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 20px', borderBottom:'1px solid #eee'}}>
      <div style={{fontWeight:700}}>
        <Link href="/">My Clerk App</Link>
      </div>

      <div style={{display:'flex', gap:12, alignItems:'center'}}>
        <SignedOut>
          <SignInButton>
            <button style={{padding:'8px 12px'}}>Sign in</button>
          </SignInButton>
          <SignUpButton>
            <button style={{padding:'8px 12px'}}>Sign up</button>
          </SignUpButton>
        </SignedOut>

        <SignedIn>
          <UserButton />
        </SignedIn>
      </div>
    </header>
  );
}
