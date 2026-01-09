'use client'

import { useEffect } from 'react'

export default function PerformanceOptimizer() {
  useEffect(() => {
    // Performance optimizations without font preloading
    if (typeof window !== 'undefined') {
      // Remove any existing problematic preload links
      const existingFontLinks = document.querySelectorAll('link[href*="inter.woff2"]');
      existingFontLinks.forEach(link => link.remove());
    }
  }, [])

  return null
}