'use client'

import { Mail, Twitter, Github, Linkedin, Heart } from 'lucide-react'

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

export default function Footer() {
  return (
    <footer className="bg-black/20 border-t border-white/10 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">W</span>
              </div>
              <span className="text-xl font-bold text-white">WeboX</span>
            </div>
            <p className="text-white/60 text-sm">
              Professional image optimization tool for social media and web. 
              Compress large images while maintaining perfect quality.
            </p>
            <div className="flex space-x-4">
              <a href="https://twitter.com/webox" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://github.com/webox" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/company/webox" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:support@webox.com" className="text-white/60 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => scrollToSection('features')} className="text-white/60 hover:text-white transition-colors text-left">Features</button></li>
              <li><button onClick={() => scrollToSection('pricing')} className="text-white/60 hover:text-white transition-colors text-left">Pricing</button></li>
              <li><a href="/api/docs" className="text-white/60 hover:text-white transition-colors">API</a></li>
              <li><a href="/changelog" className="text-white/60 hover:text-white transition-colors">Changelog</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/help" className="text-white/60 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="mailto:support@webox.com" className="text-white/60 hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="/bug-report" className="text-white/60 hover:text-white transition-colors">Bug Report</a></li>
              <li><a href="/feature-request" className="text-white/60 hover:text-white transition-colors">Feature Request</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/privacy" className="text-white/60 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="text-white/60 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="/cookies" className="text-white/60 hover:text-white transition-colors">Cookie Policy</a></li>
              <li><a href="/gdpr" className="text-white/60 hover:text-white transition-colors">GDPR</a></li>
            </ul>
          </div>
        </div>

        <hr className="border-white/10 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-white/60 text-sm">
            © 2024 WeboX. All rights reserved.
          </div>
          <div className="flex items-center space-x-1 text-white/60 text-sm">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-400" />
            <span>for creators worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  )
}