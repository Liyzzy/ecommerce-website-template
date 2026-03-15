'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Mail, Lock, UserPlus } from 'lucide-react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setErrorMsg("")
    
    const formData = new FormData(e.currentTarget)
    const firstName = formData.get("firstName") as string
    const lastName = formData.get("lastName") as string
    const email = formData.get("email") as string
    const password = formData.get("password") as string
    const confirmPassword = formData.get("confirmPassword") as string

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match")
      setIsLoading(false)
      return
    }

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, password }),
      })

      if (!res.ok) {
        const data = await res.json()
        setErrorMsg(data.message || "Registration failed")
        setIsLoading(false)
        return
      }

      // Automatically sign the user in after successful registration
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
      })

      if (result?.error) {
        setErrorMsg(result.error)
        setIsLoading(false)
      } else {
        router.push("/account")
        router.refresh()
      }
    } catch (err) {
      setErrorMsg("An unexpected error occurred.")
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Decorative */}
      <div className="hidden lg:flex lg:w-1/2 sabah-gradient relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 sabah-pattern opacity-20" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-ocean/10 rounded-full blur-3xl" />
        <div className="relative text-center px-12">
          <span className="text-8xl mb-6 block">🌺</span>
          <h2 className="text-3xl font-heading font-bold text-white mb-4">
            Join Our Community
          </h2>
          <p className="text-white/60 max-w-sm">
            Start discovering authentic handcrafted treasures from the heart of Malaysian Borneo
          </p>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <Link href="/" className="inline-flex items-center">
              <span className="text-2xl font-heading font-bold text-jungle">
                Sabah<span className="text-gold">Treasures</span>
              </span>
            </Link>
          </div>

          <h1 className="text-2xl font-heading font-bold text-charcoal text-center lg:text-left">
            Create Account
          </h1>
          <p className="text-warm-gray text-sm mt-2 text-center lg:text-left">
            Join us and explore Sabah&apos;s finest treasures
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {errorMsg && (
              <div className="p-3 bg-red-50 text-terracotta text-sm rounded-xl border border-red-100">
                {errorMsg}
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-charcoal-light mb-1.5">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all"
                  placeholder="John"
                  id="register-first-name"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-charcoal-light mb-1.5">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all"
                  placeholder="Doe"
                  id="register-last-name"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-charcoal-light mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all"
                  placeholder="john@example.com"
                  id="register-email"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-charcoal-light mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  required
                  minLength={8}
                  className="w-full pl-11 pr-11 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all"
                  placeholder="Min 8 characters"
                  id="register-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-warm-gray hover:text-charcoal transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-charcoal-light mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                <input
                  type="password"
                  name="confirmPassword"
                  required
                  minLength={8}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all"
                  placeholder="Confirm your password"
                  id="register-confirm-password"
                />
              </div>
            </div>

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                required
                className="w-4 h-4 rounded border-sand-dark/20 text-jungle focus:ring-ocean/20 mt-0.5"
              />
              <label htmlFor="terms" className="text-sm text-warm-gray">
                I agree to the{' '}
                <Link href="#" className="text-ocean hover:text-ocean-dark transition-colors">Terms of Service</Link>
                {' '}and{' '}
                <Link href="#" className="text-ocean hover:text-ocean-dark transition-colors">Privacy Policy</Link>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-6 py-3.5 rounded-xl bg-jungle text-white font-semibold text-sm hover:bg-jungle-light transition-colors btn-hover-lift disabled:opacity-70 flex items-center justify-center gap-2"
              id="register-submit"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating account...
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  Create Account
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-warm-gray mt-6">
            Already have an account?{' '}
            <Link href="/login" className="text-ocean font-medium hover:text-ocean-dark transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
