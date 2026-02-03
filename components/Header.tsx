'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'Über mich' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#preise', label: 'Preise' },
  { href: '#kontakt', label: 'Kontakt' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // On subpages, always show solid header
  const showSolidHeader = isScrolled || !isHomePage

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        showSolidHeader
          ? 'bg-white/95 backdrop-blur-sm shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className={`text-xl font-bold transition-colors ${
            showSolidHeader ? 'text-dunkel-900' : 'text-white'
          }`}
        >
          Paule<span className="text-meer-400">.</span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={isHomePage ? link.href : `/${link.href}`}
                className={`text-sm font-medium hover:text-meer-500 transition-colors ${
                  showSolidHeader ? 'text-dunkel-800' : 'text-white/90'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Button Desktop */}
        <Link
          href={isHomePage ? '#kontakt' : '/#kontakt'}
          className={`hidden md:inline-block px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${
            showSolidHeader
              ? 'bg-meer-500 text-white hover:bg-meer-600'
              : 'bg-white text-dunkel-900 hover:bg-sand-100'
          }`}
        >
          Projekt anfragen
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`md:hidden p-2 ${showSolidHeader ? 'text-dunkel-900' : 'text-white'}`}
          aria-label="Menü öffnen"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <ul className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={isHomePage ? link.href : `/${link.href}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 text-dunkel-800 hover:text-meer-500"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={isHomePage ? '#kontakt' : '/#kontakt'}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-center bg-meer-500 text-white py-3 rounded-lg font-medium hover:bg-meer-600"
              >
                Projekt anfragen
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
