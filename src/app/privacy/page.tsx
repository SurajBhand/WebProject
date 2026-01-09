import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Shield, Eye, Lock, Database } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Privacy Policy - WeboX Image Optimizer',
  description: 'Learn how WeboX protects your privacy and handles your data securely.',
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-white/60 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Shield className="w-16 h-16 text-blue-400 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">Privacy Policy</h1>
            <p className="text-white/70">Last updated: January 2024</p>
          </div>

          <div className="glass p-8 rounded-xl space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
                <Eye className="w-6 h-6 mr-2 text-blue-400" />
                Information We Collect
              </h2>
              <div className="text-white/70 space-y-4">
                <p>We collect minimal information to provide our image optimization services:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Images you upload for processing (temporarily stored)</li>
                  <li>Basic usage analytics (anonymous)</li>
                  <li>Email address (only if you create an account)</li>
                  <li>Payment information (processed securely by our payment partners)</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
                <Database className="w-6 h-6 mr-2 text-purple-400" />
                How We Use Your Data
              </h2>
              <div className="text-white/70 space-y-4">
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Process and optimize your images</li>
                  <li>Provide customer support</li>
                  <li>Improve our services</li>
                  <li>Send important service updates (if you have an account)</li>
                </ul>
                <p className="font-medium text-white">We never sell your data to third parties.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
                <Lock className="w-6 h-6 mr-2 text-green-400" />
                Data Security
              </h2>
              <div className="text-white/70 space-y-4">
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>All images are processed securely and deleted within 24 hours</li>
                  <li>Data transmission is encrypted using SSL/TLS</li>
                  <li>We use industry-standard security measures</li>
                  <li>Regular security audits and updates</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Your Rights</h2>
              <div className="text-white/70 space-y-4">
                <p>You have the right to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Access your personal data</li>
                  <li>Correct inaccurate data</li>
                  <li>Delete your account and data</li>
                  <li>Data portability</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Contact Us</h2>
              <div className="text-white/70">
                <p>If you have questions about this Privacy Policy, contact us at:</p>
                <p className="mt-2">
                  Email: <a href="mailto:privacy@webox.com" className="text-blue-400 hover:text-blue-300">privacy@webox.com</a>
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}