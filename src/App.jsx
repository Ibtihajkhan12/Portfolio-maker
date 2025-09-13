import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Builder from './pages/Builder'
import Portfolio from './pages/Portfolio'

export default function App(){
  return (
    <div className="min-h-screen">
      <header className="py-6 border-b border-slate-700/30">
        <div className="container flex items-center justify-between">
          <h1 className="text-2xl font-bold">Portfolio Builder Pro</h1>
          <nav className="space-x-4">
            <Link to="/" className="text-indigo-300 hover:text-white">Build</Link>
          </nav>
        </div>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Builder />} />
          <Route path="/portfolio/:id" element={<Portfolio />} />
        </Routes>
      </main>
    </div>
  )
}
