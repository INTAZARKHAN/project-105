'use client'
import Link from 'next/link'
import Navbar from "../components/Navbar"

export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-600 to-pink-500 flex items-center justify-center text-white font-bold">MI</div>
          <div>
            <div className="font-semibold">MUBSHAR INTAZAR KHURRAM</div>
            <div className="text-xs text-gray-500">AI • Products • Engineering</div>
          </div>
        </Link>

        <div className="hidden md:block">
          <Navbar />
        </div>
      </div>
    </header>
  )
}
