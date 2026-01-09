'use client'

import { useState, useEffect } from 'react'
import { User, Globe, Save, ArrowLeft, Crown } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const countries = [
  'United States', 'Canada', 'United Kingdom', 'Australia', 'Germany', 'France', 
  'Japan', 'India', 'Brazil', 'Mexico', 'Spain', 'Italy', 'Netherlands', 
  'Sweden', 'Norway', 'Denmark', 'Finland', 'Switzerland', 'Austria', 'Belgium'
]

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    plan: 'free' as 'free' | 'pro',
    country: 'United States'
  })
  const [name, setName] = useState(user.name)
  const [country, setCountry] = useState(user.country)
  const [isLoading, setIsLoading] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  const handleSave = async () => {
    if (!name.trim()) return
    
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setUser(prev => ({ ...prev, name: name.trim(), country }))
      setIsSaved(true)
      setTimeout(() => setIsSaved(false), 3000)
    } catch (error) {
      console.error('Failed to save profile:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center space-x-4 mb-8">
          <Link 
            href="/"
            className="flex items-center space-x-2 text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
              {getInitials(user.name)}
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Profile Settings</h1>
            <p className="text-white/60">Manage your personal information and account details</p>
          </div>

          <div className="glass rounded-2xl border border-white/20 shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500/20 to-purple-600/20 p-4 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {user.plan === 'pro' && <Crown className="w-5 h-5 text-yellow-400" />}
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    user.plan === 'pro' 
                      ? 'bg-yellow-500/20 text-yellow-400' 
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {user.plan === 'pro' ? 'Pro Plan' : 'Free Plan'}
                  </span>
                </div>
                {user.plan === 'free' && (
                  <button 
                    onClick={() => router.push('/upgrade')}
                    className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:scale-105 transition-transform"
                  >
                    Upgrade to Pro
                  </button>
                )}
              </div>
            </div>

            <div className="p-8 space-y-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white/60 cursor-not-allowed"
                />
                <p className="text-white/40 text-xs mt-1">Email cannot be changed</p>
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:border-blue-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  <Globe className="w-4 h-4 inline mr-1" />
                  Country
                </label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-blue-500 focus:outline-none transition-colors"
                >
                  <option value="" className="bg-gray-800">Select a country</option>
                  {countries.map((c) => (
                    <option key={c} value={c} className="bg-gray-800">
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center space-x-2">
                  {isSaved && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-green-400 text-sm font-medium"
                    >
                      ✓ Changes saved successfully
                    </motion.div>
                  )}
                </div>
                <button
                  onClick={handleSave}
                  disabled={!name.trim() || isLoading}
                  className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <Save className="w-4 h-4" />
                  <span>{isLoading ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4">
            <div className="glass rounded-xl border border-white/20 p-6 hover:bg-white/5 transition-colors group cursor-pointer">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-pink-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Delete Account</h3>
                  <p className="text-white/60 text-sm">Permanently delete your account</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}