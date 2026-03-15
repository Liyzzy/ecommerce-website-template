import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="pt-32 pb-20 text-center">
      <div className="max-w-md mx-auto">
        <span className="text-8xl mb-6 block">🌴</span>
        <h1 className="text-3xl font-heading font-bold text-charcoal">
          Page Not Found
        </h1>
        <p className="text-warm-gray mt-4">
          Looks like you&apos;ve wandered off the trail. The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-xl bg-jungle text-white font-medium text-sm hover:bg-jungle-light transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  )
}
