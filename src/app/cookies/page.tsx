import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Cookie } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Cookie Policy - WeboX Image Optimizer',
  description: 'Learn about how WeboX uses cookies to enhance your experience.',
}

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-white/60 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Cookie className="w-16 h-16 text-orange-400 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">Cookie Policy</h1>
            <p className="text-white/70">Last updated: January 2024</p>
          </div>

          <div className="glass p-8 rounded-xl space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">What are Cookies?</h2>
              <p className="text-white/70">Cookies are small text files stored on your device to enhance your browsing experience.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Types of Cookies We Use</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-white">Essential Cookies</h3>
                  <p className="text-white/70">Required for basic website functionality and security.</p>
                </div>
                <div>
                  <h3 className="font-medium text-white">Analytics Cookies</h3>
                  <p className="text-white/70">Help us understand how visitors interact with our website.</p>
                </div>
                <div>
                  <h3 className="font-medium text-white">Preference Cookies</h3>
                  <p className="text-white/70">Remember your settings and preferences.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Managing Cookies</h2>
              <p className="text-white/70">You can control cookies through your browser settings. Note that disabling cookies may affect website functionality.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Third-Party Cookies</h2>
              <p className="text-white/70">We may use third-party services that set their own cookies for analytics and advertising purposes.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}