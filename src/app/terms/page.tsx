import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Terms of Service - WeboX Image Optimizer',
  description: 'Terms and conditions for using WeboX image optimization services.',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-white/60 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Shield className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">Terms of Service</h1>
            <p className="text-white/70">Last updated: January 2024</p>
          </div>

          <div className="glass p-8 rounded-xl space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
              <p className="text-white/70">By using WeboX services, you agree to these terms and conditions.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">2. Service Description</h2>
              <p className="text-white/70">WeboX provides image optimization services for businesses and individuals.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">3. User Responsibilities</h2>
              <ul className="list-disc list-inside text-white/70 space-y-2">
                <li>Provide accurate information during registration</li>
                <li>Maintain security of your account credentials</li>
                <li>Use services in compliance with applicable laws</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">4. Payment Terms</h2>
              <p className="text-white/70">All payments are processed securely through RBI-compliant payment gateways. Refunds are subject to our refund policy.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">5. Limitation of Liability</h2>
              <p className="text-white/70">WeboX shall not be liable for any indirect, incidental, or consequential damages.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">6. Termination</h2>
              <p className="text-white/70">Either party may terminate the service with appropriate notice as per the subscription terms.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}