'use client'

import { LogOut, ChevronRight } from 'lucide-react'
import { signOut } from 'next-auth/react'

export default function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: '/login' })}
      className="flex items-center gap-4 w-full bg-white rounded-2xl p-5 shadow-soft hover:shadow-elevated transition-all group text-left"
    >
      <div className="w-12 h-12 rounded-xl bg-terracotta/5 flex items-center justify-center text-terracotta flex-shrink-0 group-hover:bg-terracotta group-hover:text-white transition-colors">
        <LogOut className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-heading font-semibold text-charcoal text-sm">Sign Out</h3>
        <p className="text-xs text-warm-gray mt-0.5">Log out of your account</p>
      </div>
      <ChevronRight className="w-5 h-5 text-warm-gray group-hover:text-terracotta group-hover:translate-x-1 transition-all" />
    </button>
  )
}
