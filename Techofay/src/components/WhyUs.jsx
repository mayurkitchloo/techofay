import { motion } from 'framer-motion'
import { CheckCircle2, Clock, HeartHandshake, ShieldCheck, BarChart3, Lightbulb } from 'lucide-react'

const pillars = [
  {
    icon: Lightbulb,
    title: 'Outcome-First Thinking',
    description: 'We don\'t sell technology — we engineer results. Every engagement starts with your business goal, not our tech stack.',
  },
  {
    icon: BarChart3,
    title: 'ROI-Driven Delivery',
    description: 'Every project includes measurable KPIs agreed upfront. We track outcomes, not just outputs — your growth is our benchmark.',
  },
  {
    icon: Clock,
    title: 'On-Time, Always',
    description: 'Agile methodology with 2-week sprints and weekly progress reports. Zero surprises at launch.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise-Grade Security',
    description: 'Security-first development practices, data compliance, and regular audits on all products we build.',
  },
  {
    icon: HeartHandshake,
    title: 'Long-Term Partnership',
    description: 'We don\'t disappear after launch. Most of our clients come back for more — because we\'re invested in their growth.',
  },
  {
    icon: CheckCircle2,
    title: 'Proven at Enterprise Scale',
    description: 'Trusted by Adani Group, Welspun, and Trident Group for critical SAP integrations and ERP systems.',
  },
]

const numbers = [
  { value: '2,700+', label: 'Businesses Served', sublabel: 'across industries globally' },
  { value: 'Multi Industry', label: 'Expertise', sublabel: 'from startups to enterprise' },
  { value: 'End-to-End', label: 'Delivery', sublabel: 'strategy to deployment' },
  { value: '5★', label: 'Client Satisfaction', sublabel: 'consistently rated by clients' },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 bg-slate-50 bg-grid">
      {/* Top fade from white */}
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-white to-transparent pointer-events-none z-10" />
      {/* Bottom fade to white */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-tag">Why Techofay</span>
          <h2 className="section-title mb-4">
            The Partner That <span className="text-gradient">Delivers Results</span>
          </h2>
          <p className="font-body text-lg text-slate-500 font-light leading-relaxed">
            We've been building software since before "digital transformation" was a buzzword. Here's what sets us apart.
          </p>
        </motion.div>

        {/* Numbers */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {numbers.map((n, i) => (
            <motion.div
              key={n.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl border border-slate-100 p-6 text-center shadow-sm"
            >
              <div className="font-display text-3xl md:text-4xl font-semibold text-brand-500 mb-1">{n.value}</div>
              <div className="font-body text-sm font-semibold text-slate-700">{n.label}</div>
              <div className="font-body text-xs text-slate-400 mt-0.5">{n.sublabel}</div>
            </motion.div>
          ))}
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(27,61,232,0.08)' }}
                className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm group"
              >
                <div style={{
                  width: '44px', height: '44px',
                  backgroundColor: '#e0eaff',
                  borderRadius: '12px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '16px',
                  transition: 'background-color 0.3s',
                }}
                  className="group-hover:!bg-brand-500"
                >
                  <Icon size={20} className="text-brand-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-display font-semibold text-slate-900 text-lg mb-2">{pillar.title}</h3>
                <p className="font-body text-sm text-slate-500 leading-relaxed">{pillar.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{
            marginTop: '64px',
            background: '#1B3DE8',
            borderRadius: '24px',
            padding: '56px 48px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            color: '#ffffff',
            boxShadow: '0 24px 60px rgba(27,61,232,0.35)',
          }}
        >
          {/* Decorative circles */}
          <div style={{
            position: 'absolute', top: '-80px', right: '-80px',
            width: '300px', height: '300px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '50%',
          }} />
          <div style={{
            position: 'absolute', bottom: '-60px', left: '-60px',
            width: '220px', height: '220px',
            background: 'rgba(255,255,255,0.08)',
            borderRadius: '50%',
          }} />

          <div style={{ position: 'relative', zIndex: 10 }}>
            <h3 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(24px, 4vw, 36px)',
              fontWeight: '600',
              color: '#ffffff',
              marginBottom: '16px',
            }}>
              Ready to Build Something Exceptional?
            </h3>
            <p style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: '18px',
              color: 'rgba(255,255,255,0.85)',
              marginBottom: '32px',
              fontWeight: '300',
              maxWidth: '480px',
              margin: '0 auto 32px',
            }}>
              Get a free 30-minute strategy call with our senior engineering team.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 15px 30px rgba(0,0,0,0.25)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                backgroundColor: '#ffffff',
                color: '#1B3DE8',
                fontFamily: 'Outfit, sans-serif',
                fontWeight: '600',
                fontSize: '16px',
                padding: '14px 32px',
                borderRadius: '999px',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Book Free Strategy Call
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

