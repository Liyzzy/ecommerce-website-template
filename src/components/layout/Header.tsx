'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { ShoppingBag, Search, User, Menu, X } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import MobileNav from './MobileNav'

export default function Header() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [mounted, setMounted] = useState(false)
  const cartCount = useCartStore((s) => s.cartCount)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`
      setIsSearchOpen(false)
      setSearchQuery('')
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled || !isHome
            ? 'bg-white/90 backdrop-blur-xl shadow-soft py-3'
            : 'bg-transparent py-5'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center group">
              <span className={`text-xl font-heading font-bold transition-colors ${isScrolled || !isHome ? 'text-jungle' : 'text-white'
                }`}>
                Sabah<span className="text-gold">Treasures</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {[
                { href: '/', label: 'Home' },
                { href: '/products', label: 'Shop' },
                { href: '/about', label: 'About' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-all duration-300 hover:text-gold relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full ${isScrolled || !isHome ? 'text-charcoal' : 'text-white/90'
                    }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Search Toggle */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className={`p-2 rounded-full transition-all duration-300 hover:bg-white/20 ${isScrolled || !isHome ? 'text-charcoal hover:bg-sand-light' : 'text-white'
                  }`}
                aria-label="Search"
                id="search-toggle"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Account */}
              <Link
                href="/account"
                className={`p-2 rounded-full transition-all duration-300 hover:bg-white/20 hidden sm:flex ${isScrolled || !isHome ? 'text-charcoal hover:bg-sand-light' : 'text-white'
                  }`}
                aria-label="Account"
                id="account-link"
              >
                <User className="w-5 h-5" />
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className={`p-2 rounded-full transition-all duration-300 hover:bg-white/20 relative ${isScrolled || !isHome ? 'text-charcoal hover:bg-sand-light' : 'text-white'
                  }`}
                aria-label="Cart"
                id="cart-link"
              >
                <ShoppingBag className="w-5 h-5" />
                {mounted && cartCount() > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-terracotta text-white text-xs font-bold rounded-full flex items-center justify-center animate-fade-in">
                    {cartCount()}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`md:hidden p-2 rounded-full transition-all duration-300 ${isScrolled || !isHome ? 'text-charcoal' : 'text-white'
                  }`}
                aria-label="Menu"
                id="mobile-menu-toggle"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Search Bar (expandable) */}
          {isSearchOpen && (
            <form
              onSubmit={handleSearch}
              className="mt-4 animate-fade-in-up"
            >
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products..."
                  className="w-full px-5 py-3 rounded-xl bg-white/95 backdrop-blur-lg border border-sand-dark/30 text-charcoal placeholder-warm-gray focus:outline-none focus:ring-2 focus:ring-ocean/30 focus:border-ocean transition-all"
                  autoFocus
                  id="search-input"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-jungle text-white hover:bg-jungle-light transition-colors"
                  id="search-submit"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </header>

      {/* Mobile Navigation */}
      <MobileNav
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  )
}
