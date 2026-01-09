import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'GDPR Compliance - WeboX Image Optimizer',
  description: 'Learn about your data rights under GDPR and how WeboX protects your privacy.',
}

export default function GDPRPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-white/60 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Shield className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">GDPR Compliance</h1>
            <p className="text-white/70">Your data rights under European law</p>
          </div>

          <div className="glass p-8 rounded-xl space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Your Data Rights</h2>
              <p className="text-white/70 mb-4">Under GDPR, you have the following rights regarding your personal data:</p>
              <ul className="list-disc list-inside text-white/70 space-y-2 ml-4">
                <li>Right to access your personal data</li>
                <li>Right to rectification of inaccurate data</li>
                <li>Right to erasure (right to be forgotten)</li>
                <li>Right to restrict processing</li>
                <li>Right to data portability</li>
                <li>Right to object to processing</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Data We Collect</h2>
              <ul className="list-disc list-inside text-white/70 space-y-2 ml-4">
                <li>Account information (name, email, phone)</li>
                <li>Website usage data and analytics</li>
                <li>Payment information (processed securely)</li>
                <li>Support communications</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Legal Basis for Processing</h2>
              <p className="text-white/70 mb-4">We process your data based on:</p>
              <ul className="list-disc list-inside text-white/70 space-y-2 ml-4">
                <li>Contract performance (providing services)</li>
                <li>Legitimate interests (improving services)</li>
                <li>Legal obligations (compliance requirements)</li>
                <li>Consent (marketing communications)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Exercising Your Rights</h2>
              <p className="text-white/70">To exercise your GDPR rights, contact us at <a href="mailto:privacy@webox.com" className="text-blue-400 hover:text-blue-300">privacy@webox.com</a> with your request and identity verification.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}