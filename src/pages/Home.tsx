import React from 'react'

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-semibold">NovaMesh</h1>
      <p className="mt-4 text-gray-600">Agent marketplace for AI-driven trading, analytics, and automation.</p>

      <section className="mt-8">
        <h2 className="text-xl font-medium">Getting started</h2>
        <ul className="list-disc ml-6 mt-2 text-gray-700">
          <li>Discover agents</li>
          <li>One-click payments via Stellar/Freighter</li>
          <li>Developer dashboard & analytics</li>
        </ul>
      </section>
    </div>
  )
}
