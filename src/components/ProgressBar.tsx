'use client'

import { motion } from 'framer-motion'

interface ProgressBarProps {
  current: number
  total: number
  isVisible: boolean
}

export default function ProgressBar({ current, total, isVisible }: ProgressBarProps) {
  const percentage = total > 0 ? (current / total) * 100 : 0

  if (!isVisible) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="glass rounded-xl p-4 border border-white/20"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-white font-semibold">Processing Images</span>
        <span className="text-white/70 text-sm">{current}/{total}</span>
      </div>
      
      <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
      
      <div className="mt-2 text-center text-white/60 text-sm">
        {percentage.toFixed(0)}% Complete
      </div>
    </motion.div>
  )
}