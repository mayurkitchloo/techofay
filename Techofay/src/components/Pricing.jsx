import { motion } from 'framer-motion'
import { Check, ArrowRight, Zap, Building2, Crown, MessageCircle } from 'lucide-react'

const plans = [
  {
    icon: Zap,
    name: 'Starter',
    tagline: 'For startups & small businesses',
    price: '₹75,000',
    priceNote: 'onwards per project',
    highlight: false,
    description: 'Establish your digital presence with a professional website or MVP.',
    includes: [
      'Business Website (up to 10 pages)',
      'Mobile Responsive Design',
      'Basic SEO Setup',
      'Contact Form & Lead Capture',
      'Google Analytics Integration',
      'CMS Integration',
      '1 Month Support',
      'Source Code Handover',
    ],
    cta: 'Get a Quote',
    timeline: '3–6 weeks',
  },
  {
    icon: Building2,
    name: 'Growth',
    tagline: 'For scaling SMEs & product teams',
    price: '₹3,00,000',
    priceNote: 'onwards per project',
    highlight: true,
    description: 'Custom web apps, SaaS MVPs, or mobile applications built to scale.',
    includes: [
      'Custom Web / Mobile Application',
      'SaaS MVP Development',
      'React / Next.js / Flutter Stack',
      'REST API Development',
      'User Auth & Role Management',
      'Payment Gateway Integration',
      'Cloud Deployment (AWS/GCP)',
      '3 Months Support',
      'Dedicated Project Manager',
      'Performance & Security Audit',
    ],
    cta: 'Start Your Project',
    timeline: '6–16 weeks',
  },
  {
    icon: Crown,
    name: 'Enterprise',
    tagline: 'For large-scale operations',
    price: 'Custom',
    priceNote: 'tailored to your scope',
    highlight: false,
    description: 'ERP, CRM, AI/ML systems and full digital transformation.',
    includes: [
      'Custom ERP / CRM Development',
      'SAP Integration & Consulting',
      'AI / ML System Development',
      'Legacy System Modernization',
      'Dedicated Engineering Team',
      'Cloud Infrastructure Management',
      'SLA-backed Support',
      'Staff Training & Documentation',
    ],
    cta: 'Book a Strategy Call',
    timeline: 'Typically ₹8L – ₹50L+',
  },
]

