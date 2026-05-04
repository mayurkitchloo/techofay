import { motion } from 'framer-motion'
import { ArrowRight, Play, TrendingUp, Users, Award, Zap } from 'lucide-react'

const stats = [
  { icon: Users, value: '2,700+', label: 'Global Clients' },
  { icon: TrendingUp, value: '5★', label: 'Client Satisfaction' },
  { icon: Award, value: 'Global', label: 'Reach & Presence' },
  { icon: Zap, value: 'End-to-End', label: 'Service Coverage' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-gradient-to-b from-white via-slate-50 to-blue-50 bg-grid pt-24 pb-16">

      {/* Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute -top-40 -right-40 w-[700px] h-[700px] bg-brand-100/40 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.6, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
          className="absolute -bottom-60 -left-40 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-3xl"
        />
        {/* Decorative dots grid */}
        <div className="absolute top-20 right-8 grid grid-cols-5 gap-4 opacity-30">
          {Array.from({ length: 25 }).map((_, i) => (
            <div key={i} className="w-2 h-2 bg-blue-400 rounded-full" />
          ))}
        </div>
        <div className="absolute bottom-20 left-8 grid grid-cols-5 gap-4 opacity-30">
          {Array.from({ length: 25 }).map((_, i) => (
            <div key={i} className="w-2 h-2 bg-blue-400 rounded-full" />
          ))}
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="flex justify-center mb-6">
            <span className="section-tag">
              <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse" />
              Trusted by 2,700+ Businesses Worldwide
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1 variants={itemVariants} className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold text-slate-900 leading-[1.08] tracking-tight mb-6">
            Intelligent Software <br />
            <span className="text-gradient">Built for Scale</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p variants={itemVariants} className="font-body text-lg md:text-xl text-slate-500 font-light leading-relaxed max-w-2xl mx-auto mb-10">
            From AI-powered automation to enterprise ERP solutions — Techofay Global Ventures engineers digital infrastructure that drives measurable growth for forward-thinking businesses.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 20px 40px rgba(27,61,232,0.25)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary px-8 py-4 text-base"
            >
              Start Your Project
              <ArrowRight size={18} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline px-8 py-4 text-base"
            >
              <Play size={16} className="fill-brand-500" />
              Explore Services
            </motion.button>
          </motion.div>

          {/* Stats Row */}
          <motion.div variants={itemVariants}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1, duration: 0.6 }}
                  whileHover={{ y: -4, boxShadow: '0 12px 30px rgba(27,61,232,0.1)' }}
                  className="bg-white rounded-2xl px-5 py-5 border border-slate-100 shadow-sm text-center group cursor-default"
                >
                  <div className="flex justify-center mb-2">
                    <div className="w-8 h-8 bg-brand-50 rounded-lg flex items-center justify-center group-hover:bg-brand-500 transition-colors duration-300">
                      <stat.icon size={16} className="text-brand-500 group-hover:text-white transition-colors duration-300" />
                    </div>
                  </div>
                  <div className="font-display font-semibold text-2xl text-slate-900">{stat.value}</div>
                  <div className="font-body text-xs text-slate-400 mt-0.5 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  )
}
