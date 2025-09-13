// app/page.tsx - public landing page
import Link from 'next/link';

export default function HomePage() {
  return (
    <main style={{textAlign:'center', marginTop:'6rem'}}>
      <h1 style={{fontSize:40}}>Welcome to My Clerk App</h1>
      <p style={{color:'#666', fontSize:18, marginBottom:20}}>Sign up or sign in to access your dashboard.</p>

      <div style={{display:'flex', gap:12, justifyContent:'center'}}>
        <Link href="/sign-in" style={{padding:'10px 16px', border:'1px solid #222'}}>Sign in</Link>
        <Link href="/sign-up" style={{padding:'10px 16px'}}>Sign up</Link>
        <Link href="/dashboard" style={{padding:'10px 16px', border:'1px solid #ccc'}}>Go to dashboard</Link>
      </div>
    </main>
  );
}
