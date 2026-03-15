'use client'

import Link from 'next/link'
import { X, Home, ShoppingBag, User, Pencil, Settings, Info, LogIn } from 'lucide-react'

interface MobileNavProps {
  isOpen: boolean
  onClose: () => void
}

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/products', label: 'Shop', icon: ShoppingBag },
  { href: '/about', label: 'About', icon: Info },
  { href: '/account', label: 'Account', icon: User },
  { href: '/account/profile', label: 'Edit Profile', icon: Pencil },
  { href: '/account/settings', label: 'Settings', icon: Settings },
  { href: '/login', label: 'Login', icon: LogIn },
]

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[60] md:hidden">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Nav Panel */}
      <div className="absolute right-0 top-0 h-full w-[280px] bg-warm-white shadow-elevated animate-slide-in-right">
        <div className="flex items-center justify-between p-5 border-b border-sand-dark/20">
          <span className="text-lg font-heading font-bold text-jungle">
            Menu
          </span>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-sand-light transition-colors text-charcoal"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-charcoal hover:bg-jungle/5 hover:text-jungle transition-all duration-200 group"
            >
              <link.icon className="w-5 h-5 text-warm-gray group-hover:text-jungle transition-colors" />
              <span className="font-medium text-sm">{link.label}</span>
            </Link>
          ))}
        </nav>

        {/* Bottom CTA */}
        <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-sand-dark/20">
          <Link
            href="/products"
            onClick={onClose}
            className="block w-full text-center px-6 py-3 rounded-xl sabah-gradient text-white font-medium text-sm btn-hover-lift"
          >
            Browse All Products
          </Link>
        </div>
      </div>
    </div>
  )
}
