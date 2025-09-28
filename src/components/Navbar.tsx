'use client'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="flex items-center gap-4">
      <Link href="/products" className="text-sm hover:text-indigo-600">Products</Link>
      <Link href="/about" className="text-sm hover:text-indigo-600">About</Link>
      <Link href="/contact" className="text-sm hover:text-indigo-600">Contact</Link>
      <Link href="/cart" className="ml-4 px-3 py-2 border rounded text-sm">Cart</Link>
    </nav>
  )
}
