'use client'

import { Shield, Zap, Users, Award, Globe, Heart } from 'lucide-react'
import { motion } from 'framer-motion'

const stats = [
  { icon: Users, label: 'Active Users', value: '10,000+', color: 'from-blue-400 to-cyan-500' },
  { icon: Zap, label: 'Images Processed', value: '1M+', color: 'from-yellow-400 to-orange-500' },
  { icon: Globe, label: 'Countries', value: '50+', color: 'from-green-400 to-emerald-500' },
  { icon: Award, label: 'Satisfaction Rate', value: '99%', color: 'from-purple-400 to-pink-500' }
]

const values = [
  {
    icon: Shield,
    title: 'Privacy First',
    description: 'Your images are processed locally in your browser. We never store or access your personal files.',
    color: 'from-green-400 to-emerald-500'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Advanced algorithms ensure your images are optimized in seconds, not minutes.',
    color: 'from-yellow-400 to-orange-500'
  },
  {
    icon: Heart,
    title: 'Made for Creators',
    description: 'Built by creators, for creators. We understand the importance of perfect image quality.',
    color: 'from-red-400 to-pink-500'
  }
]

export default function About() {
  const handleStartOptimizing = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleLearnMore = () => {
    const featuresSection = document.getElementById('features')
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' })
    }
  }
  return (
    <section id="about" className="py-20 bg-black/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-white mb-4"
          >
            About <span className="text-gradient">WeboX</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/70 max-w-3xl mx-auto"
          >
            We're on a mission to make image optimization simple, fast, and accessible to everyone. 
            From social media creators to professional developers, WeboX empowers you to deliver perfect images every time.
          </motion.p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-xl p-6 text-center hover:bg-white/15 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass rounded-2xl p-8 text-center hover:bg-white/15 transition-all duration-300 group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${value.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <value.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">{value.title}</h3>
              <p className="text-white/70 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 md:p-12 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Our Mission</h3>
          <p className="text-lg text-white/80 leading-relaxed max-w-4xl mx-auto">
            In a world where visual content drives engagement, we believe everyone deserves access to professional-grade image optimization tools. 
            WeboX combines cutting-edge technology with intuitive design to help creators, businesses, and developers deliver stunning visuals 
            that load fast and look perfect on every platform.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleStartOptimizing}
              className="gradient-primary text-white px-8 py-3 rounded-xl font-semibold hover:scale-105 transition-transform"
            >
              Start Optimizing
            </button>
            <button 
              onClick={handleLearnMore}
              className="bg-white/10 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/20 transition-colors"
            >
              Learn More
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}