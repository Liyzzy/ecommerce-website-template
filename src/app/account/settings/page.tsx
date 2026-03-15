import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import SettingsForm from './SettingsForm'

export default async function SettingsPage() {
  const session = await auth()

  if (!session?.user) {
    redirect('/login')
  }

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/account" className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-jungle transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Account
        </Link>
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-charcoal mb-8">Account Settings</h1>

        <SettingsForm user={session.user} />
      </div>
    </div>
  )
}
