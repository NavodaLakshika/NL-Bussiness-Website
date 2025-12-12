'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Phone, Mail } from 'lucide-react'

export default function ProfessionalNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav 
      className={`fixed top-3 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-transparent' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          
          {/* Logo */}
          <a href="/" className="flex items-center space-x-2 group">
            <div className="
              w-9 h-9
              bg-transparent
              border-2 border-white
              rounded-lg
              flex items-center justify-center
              shadow-lg
              hover:bg-white
              transition transform
              hover:scale-105
              duration-300
              border border-white/25
            ">
              <span className="text-white font-bold text-lg 
                             group-hover:text-black
                             hover:shadow-xl hover:shadow-blue-500/30 
                             hover:scale-105 transition-all duration-300">
                N
              </span>
            </div>
            <div className="flex flex-col">
              <span className={`text-base font-bold leading-tight transition-colors ${
                scrolled ? 'text-gray-900' : 'text-white'
              }`}>
                NavodDev 
              </span>
              <span className={`text-[10px] font-medium transition-colors ${
                scrolled ? 'text-gray-600' : 'text-white/80'
              }`}>
                Professional Websites
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 ${
                  scrolled
                    ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-3">
            {/* Contact Info - Desktop Only */}
            <div className="hidden xl:flex items-center space-x-3">
              <a 
                href="tel:+94721200008" 
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  scrolled
                    ? 'text-gray-700 hover:bg-gray-100'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <Phone size={16} />
                <span className="font-medium">+94 (072) 120-008</span>
              </a>
            </div>
            
            {/* CTA Button */}
            <a 
              href="#contact" 
              className="hidden md:flex items-center gap-2 bg-gradient-to-r border-2 border-white text-white font-bold px-4 py-2 text-sm rounded-lg hover:bg-white hover:text-black transition transform hover:scale-105"
            >
              <Mail size={16} />
              Get Quote
            </a>
            
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrolled
                  ? 'text-gray-700 hover:bg-gray-100'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            mobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className={`py-4 space-y-2 ${scrolled ? 'bg-white' : 'bg-gray-900/95 backdrop-blur-lg'}`}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                  scrolled
                    ? 'text-gray-700 hover:bg-gray-100'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                {link.name}
              </a>
            ))}
            
            <div className="pt-3 space-y-2">
              <a 
                href="tel:+94721200008"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm ${
                  scrolled
                    ? 'text-gray-700 hover:bg-gray-100'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <Phone size={16} />
                <span className="font-medium">+94 (72) 120-008</span>
              </a>
              
              <a 
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:shadow-xl transition-all"
              >
                <Mail size={16} />
                Get Free Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}