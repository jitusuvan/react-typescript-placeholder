import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="px-4 py-6 sm:px-6 lg:px-8">
      <nav className="flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-2xl">⚡</span>
          <div className="text-2xl font-bold text-blue-600">TypeScript Starter</div>
        </Link>
        <div className="hidden md:flex space-x-8">
          <a href="#" className="text-gray-600 hover:text-gray-900">Components</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Hooks</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Utils</a>
          <Link to="/demo" className="text-gray-600 hover:text-gray-900">Demo</Link>
        </div>
        <div className="flex items-center space-x-4">
          <Link to="/login" className="hidden md:block px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50">
            Get Started
          </Link>
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
      
      <div className={`md:hidden fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">⚡</span>
              <div className="text-xl font-bold text-blue-600">TypeScript Starter</div>
            </div>
            <button onClick={() => setIsMenuOpen(false)} className="p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex flex-col space-y-6">
            <a href="#" className="text-gray-600 hover:text-gray-900 text-lg">Components</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 text-lg">Hooks</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 text-lg">Utils</a>
            <Link to="/demo" className="text-gray-600 hover:text-gray-900 text-lg">Demo</Link>
            <Link to="/login" className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 text-center mt-4">
              Get Started
            </Link>
          </div>
        </div>
      </div>

    </header>
  )
}