'use client'

import { useState, useRef } from 'react'
import { Save, Camera, MapPin, User } from 'lucide-react'

interface UserData {
  firstName: string
  lastName: string
  email: string
  phone?: string
  bio?: string
  location?: string
  imageUrl?: string
}

export default function ProfileForm({ user }: { user: UserData }) {
  const [isSaving, setIsSaving] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [message, setMessage] = useState('')
  const [imagePreview, setImagePreview] = useState<string | null>(user.imageUrl || null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setMessage('Please select an image file (JPG, PNG, etc).')
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setMessage('Image must be smaller than 5MB.')
      return
    }

    // Show preview immediately
    const reader = new FileReader()
    reader.onloadend = () => setImagePreview(reader.result as string)
    reader.readAsDataURL(file)

    // Upload to Sanity
    setIsUploading(true)
    setMessage('')

    try {
      const formData = new FormData()
      formData.append('image', file)

      const res = await fetch('/api/user/upload-image', {
        method: 'POST',
        body: formData,
      })

      if (res.ok) {
        const data = await res.json()
        setImagePreview(data.imageUrl)
        setMessage('Profile picture updated!')
      } else {
        const data = await res.json()
        setMessage(data.message || 'Failed to upload image.')
      }
    } catch (err) {
      setMessage('An error occurred uploading the image.')
    } finally {
      setIsUploading(false)
    }
  }

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSaving(true)
    setMessage('')

    const formData = new FormData(e.currentTarget)
    const firstName = formData.get('firstName')
    const lastName = formData.get('lastName')
    const phone = formData.get('phone')
    const bio = formData.get('bio')
    const location = formData.get('location')

    try {
      const res = await fetch('/api/user/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, phone, bio, location }),
      })

      if (res.ok) {
        setMessage('Profile updated successfully!')
      } else {
        const data = await res.json()
        setMessage(data.message || 'Failed to update profile.')
      }
    } catch (err) {
      setMessage('An error occurred.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {message && (
        <div className={`p-4 rounded-xl text-sm ${message.includes('success') || message.includes('updated') ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-terracotta border border-red-100'}`}>
          {message}
        </div>
      )}

      {/* Profile Picture */}
      <div className="bg-white rounded-2xl p-6 shadow-soft">
        <h2 className="font-heading font-bold text-charcoal mb-5">Profile Picture</h2>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Avatar */}
          <div className="relative group">
            <div className="w-28 h-28 rounded-2xl overflow-hidden bg-sand-light flex items-center justify-center flex-shrink-0 border-2 border-sand-dark/10">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-12 h-12 text-warm-gray" />
              )}
            </div>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="absolute -bottom-2 -right-2 w-9 h-9 rounded-xl bg-jungle text-white flex items-center justify-center shadow-lg hover:bg-jungle-light transition-colors disabled:opacity-50"
            >
              {isUploading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Camera className="w-4 h-4" />
              )}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              id="profile-image-upload"
            />
          </div>

          {/* Upload Info */}
          <div className="text-center sm:text-left">
            <p className="text-sm font-medium text-charcoal">Upload a profile photo</p>
            <p className="text-xs text-warm-gray mt-1">JPG, PNG or GIF — max 5MB</p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="mt-3 px-4 py-2 rounded-xl border border-sand-dark/20 text-sm font-medium text-charcoal hover:bg-sand-light transition-colors disabled:opacity-50"
            >
              {isUploading ? 'Uploading...' : 'Choose Image'}
            </button>
          </div>
        </div>
      </div>

      {/* Personal Info */}
      <div className="bg-white rounded-2xl p-6 shadow-soft">
        <h2 className="font-heading font-bold text-charcoal mb-5">Personal Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-charcoal-light mb-1.5">First Name</label>
            <input
              type="text"
              name="firstName"
              defaultValue={user.firstName || ''}
              required
              className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 text-sm"
              id="profile-first-name"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal-light mb-1.5">Last Name</label>
            <input
              type="text"
              name="lastName"
              defaultValue={user.lastName || ''}
              required
              className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 text-sm"
              id="profile-last-name"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-charcoal-light mb-1.5">Email (Cannot be changed)</label>
            <input
              type="email"
              disabled
              defaultValue={user.email || ''}
              className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-warm-gray bg-sand-light/30 focus:outline-none text-sm"
              id="profile-email"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-charcoal-light mb-1.5">Phone</label>
            <input
              type="tel"
              name="phone"
              defaultValue={user.phone || ''}
              className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 text-sm"
              placeholder="+60 12-345-6789"
              id="profile-phone"
            />
          </div>
        </div>
      </div>

      {/* About */}
      <div className="bg-white rounded-2xl p-6 shadow-soft">
        <h2 className="font-heading font-bold text-charcoal mb-5">About You</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-charcoal-light mb-1.5">Bio</label>
            <textarea
              name="bio"
              defaultValue={user.bio || ''}
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 text-sm resize-none"
              placeholder="Tell us about yourself..."
              id="profile-bio"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal-light mb-1.5">
              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Location</span>
            </label>
            <input
              type="text"
              name="location"
              defaultValue={user.location || ''}
              className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 text-sm"
              placeholder="e.g. Kota Kinabalu, Sabah"
              id="profile-location"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-jungle text-white font-semibold text-sm hover:bg-jungle-light transition-colors btn-hover-lift disabled:opacity-70"
          id="profile-save"
        >
          {isSaving ? (
            <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving...</>
          ) : (
            <><Save className="w-4 h-4" />Save Changes</>
          )}
        </button>
      </div>
    </form>
  )
}
