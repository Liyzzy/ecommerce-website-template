import Link from 'next/link'
import { User, Package, Settings, ChevronRight, Pencil } from 'lucide-react'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import SignOutButton from './SignOutButton'

const accountLinks = [
  { href: '/account/profile', label: 'Edit Profile', desc: 'Update your photo, bio, and personal info', icon: Pencil },
  { href: '/account/orders', label: 'Order History', desc: 'Track and view your past orders', icon: Package },
  { href: '/account/settings', label: 'Account Settings', desc: 'Security, notifications, and preferences', icon: Settings },
]

export default async function AccountPage() {
  const session = await auth()

  if (!session?.user) {
    redirect('/login')
  }

  const userId = (session.user as any).id

  // Fetch user's profile image from Sanity
  const userData = await client.fetch(
    `*[_type == "user" && _id == $userId][0]{
      "imageUrl": image.asset->url,
      bio,
      location
    }`,
    { userId }
  )

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-soft mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <div className="w-20 h-20 rounded-2xl overflow-hidden flex items-center justify-center flex-shrink-0 bg-sand-light border-2 border-sand-dark/10">
              {userData?.imageUrl ? (
                <img src={userData.imageUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full sabah-gradient flex items-center justify-center">
                  <User className="w-10 h-10 text-white" />
                </div>
              )}
            </div>
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-xl font-heading font-bold text-charcoal">{session.user.name}</h1>
              <p className="text-sm text-warm-gray">{session.user.email}</p>
              {userData?.location && (
                <p className="text-xs text-ocean mt-1">📍 {userData.location}</p>
              )}
              {!userData?.location && (
                <p className="text-xs text-ocean mt-1">Member</p>
              )}
            </div>
            <Link
              href="/account/profile"
              className="px-4 py-2 rounded-xl border border-sand-dark/20 text-charcoal text-sm font-medium hover:bg-sand-light transition-colors"
            >
              Edit Profile
            </Link>
          </div>
          {userData?.bio && (
            <p className="mt-4 pt-4 border-t border-sand-dark/10 text-sm text-warm-gray">{userData.bio}</p>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Orders', value: '5', href: '/account/orders' },
            { label: 'Wishlist', value: '12', href: '/account/wishlist' },
            { label: 'Reviews', value: '3', href: '/account/reviews' },
          ].map((stat) => (
            <Link
              key={stat.label}
              href={stat.href}
              className="bg-white rounded-2xl p-5 shadow-soft text-center hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 group"
            >
              <p className="text-2xl font-bold text-jungle group-hover:text-gold transition-colors">{stat.value}</p>
              <p className="text-xs text-warm-gray mt-1">{stat.label}</p>
            </Link>
          ))}
        </div>

        {/* Account Links */}
        <div className="space-y-3">
          {accountLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-soft hover:shadow-elevated transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-jungle/5 flex items-center justify-center text-jungle flex-shrink-0 group-hover:bg-jungle group-hover:text-white transition-colors">
                <link.icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-heading font-semibold text-charcoal text-sm">{link.label}</h3>
                <p className="text-xs text-warm-gray mt-0.5">{link.desc}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-warm-gray group-hover:text-jungle group-hover:translate-x-1 transition-all" />
            </Link>
          ))}

          {/* Logout */}
          <SignOutButton />
        </div>
      </div>
    </div>
  )
}
