'use client'

import { useState, useEffect } from 'react'
import { Crown, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import AuthModal from './AuthModal'
import ProfileDropdown from './ProfileDropdown'
import UpgradeModal from './UpgradeModal'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    plan: 'free' as 'free' | 'pro'
  })
  const [usage, setUsage] = useState({
    filesProcessed: 7,
    totalSizeMB: 45.2,
    monthlyLimit: 10,
    sizeLimit: 50
  })
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; mode: 'signin' | 'signup' }>({ isOpen: false, mode: 'signin' })

  // Simulate checking login status
  useEffect(() => {
    const checkAuth = () => {
      const userData = localStorage.getItem('user')
      if (userData) {
        setIsLoggedIn(true)
        const parsedUser = JSON.parse(userData)
        setUser(parsedUser)
      }
    }
    checkAuth()
  }, [])

  const openAuthModal = (mode: 'signin' | 'signup') => {
    setAuthModal({ isOpen: true, mode })
    setIsMenuOpen(false)
  }

  const closeAuthModal = () => {
    setAuthModal({ isOpen: false, mode: 'signin' })
  }

  const handleUpgrade = () => {
    setShowUpgradeModal(true)
    setIsMenuOpen(false)
  }

  const handleLoginRequired = () => {
    setShowUpgradeModal(false)
    setAuthModal({ isOpen: true, mode: 'signin' })
  }

  const handleNavigation = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const handleSignOut = () => {
    setIsLoggedIn(false)
    localStorage.removeItem('user')
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">W</span>
            </div>
            <span className="text-xl font-bold text-white">WeboX</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => handleNavigation('features')} className="text-white/80 hover:text-white transition-colors">Features</button>
            <button onClick={() => handleNavigation('pricing')} className="text-white/80 hover:text-white transition-colors">Pricing</button>
            <button onClick={() => handleNavigation('about')} className="text-white/80 hover:text-white transition-colors">About</button>
          </nav>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {/* User Menu or Auth Buttons */}
            {isLoggedIn ? (
              <ProfileDropdown 
                user={user}
                usage={usage}
                onSignOut={handleSignOut}
                onUpgrade={handleUpgrade}
              />
            ) : (
              <>
                {/* Upgrade Button for non-logged users */}
                <button 
                  onClick={handleUpgrade}
                  className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:scale-105 transition-transform"
                >
                  <Crown className="w-4 h-4" />
                  <span>Upgrade to Pro</span>
                </button>
                
                <div className="hidden md:flex items-center space-x-3">
                  <button 
                    onClick={() => openAuthModal('signin')}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Sign In
                  </button>
                  <button 
                    onClick={() => openAuthModal('signup')}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                  >
                    Sign Up
                  </button>
                </div>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/10 py-4"
            >
              <nav className="flex flex-col space-y-4">
                <button onClick={() => handleNavigation('features')} className="text-white/80 hover:text-white transition-colors text-left">Features</button>
                <button onClick={() => handleNavigation('pricing')} className="text-white/80 hover:text-white transition-colors text-left">Pricing</button>
                <button onClick={() => handleNavigation('about')} className="text-white/80 hover:text-white transition-colors text-left">About</button>
                <hr className="border-white/10" />
                {!isLoggedIn && (
                  <>
                    <button 
                      onClick={() => openAuthModal('signin')}
                      className="text-white/80 hover:text-white transition-colors text-left"
                    >
                      Sign In
                    </button>
                    <button 
                      onClick={() => openAuthModal('signup')}
                      className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors text-left"
                    >
                      Sign Up
                    </button>
                  </>
                )}
                <button 
                  onClick={handleUpgrade}
                  className="flex items-center space-x-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-lg font-semibold"
                >
                  <Crown className="w-4 h-4" />
                  <span>Upgrade to Pro</span>
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <AuthModal 
        isOpen={authModal.isOpen}
        onClose={closeAuthModal}
        mode={authModal.mode}
        onModeChange={(mode) => setAuthModal({ isOpen: true, mode })}
      />
      
      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        isLoggedIn={isLoggedIn}
        onLoginRequired={handleLoginRequired}
      />
    </header>
  )
}