'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Mail, Lock } from 'lucide-react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setErrorMsg("")

    const formData = new FormData(e.currentTarget)
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    try {
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
      })

      if (result?.error) {
        setErrorMsg("Invalid email or password")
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
        <div className="absolute top-20 right-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl" />
        <div className="relative text-center px-12">
          <span className="text-8xl mb-6 block">🏔️</span>
          <h2 className="text-3xl font-heading font-bold text-white mb-4">
            Welcome Back
          </h2>
          <p className="text-white/60 max-w-sm">
            Continue your journey through the treasures of Sabah, Malaysian Borneo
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
            Sign In
          </h1>
          <p className="text-warm-gray text-sm mt-2 text-center lg:text-left">
            Enter your credentials to access your account
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {errorMsg && (
              <div className="p-3 bg-red-50 text-terracotta text-sm rounded-xl border border-red-100">
                {errorMsg}
              </div>
            )}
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
                  id="login-email"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-medium text-charcoal-light">Password</label>
                <Link href="#" className="text-xs text-ocean hover:text-ocean-dark transition-colors">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  required
                  className="w-full pl-11 pr-11 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all"
                  placeholder="Enter your password"
                  id="login-password"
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

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember-me"
                className="w-4 h-4 rounded border-sand-dark/20 text-jungle focus:ring-ocean/20"
              />
              <label htmlFor="remember-me" className="text-sm text-warm-gray">
                Remember me
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-6 py-3.5 rounded-xl bg-jungle text-white font-semibold text-sm hover:bg-jungle-light transition-colors btn-hover-lift disabled:opacity-70 flex items-center justify-center gap-2"
              id="login-submit"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <p className="text-center text-sm text-warm-gray mt-6">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="text-ocean font-medium hover:text-ocean-dark transition-colors">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
