'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

export default function NavBar(){
  const [open,setOpen]=useState(false)
  return (
    <header className="bg-white shadow-sm">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-brand">
          <Image src="/logo.svg" width={28} height={28} alt="LOOQING logo" />
          <span>LOOQING</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/search">Find Services</Link>
          <Link href="/signup">List Your Business</Link>
          <Link href="/how-it-works">How It Works</Link>
          <Link className="btn" href="/signin">Sign in</Link>
        </nav>
        <button className="md:hidden" onClick={()=>setOpen(!open)} aria-label="Menu">☰</button>
      </div>
      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="container py-4 flex flex-col gap-3">
            <Link href="/search">Find Services</Link>
            <Link href="/signup">List Your Business</Link>
            <Link href="/how-it-works">How It Works</Link>
            <Link className="btn" href="/signin">Sign in</Link>
          </div>
        </div>
      )}
    </header>
  )
}
