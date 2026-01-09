'use client'

import dynamic from 'next/dynamic'
import ImageUploader from '@/components/ImageUploader'
import Header from '@/components/Header'
import SEO from '@/components/SEO'
import LazyLoad from '@/components/LazyLoad'
import PerformanceOptimizer from '@/components/PerformanceOptimizer'

// Lazy load heavy components with better loading states
const Features = dynamic(() => import('@/components/Features'), {
  loading: () => <div className="h-32 bg-transparent animate-pulse" />,
  ssr: false
})
const Pricing = dynamic(() => import('@/components/Pricing'), {
  loading: () => <div className="h-32 bg-transparent animate-pulse" />,
  ssr: false
})
const About = dynamic(() => import('@/components/About'), {
  loading: () => <div className="h-32 bg-transparent animate-pulse" />,
  ssr: false
})
const Footer = dynamic(() => import('@/components/Footer'), {
  loading: () => <div className="h-16 bg-transparent animate-pulse" />,
  ssr: false
})

export default function Home() {
  return (
    <>
      <SEO />
      <PerformanceOptimizer />
      <Header />
      <main className="min-h-screen relative overflow-hidden pt-16 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Optimized background elements with GPU acceleration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float will-change-transform"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float will-change-transform" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-float will-change-transform" style={{animationDelay: '4s'}}></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-6xl font-bold mb-6">
              <span className="text-gradient">WeboX</span>
              <br />
              <span className="text-white/90 text-4xl font-light">Image Optimizer</span>
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Transform your images with AI-powered optimization. 
              <br className="hidden sm:block" />
              Perfect for social media, web, and professional use.
            </p>
          </div>
          
          <ImageUploader />
          
          <LazyLoad>
            <div id="features" className="lazy-section">
              <Features />
            </div>
          </LazyLoad>
          
          <LazyLoad>
            <div id="pricing" className="lazy-section">
              <Pricing />
            </div>
          </LazyLoad>
          
          {/* Keep About section in dark theme */}
          <LazyLoad>
            <div className="lazy-section bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
              <About />
            </div>
          </LazyLoad>
        </div>
      </main>
      
      <LazyLoad>
        <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
          <Footer />
        </div>
      </LazyLoad>
    </>
  )
}