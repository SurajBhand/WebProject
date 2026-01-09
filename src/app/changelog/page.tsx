import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Changelog - WeboX Image Optimizer',
  description: 'Track the latest updates and improvements to WeboX.',
}

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-white/60 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Clock className="w-16 h-16 text-blue-400 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">Changelog</h1>
            <p className="text-white/70">Latest updates and improvements</p>
          </div>

          <div className="space-y-8">
            <div className="glass p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold text-white">Version 1.0.0</h2>
                <span className="text-sm text-white/60">January 2025</span>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="inline-block bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">NEW</span>
                  <span className="ml-2 text-white/70">Initial release of WeboX Image Optimizer</span>
                </div>
                <div>
                  <span className="inline-block bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">NEW</span>
                  <span className="ml-2 text-white/70">AI-powered image optimization</span>
                </div>
                <div>
                  <span className="inline-block bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">NEW</span>
                  <span className="ml-2 text-white/70">Social media platform presets</span>
                </div>
                <div>
                  <span className="inline-block bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">NEW</span>
                  <span className="ml-2 text-white/70">Batch processing capabilities</span>
                </div>
                <div>
                  <span className="inline-block bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">NEW</span>
                  <span className="ml-2 text-white/70">Multiple output formats (WebP, AVIF, JPG, PNG)</span>
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold text-white">Upcoming Features</h2>
                <span className="text-sm text-white/60">Q2 2025</span>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="inline-block bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded">PLANNED</span>
                  <span className="ml-2 text-white/70">Advanced AI filters and effects</span>
                </div>
                <div>
                  <span className="inline-block bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded">PLANNED</span>
                  <span className="ml-2 text-white/70">API access for developers</span>
                </div>
                <div>
                  <span className="inline-block bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded">PLANNED</span>
                  <span className="ml-2 text-white/70">Mobile app for iOS and Android</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}