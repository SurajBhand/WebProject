'use client'

import { useState } from 'react'
import { User, Settings, LogOut, Crown, BarChart3, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'

interface ProfileDropdownProps {
  user: {
    name: string
    email: string
    plan: 'free' | 'pro'
    avatar?: string
    country?: string
  }
  usage: {
    filesProcessed: number
    totalSizeMB: number
    monthlyLimit: number
    sizeLimit: number
  }
  onSignOut: () => void
}

export default function ProfileDropdown({ user, usage, onSignOut }: ProfileDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  
  const filesPercentage = (usage.filesProcessed / usage.monthlyLimit) * 100
  const sizePercentage = (usage.totalSizeMB / usage.sizeLimit) * 100
  
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 p-2 rounded-lg hover:bg-white/10 transition-colors"
      >
        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
          {user.avatar ? (
            <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full" />
          ) : (
            getInitials(user.name)
          )}
        </div>
        <div className="hidden md:block text-left">
          <div className="text-white text-sm font-medium">{user.name}</div>
          <div className="text-white/60 text-xs">{user.plan === 'pro' ? 'Pro Plan' : 'Free Plan'}</div>
        </div>
        <ChevronDown className={`w-4 h-4 text-white/60 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setIsOpen(false)}
            />
            
            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-80 backdrop-blur-xl rounded-xl shadow-2xl z-50 bg-black/85 border border-white/10 text-white"
            >
              {/* User Info */}
              <div className="p-4 border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full" />
                    ) : (
                      getInitials(user.name)
                    )}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{user.name}</div>
                    <div className="text-white/60 text-sm">{user.email}</div>
                    <div className="flex items-center space-x-1 mt-1">
                      {user.plan === 'pro' && <Crown className="w-3 h-3 text-yellow-400" />}
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        user.plan === 'pro' 
                          ? 'bg-yellow-500/20 text-yellow-400' 
                          : 'bg-gray-500/20 text-gray-400'
                      }`}>
                        {user.plan === 'pro' ? 'Pro Plan' : 'Free Plan'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Usage Stats */}
              <div className="p-4 border-b border-white/10">
                <div className="flex items-center space-x-2 mb-3">
                  <BarChart3 className="w-4 h-4 text-blue-400" />
                  <span className="text-white font-medium text-sm">Usage This Month</span>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-white/70 text-xs">Files Processed</span>
                      <span className={`font-semibold text-xs ${
                        filesPercentage >= 100 ? 'text-red-400' : 
                        filesPercentage > 80 ? 'text-yellow-400' : 'text-green-400'
                      }`}>
                        {usage.filesProcessed}/{usage.monthlyLimit}
                      </span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          filesPercentage >= 100 ? 'bg-red-500' : 
                          filesPercentage > 80 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${Math.min(filesPercentage, 100)}%` }}
                       />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-white/70 text-xs">Storage Used</span>
                      <span className={`font-semibold text-xs ${
                        sizePercentage >= 100 ? 'text-red-400' : 
                        sizePercentage > 80 ? 'text-yellow-400' : 'text-green-400'
                      }`}>
                        {usage.totalSizeMB.toFixed(1)}/{usage.sizeLimit} MB
                      </span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          sizePercentage >= 100 ? 'bg-red-500' : 
                          sizePercentage > 80 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${Math.min(sizePercentage, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {user.plan === 'free' && (filesPercentage > 80 || sizePercentage > 80) && (
                  <button 
                    onClick={() => {
                      router.push('/upgrade')
                      setIsOpen(false)
                    }}
                    className="w-full mt-3 flex items-center justify-center space-x-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-2 rounded-lg font-semibold text-xs hover:scale-105 transition-transform"
                  >
                    <Crown className="w-3 h-3" />
                    <span>Upgrade to Pro</span>
                  </button>
                )}
              </div>

              {/* Menu Items */}
              <div className="p-2">
                <button 
                  onClick={() => {
                    router.push('/profile')
                    setIsOpen(false)
                  }}
                  className="flex items-center space-x-3 w-full px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="text-sm">Profile Settings</span>
                </button>
                <button 
                  onClick={() => {
                    router.push('/preferences')
                    setIsOpen(false)
                  }}
                  className="flex items-center space-x-3 w-full px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  <span className="text-sm">Preferences</span>
                </button>
                {user.plan === 'free' && (
                  <button 
                    onClick={() => {
                      router.push('/upgrade')
                      setIsOpen(false)
                    }}
                    className="flex items-center space-x-3 w-full px-3 py-2 text-yellow-400 hover:text-yellow-300 hover:bg-yellow-500/10 rounded-lg transition-colors"
                  >
                    <Crown className="w-4 h-4" />
                    <span className="text-sm">Upgrade to Pro</span>
                  </button>
                )}
                <hr className="my-2 border-white/10" />
                <button 
                  onClick={() => {
                    onSignOut()
                    setIsOpen(false)
                  }}
                  className="flex items-center space-x-3 w-full px-3 py-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm">Sign Out</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}