'use client'

import { useState } from 'react'
import { Save } from 'lucide-react'

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    whatsappNumber: '+880 1XXXXXXXXX',
    bkashNumber: '01XXXXX',
    nagadNumber: '01XXXXX',
    businessName: 'Makeup Masterclass Academy',
    businessEmail: 'info@makeupmaster.com',
    businessPhone: '+880 1XXXXXXXXX',
    address: 'Dhaka, Bangladesh',
    enableNotifications: true,
    enableWhatsappIntegration: true,
    enableBkashIntegration: false,
    enableNagadIntegration: false,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Settings saved:', settings)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="text-white/60 text-sm mt-1">Configure business and integration settings</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Business Information */}
        <div className="glass-saas p-8 saas-glow space-y-6">
          <h2 className="text-xl font-bold text-white">Business Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-white/80 mb-2">Business Name</label>
              <input
                type="text"
                name="businessName"
                value={settings.businessName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-purple-500/50 focus:bg-white/15 transition-all placeholder-white/40"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-white/80 mb-2">Email</label>
              <input
                type="email"
                name="businessEmail"
                value={settings.businessEmail}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-purple-500/50 focus:bg-white/15 transition-all placeholder-white/40"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-white/80 mb-2">Phone</label>
              <input
                type="tel"
                name="businessPhone"
                value={settings.businessPhone}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-purple-500/50 focus:bg-white/15 transition-all placeholder-white/40"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-white/80 mb-2">Address</label>
              <input
                type="text"
                name="address"
                value={settings.address}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-purple-500/50 focus:bg-white/15 transition-all placeholder-white/40"
              />
            </div>
          </div>
        </div>

        {/* WhatsApp Integration */}
        <div className="glass-saas p-8 saas-glow space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">WhatsApp Integration</h2>
              <p className="text-sm text-white/60 mt-1">Enable WhatsApp for customer communications</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                name="enableWhatsappIntegration"
                checked={settings.enableWhatsappIntegration}
                onChange={handleChange}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
            </label>
          </div>

          {settings.enableWhatsappIntegration && (
            <div>
              <label className="block text-sm font-semibold text-white/80 mb-2">WhatsApp Business Number</label>
              <input
                type="tel"
                name="whatsappNumber"
                value={settings.whatsappNumber}
                onChange={handleChange}
                placeholder="+880 1XXXXXXXXX"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-purple-500/50 focus:bg-white/15 transition-all"
              />
              <p className="text-xs text-white/50 mt-2">Used for Click-to-Chat links and notifications</p>
            </div>
          )}
        </div>

        {/* Payment Methods */}
        <div className="glass-saas p-8 saas-glow space-y-6">
          <h2 className="text-xl font-bold text-white mb-6">Payment Methods</h2>

          {/* bKash */}
          <div className="space-y-4 pb-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-white">bKash Integration</h3>
                <p className="text-sm text-white/60">Enable bKash payments</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="enableBkashIntegration"
                  checked={settings.enableBkashIntegration}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
              </label>
            </div>

            {settings.enableBkashIntegration && (
              <input
                type="text"
                name="bkashNumber"
                value={settings.bkashNumber}
                onChange={handleChange}
                placeholder="bKash Merchant Number"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-purple-500/50 focus:bg-white/15 transition-all"
              />
            )}
          </div>

          {/* Nagad */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-white">Nagad Integration</h3>
                <p className="text-sm text-white/60">Enable Nagad payments</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="enableNagadIntegration"
                  checked={settings.enableNagadIntegration}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
              </label>
            </div>

            {settings.enableNagadIntegration && (
              <input
                type="text"
                name="nagadNumber"
                value={settings.nagadNumber}
                onChange={handleChange}
                placeholder="Nagad Merchant Number"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-purple-500/50 focus:bg-white/15 transition-all"
              />
            )}
          </div>
        </div>

        {/* Notifications */}
        <div className="glass-saas p-8 saas-glow space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">Notifications</h2>
              <p className="text-sm text-white/60 mt-1">Enable email and WhatsApp notifications</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                name="enableNotifications"
                checked={settings.enableNotifications}
                onChange={handleChange}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white font-bold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
        >
          <Save className="w-5 h-5" />
          Save Settings
        </button>
      </form>
    </div>
  )
}
