'use client'

import { Check, Crown, Zap, Shield, Download, Users } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const plans = [
  {
    name: 'Free',
    price: '₹0',
    period: 'forever',
    description: 'Perfect for casual users',
    features: [
      'Upload up to 10 MB',
      'Single image processing',
      'Standard quality optimization',
      'All platform presets',
      'EXIF metadata removal',
      'Before/After preview'
    ],
    limitations: [
      'No bulk upload',
      'Standard quality only',
      'No ZIP downloads'
    ],
    buttonText: 'Get Started Free',
    buttonStyle: 'bg-white/10 text-white hover:bg-white/20',
    icon: Shield,
    popular: false
  },
  {
    name: 'Pro',
    price: '₹149',
    period: 'per month',
    description: 'For professionals and power users',
    features: [
      'Upload up to 100 MB',
      'Bulk image processing',
      'Highest quality mode',
      'All platform presets',
      'EXIF metadata removal',
      'Before/After preview',
      'ZIP download for batches',
      'Saved custom presets',
      'Priority processing',
      'No ads experience'
    ],
    limitations: [],
    buttonText: 'Upgrade to Pro',
    buttonStyle: 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:scale-105',
    icon: Crown,
    popular: true
  }
]

export default function Pricing() {
  const [isProcessing, setIsProcessing] = useState(false)
  const router = useRouter()

  const handlePlanSelect = async (planName: string) => {
    setIsProcessing(true)
    
    if (planName === 'Free') {
      // Scroll to top to start using the free plan
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (planName === 'Pro') {
      // Navigate to upgrade page
      router.push('/upgrade')
    }
    
    setTimeout(() => setIsProcessing(false), 1000)
  }
  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Simple, Transparent <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Start free, upgrade when you need more power. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative glass rounded-2xl p-8 ${
                plan.popular ? 'border-2 border-yellow-500/50 shadow-2xl shadow-yellow-500/20' : 'border border-white/20'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Crown className="w-4 h-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <plan.icon className={`w-12 h-12 mx-auto mb-4 ${plan.popular ? 'text-yellow-400' : 'text-blue-400'}`} />
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-white/60 ml-2">/{plan.period}</span>
                </div>
                <p className="text-white/70">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-8">
                <h4 className="font-semibold text-white flex items-center">
                  <Check className="w-5 h-5 text-green-400 mr-2" />
                  What's included:
                </h4>
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-white/80">{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => handlePlanSelect(plan.name)}
                disabled={isProcessing}
                className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${plan.buttonStyle}`}
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Processing...</span>
                  </div>
                ) : (
                  plan.buttonText
                )}
              </button>

              {plan.name === 'Free' && (
                <div className="mt-6 text-center">
                  <p className="text-sm text-white/60">
                    No credit card required
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="glass rounded-xl p-6">
            <Users className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">10,000+</div>
            <div className="text-white/60">Images Optimized</div>
          </div>
          <div className="glass rounded-xl p-6">
            <Zap className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">95%</div>
            <div className="text-white/60">Size Reduction</div>
          </div>
          <div className="glass rounded-xl p-6">
            <Download className="w-8 h-8 text-green-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">5,000+</div>
            <div className="text-white/60">Happy Users</div>
          </div>
        </div>
      </div>
    </section>
  )
}