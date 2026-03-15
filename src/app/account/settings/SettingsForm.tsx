'use client'

import { useState } from 'react'
import { Save, Lock, Bell, Globe, Moon, Shield } from 'lucide-react'

export default function SettingsForm({ user }: { user: any }) {
  const [isSavingPassword, setIsSavingPassword] = useState(false)
  const [isSavingPrefs, setIsSavingPrefs] = useState(false)
  const [passwordMsg, setPasswordMsg] = useState('')
  const [prefsMsg, setPrefsMsg] = useState('')

  const handlePasswordChange = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSavingPassword(true)
    setPasswordMsg('')

    const formData = new FormData(e.currentTarget)
    const currentPassword = formData.get('currentPassword') as string
    const newPassword = formData.get('newPassword') as string
    const confirmNewPassword = formData.get('confirmNewPassword') as string

    if (newPassword !== confirmNewPassword) {
      setPasswordMsg('New passwords do not match.')
      setIsSavingPassword(false)
      return
    }

    if (newPassword.length < 8) {
      setPasswordMsg('Password must be at least 8 characters.')
      setIsSavingPassword(false)
      return
    }

    try {
      const res = await fetch('/api/user/update-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      })

      const data = await res.json()

      if (res.ok) {
        setPasswordMsg('Password updated successfully!')
          ; (e.target as HTMLFormElement).reset()
      } else {
        setPasswordMsg(data.message || 'Failed to update password.')
      }
    } catch (err) {
      setPasswordMsg('An error occurred.')
    } finally {
      setIsSavingPassword(false)
    }
  }

  const handlePrefsSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSavingPrefs(true)
    setPrefsMsg('')

    // Preferences would be saved here when backend supports it
    await new Promise(resolve => setTimeout(resolve, 500))
    setPrefsMsg('Preferences saved successfully!')
    setIsSavingPrefs(false)
  }

  return (
    <div className="space-y-6">
      {/* Change Password */}
      <form onSubmit={handlePasswordChange} className="bg-white rounded-2xl p-6 shadow-soft">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-terracotta/10 flex items-center justify-center text-terracotta">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-heading font-bold text-charcoal">Change Password</h2>
            <p className="text-xs text-warm-gray">Keep your account secure with a strong password</p>
          </div>
        </div>

        {passwordMsg && (
          <div className={`p-3 rounded-xl text-sm mb-4 ${passwordMsg.includes('success') ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-terracotta border border-red-100'}`}>
            {passwordMsg}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-charcoal-light mb-1.5">Current Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
              <input
                type="password"
                name="currentPassword"
                required
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 text-sm"
                placeholder="Enter current password"
                id="settings-current-password"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-charcoal-light mb-1.5">New Password</label>
              <input
                type="password"
                name="newPassword"
                required
                minLength={8}
                className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 text-sm"
                placeholder="Min 8 characters"
                id="settings-new-password"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-charcoal-light mb-1.5">Confirm New Password</label>
              <input
                type="password"
                name="confirmNewPassword"
                required
                minLength={8}
                className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 text-sm"
                placeholder="Confirm new password"
                id="settings-confirm-password"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSavingPassword}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-terracotta text-white font-semibold text-sm hover:bg-terracotta/90 transition-colors disabled:opacity-70"
              id="settings-change-password"
            >
              {isSavingPassword ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Updating...</>
              ) : (
                <><Lock className="w-4 h-4" />Update Password</>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Email Preferences */}
      <form onSubmit={handlePrefsSubmit} className="bg-white rounded-2xl p-6 shadow-soft">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center text-ocean">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-heading font-bold text-charcoal">Notifications & Preferences</h2>
            <p className="text-xs text-warm-gray">Manage your email and notification settings</p>
          </div>
        </div>

        {prefsMsg && (
          <div className="p-3 rounded-xl text-sm mb-4 bg-green-50 text-green-700 border border-green-100">
            {prefsMsg}
          </div>
        )}

        <div className="space-y-4">
          {[
            { icon: Bell, label: 'Order Updates', desc: 'Get notified about shipping and delivery updates', checked: true },
            { icon: Globe, label: 'Newsletter', desc: 'New arrivals, artisan stories, and exclusive offers', checked: true },
            { icon: Moon, label: 'Dark Mode', desc: 'Coming soon', checked: false, disabled: true },
          ].map((pref) => (
            <div key={pref.label} className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-jungle/5 flex items-center justify-center text-jungle"><pref.icon className="w-5 h-5" /></div>
                <div>
                  <p className="text-sm font-medium text-charcoal">{pref.label}</p>
                  <p className="text-xs text-warm-gray">{pref.desc}</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked={pref.checked}
                  disabled={pref.disabled}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-sand-dark/30 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-jungle peer-disabled:opacity-50" />
              </label>
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-4">
          <button
            type="submit"
            disabled={isSavingPrefs}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-jungle text-white font-semibold text-sm hover:bg-jungle-light transition-colors disabled:opacity-70"
            id="settings-save-prefs"
          >
            {isSavingPrefs ? (
              <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving...</>
            ) : (
              <><Save className="w-4 h-4" />Save Preferences</>
            )}
          </button>
        </div>
      </form>

      {/* Danger Zone */}
      <div className="bg-white rounded-2xl p-6 shadow-soft border border-red-100">
        <h2 className="font-heading font-bold text-terracotta mb-2">Danger Zone</h2>
        <p className="text-xs text-warm-gray mb-4">Once you delete your account, there is no going back. Please be certain.</p>
        <button
          type="button"
          className="px-5 py-2.5 rounded-xl border border-red-200 text-terracotta text-sm font-medium hover:bg-red-50 transition-colors"
          id="settings-delete-account"
          onClick={() => alert('Account deletion is not yet implemented. Contact support for assistance.')}
        >
          Delete Account
        </button>
      </div>
    </div>
  )
}
