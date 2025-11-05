'use client'

import { useState } from 'react'
import { Menu, X, User } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">S</span>
            </div>
            <span className="text-xl font-bold text-gray-900">SparkleClean</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-gray-600 hover:text-primary-600">Services</a>
            <a href="#how-it-works" className="text-gray-600 hover:text-primary-600">How It Works</a>
            <a href="#cleaners" className="text-gray-600 hover:text-primary-600">Find Cleaners</a>
            <button className="btn-primary">Sign In</button>
          </nav>

          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <a href="#services" className="text-gray-600 hover:text-primary-600">Services</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-primary-600">How It Works</a>
              <a href="#cleaners" className="text-gray-600 hover:text-primary-600">Find Cleaners</a>
              <button className="btn-primary">Sign In</button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}