import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import ProfileForm from './ProfileForm'

export default async function ProfilePage() {
  const session = await auth()

  if (!session?.user) {
    redirect('/login')
  }

  const userId = (session.user as any).id

  // Fetch full user data from Sanity including image URL
  const userData = await client.fetch(
    `*[_type == "user" && _id == $userId][0]{
      firstName,
      lastName,
      email,
      phone,
      bio,
      location,
      "imageUrl": image.asset->url
    }`,
    { userId }
  )

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/account" className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-jungle transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Account
        </Link>
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-charcoal mb-8">Edit Profile</h1>

        <ProfileForm user={userData} />
      </div>
    </div>
  )
}
