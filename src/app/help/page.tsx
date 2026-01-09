import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Search, MessageCircle, Book, Video, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Help Center - WeboX Image Optimizer',
  description: 'Get help with WeboX image optimization tools. Find tutorials, FAQs, and support resources.',
}

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-white/60 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-8">Help Center</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <div className="glass p-6 rounded-xl">
              <Book className="w-8 h-8 text-blue-400 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Getting Started</h3>
              <p className="text-white/70 mb-4">Learn the basics of image optimization with WeboX</p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>• How to upload images</li>
                <li>• Choosing optimization settings</li>
                <li>• Downloading optimized images</li>
              </ul>
            </div>

            <div className="glass p-6 rounded-xl">
              <Video className="w-8 h-8 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Video Tutorials</h3>
              <p className="text-white/70 mb-4">Watch step-by-step video guides</p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>• Batch processing tutorial</li>
                <li>• Social media optimization</li>
                <li>• Advanced settings guide</li>
              </ul>
            </div>

            <div className="glass p-6 rounded-xl">
              <MessageCircle className="w-8 h-8 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">FAQs</h3>
              <p className="text-white/70 mb-4">Find answers to common questions</p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>• Supported file formats</li>
                <li>• File size limitations</li>
                <li>• Quality vs compression</li>
              </ul>
            </div>
          </div>

          <div className="glass p-8 rounded-xl mb-8">
            <h2 className="text-2xl font-semibold text-white mb-6">Frequently Asked Questions</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-white mb-2">What image formats are supported?</h3>
                <p className="text-white/70">WeboX supports JPEG, PNG, WebP, and AVIF formats for both input and output.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-white mb-2">What's the maximum file size?</h3>
                <p className="text-white/70">Free users can upload files up to 10MB. Premium users can upload files up to 100MB.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-white mb-2">How does batch processing work?</h3>
                <p className="text-white/70">Upload multiple images at once and apply the same optimization settings to all files. Perfect for social media content creators.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-white mb-2">Is my data secure?</h3>
                <p className="text-white/70">Yes, all images are processed securely and automatically deleted from our servers after 24 hours.</p>
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-xl text-center">
            <Mail className="w-8 h-8 text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Still need help?</h3>
            <p className="text-white/70 mb-4">Contact our support team for personalized assistance</p>
            <a href="mailto:support@webox.com" className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}