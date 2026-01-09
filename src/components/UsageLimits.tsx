'use client'

import { Crown, AlertCircle, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'

interface UsageLimitsProps {
  currentUsage: {
    filesProcessed: number
    totalSizeMB: number
    monthlyLimit: number
    sizeLimit: number
  }
  plan: 'free' | 'pro'
  onUpgrade: () => void
}

export default function UsageLimits({ currentUsage, plan, onUpgrade }: UsageLimitsProps) {
  const filesPercentage = (currentUsage.filesProcessed / currentUsage.monthlyLimit) * 100
  const sizePercentage = (currentUsage.totalSizeMB / currentUsage.sizeLimit) * 100
  
  const isNearLimit = filesPercentage > 80 || sizePercentage > 80
  const isOverLimit = filesPercentage >= 100 || sizePercentage >= 100

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass rounded-xl p-4 border-2 ${
        isOverLimit ? 'border-red-400/50 bg-red-500/10' : 
        isNearLimit ? 'border-yellow-400/50 bg-yellow-500/10' : 
        'border-green-400/50 bg-green-500/10'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          {isOverLimit ? (
            <AlertCircle className="w-5 h-5 text-red-400" />
          ) : (
            <CheckCircle className="w-5 h-5 text-green-400" />
          )}
          <h4 className="font-semibold text-white">
            {plan === 'pro' ? 'Pro Plan Usage' : 'Free Plan Usage'}
          </h4>
        </div>
        {plan === 'free' && (
          <Crown className="w-5 h-5 text-yellow-400" />
        )}
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-white/70 text-sm">Files this month:</span>
            <span className={`font-semibold text-sm ${
              filesPercentage >= 100 ? 'text-red-400' : 
              filesPercentage > 80 ? 'text-yellow-400' : 'text-green-400'
            }`}>
              {currentUsage.filesProcessed}/{currentUsage.monthlyLimit}
            </span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                filesPercentage >= 100 ? 'bg-red-500' : 
                filesPercentage > 80 ? 'bg-yellow-500' : 'bg-green-500'
              }`}
              style={{ width: `${Math.min(filesPercentage, 100)}%` }}
            />
          </div>
        </div>
        
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-white/70 text-sm">Storage used:</span>
            <span className={`font-semibold text-sm ${
              sizePercentage >= 100 ? 'text-red-400' : 
              sizePercentage > 80 ? 'text-yellow-400' : 'text-green-400'
            }`}>
              {currentUsage.totalSizeMB.toFixed(1)}/{currentUsage.sizeLimit} MB
            </span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                sizePercentage >= 100 ? 'bg-red-500' : 
                sizePercentage > 80 ? 'bg-yellow-500' : 'bg-green-500'
              }`}
              style={{ width: `${Math.min(sizePercentage, 100)}%` }}
            />
          </div>
        </div>

        {plan === 'free' && (isNearLimit || isOverLimit) && (
          <div className="mt-4 pt-3 border-t border-white/10">
            <button 
              onClick={onUpgrade}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:scale-105 transition-transform"
            >
              <Crown className="w-4 h-4" />
              <span>Upgrade to Pro</span>
            </button>
          </div>
        )}
      </div>
    </motion.div>
  )
}