const models = [
  { name: 'Fixed Price', desc: 'Clear scope, defined cost upfront' },
  { name: 'Dedicated Team', desc: 'Full-time team on your product' },
  { name: 'Time & Material', desc: 'Flexible scope, pay per hour' },
  { name: 'Retainer', desc: 'Ongoing monthly engagement' },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 bg-slate-50 overflow-hidden">

      {/* Fades */}
      <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none" />

      <div className="relative z-20 max-w-6xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="section-tag">Pricing</span>
          <h2 className="section-title mb-4">
            Transparent <span className="text-gradient">Pricing Models</span>
          </h2>
          <p className="font-body text-base text-slate-500 font-light leading-relaxed">
            Market-aligned pricing with no hidden costs. Every project starts with a free consultation and a clear, itemised quote.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12 items-stretch" style={{ paddingTop: '24px' }}>
          {plans.map((plan, i) => {
            const Icon = plan.icon
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                style={{
                  background: plan.highlight
                    ? 'linear-gradient(160deg, #1B3DE8 0%, #1125a0 100%)'
                    : '#ffffff',
                  borderRadius: '24px',
                  padding: '32px',
                  boxShadow: plan.highlight
                    ? '0 24px 60px rgba(27,61,232,0.30)'
                    : '0 2px 16px rgba(0,0,0,0.06)',
                  border: plan.highlight ? 'none' : '1px solid #e2e8f0',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.4s ease',
                }}
              >
                {plan.highlight && (
                  <>
                    <div style={{
                      position: 'absolute', top: '-40px', right: '-40px',
                      width: '180px', height: '180px',
                      background: 'rgba(255,255,255,0.06)',
                      borderRadius: '50%', pointerEvents: 'none',
                    }} />
                    <div style={{
                      position: 'absolute', bottom: '-30px', left: '-30px',
                      width: '120px', height: '120px',
                      background: 'rgba(255,255,255,0.04)',
                      borderRadius: '50%', pointerEvents: 'none',
                    }} />
                  </>
                )}

                {/* Most Popular Badge */}
                {plan.highlight && (
                  <div style={{
                    display: 'flex', justifyContent: 'center', marginBottom: '16px',
                  }}>
                    <span style={{
                      background: 'rgba(255,255,255,0.2)',
                      backdropFilter: 'blur(8px)',
                      color: '#ffffff',
                      fontFamily: 'Outfit, sans-serif',
                      fontWeight: '700',
                      fontSize: '11px',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      padding: '5px 14px',
                      borderRadius: '999px',
                    }}>
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div style={{
                  width: '44px', height: '44px',
                  background: plan.highlight ? 'rgba(255,255,255,0.15)' : '#f1f5f9',
                  borderRadius: '12px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '16px',
                }}>
                  <Icon size={20} color={plan.highlight ? '#ffffff' : '#1B3DE8'} />
                </div>

                {/* Name */}
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: '600', fontSize: '20px',
                  color: plan.highlight ? '#ffffff' : '#0f172a',
                  marginBottom: '2px',
                }}>
                  {plan.name}
                </div>
                <div style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: '12px',
                  color: plan.highlight ? 'rgba(255,255,255,0.6)' : '#94a3b8',
                  marginBottom: '20px',
                }}>
                  {plan.tagline}
                </div>

                {/* Price */}
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: '700', fontSize: '36px',
                  color: plan.highlight ? '#ffffff' : '#0f172a',
                  lineHeight: 1, marginBottom: '4px',
                }}>
                  {plan.price}
                </div>
                <div style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: '12px',
                  color: plan.highlight ? 'rgba(255,255,255,0.5)' : '#94a3b8',
                  marginBottom: '16px',
                }}>
                  {plan.priceNote}
                </div>

                {/* Divider */}
                <div style={{
                  height: '1px',
                  background: plan.highlight ? 'rgba(255,255,255,0.12)' : '#f1f5f9',
                  marginBottom: '20px',
                }} />

                {/* Features */}
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, marginBottom: '24px', flex: 1 }}>
                  {plan.includes.map((item) => (
                    <li key={item} style={{
                      display: 'flex', alignItems: 'flex-start', gap: '10px',
                      marginBottom: '10px',
                    }}>
                      <div style={{
                        width: '18px', height: '18px', borderRadius: '50%', flexShrink: 0, marginTop: '1px',
                        background: plan.highlight ? 'rgba(255,255,255,0.15)' : '#eff6ff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Check size={10} color={plan.highlight ? '#ffffff' : '#1B3DE8'} strokeWidth={3} />
                      </div>
                      <span style={{
                        fontFamily: 'Outfit, sans-serif',
                        fontSize: '13px',
                        color: plan.highlight ? 'rgba(255,255,255,0.85)' : '#475569',
                      }}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Timeline */}
                <div style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: '11px', fontStyle: 'italic',
                  color: plan.highlight ? 'rgba(255,255,255,0.45)' : '#94a3b8',
                  marginBottom: '16px',
                }}>
                  {plan.timeline}
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    padding: '12px 20px', borderRadius: '12px', cursor: 'pointer', border: 'none',
                    fontFamily: 'Outfit, sans-serif', fontWeight: '600', fontSize: '14px',
                    background: plan.highlight ? '#ffffff' : '#1B3DE8',
                    color: plan.highlight ? '#1B3DE8' : '#ffffff',
                    boxShadow: plan.highlight ? '0 4px 16px rgba(0,0,0,0.12)' : '0 4px 16px rgba(27,61,232,0.25)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {plan.cta}
                  <ArrowRight size={15} />
                </motion.button>
              </motion.div>
            )
          })}
        </div>

        {/* Engagement Models */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-center font-body text-xs text-slate-400 font-bold tracking-widest uppercase mb-6">
            Engagement Models
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {models.map((model, i) => (
              <motion.div
                key={model.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -3 }}
                className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm hover:shadow-md hover:border-brand-200 transition-all duration-300"
              >
                <div className="font-display font-semibold text-slate-900 text-sm mb-1">{model.name}</div>
                <p className="font-body text-xs text-slate-400 leading-relaxed">{model.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center font-body text-xs text-slate-400 mt-8"
        >
          Prices are indicative and based on Indian market standards 2025–26. Final cost depends on scope, complexity & timeline.
        </motion.p>
      </div>
    </section>
  )
}