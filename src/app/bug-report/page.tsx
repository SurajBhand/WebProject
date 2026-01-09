'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Bug } from 'lucide-react';

export default function BugReportPage() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    severity: 'medium',
    browser: '',
    os: '',
    email: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle bug report submission
    console.log('Bug report submitted:', formData);
    alert('Bug report submitted successfully! We will investigate and get back to you.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-white/60 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <Bug className="w-16 h-16 text-red-400 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">Report a Bug</h1>
            <p className="text-white/70">Help us improve WeboX by reporting issues</p>
          </div>

          <div className="glass p-8 rounded-xl">
            <p className="text-white/70 mb-6">
              Help us improve WeboX by reporting any bugs or issues you encounter.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Bug Title *</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="Brief description of the issue"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">Description *</label>
                <textarea
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Detailed description of the bug, steps to reproduce, expected vs actual behavior"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">Severity</label>
                <select
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.severity}
                  onChange={(e) => setFormData({...formData, severity: e.target.value})}
                >
                  <option value="low">Low - Minor issue</option>
                  <option value="medium">Medium - Affects functionality</option>
                  <option value="high">High - Major issue</option>
                  <option value="critical">Critical - System breaking</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Browser</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={formData.browser}
                    onChange={(e) => setFormData({...formData, browser: e.target.value})}
                    placeholder="Chrome, Firefox, Safari, etc."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Operating System</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={formData.os}
                    onChange={(e) => setFormData({...formData, os: e.target.value})}
                    placeholder="Windows, macOS, Linux, etc."
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">Email *</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="your@email.com"
                />
              </div>

              <button
                type="submit"
                className="w-full gradient-primary text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Submit Bug Report
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}