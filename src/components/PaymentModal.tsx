'use client'

import { useState } from 'react'
import { X, Crown, CreditCard, Smartphone, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useToast } from './Toast'

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function PaymentModal({ isOpen, onClose }: PaymentModalProps) {
  const { addToast } = useToast()
  const [selectedMethod, setSelectedMethod] = useState<'upi' | 'card'>('upi')
  const [isProcessing, setIsProcessing] = useState(false)
  const [upiId, setUpiId] = useState('')

  const handlePayment = async () => {
    setIsProcessing(true)
    
    try {
      const response = await fetch('/api/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'demo-user-id', // In production, get from auth
          amount: 149,
          paymentMethod: selectedMethod,
          planType: 'PRO'
        })
      })
      
      const data = await response.json()
      
      if (data.success) {
        addToast({
          type: 'success',
          title: 'Payment Successful!',
          message: 'Welcome to WeboX Pro! Your account has been upgraded.'
        })
        onClose()
      } else {
        throw new Error(data.error)
      }
    } catch (error) {
      addToast({
        type: 'error',
        title: 'Payment Failed',
        message: 'Please try again or contact support.'
      })
    }
    
    setIsProcessing(false)
  }

  const handleUPIPayment = async () => {
    setIsProcessing(true)
    
    try {
      const response = await fetch('/api/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'demo-user-id',
          amount: 149,
          paymentMethod: 'upi',
          planType: 'PRO'
        })
      })
      
      const data = await response.json()
      
      if (data.success && data.paymentUrl) {
        window.open(data.paymentUrl, '_blank')
        addToast({
          type: 'info',
          title: 'UPI Payment Initiated',
          message: 'Complete the payment in your UPI app and return here.'
        })
      }
    } catch (error) {
      addToast({
        type: 'error',
        title: 'Payment Failed',
        message: 'Unable to initiate UPI payment. Please try again.'
      })
    }
    
    setIsProcessing(false)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="glass rounded-2xl p-8 w-full max-w-md border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <Crown className="w-6 h-6 text-yellow-400" />
                <h2 className="text-2xl font-bold text-white">Upgrade to Pro</h2>
              </div>
              <button
                onClick={onClose}
                className="text-white/60 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-6">
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-white">₹149</div>
                <div className="text-white/60">per month</div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-white/80">Unlimited image processing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-white/80">Up to 100MB file size</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-white/80">Batch processing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-white/80">Priority support</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex space-x-2">
                <button
                  onClick={() => setSelectedMethod('upi')}
                  className={`flex-1 p-3 rounded-lg border-2 transition-all ${
                    selectedMethod === 'upi'
                      ? 'border-blue-400 bg-blue-500/20'
                      : 'border-white/20 bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <Smartphone className="w-5 h-5" />
                    <span className="text-white font-semibold">UPI</span>
                  </div>
                </button>
                <button
                  onClick={() => setSelectedMethod('card')}
                  className={`flex-1 p-3 rounded-lg border-2 transition-all ${
                    selectedMethod === 'card'
                      ? 'border-blue-400 bg-blue-500/20'
                      : 'border-white/20 bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <CreditCard className="w-5 h-5" />
                    <span className="text-white font-semibold">Card</span>
                  </div>
                </button>
              </div>

              {selectedMethod === 'upi' ? (
                <button
                  onClick={handleUPIPayment}
                  disabled={isProcessing}
                  className="w-full gradient-primary text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? 'Processing...' : 'Pay with UPI'}
                </button>
              ) : (
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Card Number"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="flex space-x-3">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button
                    onClick={handlePayment}
                    disabled={isProcessing}
                    className="w-full gradient-primary text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? 'Processing...' : 'Pay ₹149'}
                  </button>
                </div>
              )}
            </div>

            <div className="mt-4 text-center text-xs text-white/60">
              Secure payment powered by Razorpay
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}