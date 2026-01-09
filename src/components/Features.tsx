import { Zap, Shield, Sparkles, Download, Smartphone, Globe } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimize images in seconds with our advanced AI algorithms',
    color: 'from-yellow-400 to-orange-500'
  },
  {
    icon: Shield,
    title: 'Privacy First',
    description: 'Your images are processed locally and never stored on our servers',
    color: 'from-green-400 to-emerald-500'
  },
  {
    icon: Sparkles,
    title: 'Smart Optimization',
    description: 'Automatically adjusts quality and compression for perfect results',
    color: 'from-purple-400 to-pink-500'
  },
  {
    icon: Download,
    title: 'Multiple Formats',
    description: 'Export to JPG, PNG, WebP, and more with custom quality settings',
    color: 'from-blue-400 to-cyan-500'
  },
  {
    icon: Smartphone,
    title: 'Platform Ready',
    description: 'Pre-configured presets for all major social media platforms',
    color: 'from-indigo-400 to-purple-500'
  },
  {
    icon: Globe,
    title: 'Universal Support',
    description: 'Works with all image formats including HEIC, RAW, and more',
    color: 'from-teal-400 to-blue-500'
  }
]

export default function Features() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Why Choose <span className="text-gradient">WeboX</span>?
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Experience the future of image optimization with cutting-edge technology and user-centric design
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="glass rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-white/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}