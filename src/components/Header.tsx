import React from 'react'

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500" />
          <span className="font-semibold text-lg">NovaMesh</span>
        </div>
        <nav className="flex items-center gap-4">
          <a href="#" className="text-sm text-gray-700">Explore</a>
          <a href="#" className="text-sm text-gray-700">Docs</a>
          <button className="px-3 py-1 bg-indigo-600 text-white rounded">Connect Wallet</button>
        </nav>
      </div>
    </header>
  )
}
