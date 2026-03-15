import Link from 'next/link'
import { ArrowLeft, Heart } from 'lucide-react'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'

export default async function WishlistPage() {
  const session = await auth()

  if (!session?.user) {
    redirect('/login')
  }

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/account" className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-jungle transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Account
        </Link>
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-charcoal mb-8">My Wishlist</h1>

        <div className="bg-white rounded-2xl p-8 shadow-soft text-center py-20">
          <div className="w-16 h-16 bg-sand-light rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-warm-gray" />
          </div>
          <h2 className="text-xl font-heading font-bold text-charcoal mb-2">Your wishlist is empty</h2>
          <p className="text-warm-gray max-w-sm mx-auto mb-8">Save your favorite artisan treasures to view them later or share with friends.</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-jungle text-white font-semibold hover:bg-jungle-light transition-colors"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </div>
  )
}
