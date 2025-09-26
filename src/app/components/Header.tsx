// src/app/components/Header.tsx
'use client'
import Link from 'next/link'

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-purple-800 via-indigo-700 to-purple-900 shadow-lg">
      <nav className="container mx-auto flex justify-between items-center px-4 py-4 text-white">
        <h1 className="text-2xl font-bold tracking-wide">🌟 My Portfolio</h1>
        <div className="space-x-6 font-medium">
          <Link href="/">Home</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </nav>
    </header>
  )
}

export default Header
