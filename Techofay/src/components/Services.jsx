import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Brain, Code2, Smartphone, Monitor, LayoutGrid, Cpu, Globe,
  Megaphone, ChevronDown, ArrowRight
} from 'lucide-react'

const services = [
  {
    icon: Brain,
    title: 'AI / ML Solutions',
    tagline: 'Intelligence that works for you',
    color: 'from-violet-500 to-brand-500',
    bg: 'bg-violet-50',
    iconColor: 'text-violet-500',
    description: 'We build production-ready AI systems that automate decisions, uncover insights, and create competitive moats for your business.',
    offerings: [
      'Predictive Analytics & Forecasting',
      'Natural Language Processing (NLP)',
      'Computer Vision & Image Recognition',
      'Recommendation Engines',
      'ML Pipeline Design & MLOps',
      'Generative AI Integration (LLMs)',
      'Sentiment Analysis & Text Mining',
      'Fraud Detection Systems',
    ],
    roi: 'Measurable business outcomes, guaranteed',
  },
  {
    icon: Code2,
    title: 'SaaS Development',
    tagline: 'Products that scale infinitely',
    color: 'from-brand-500 to-blue-400',
    bg: 'bg-brand-50',
    iconColor: 'text-brand-500',
    description: 'End-to-end SaaS product development — from architecture design to market launch — built for multi-tenancy, performance, and growth.',
    offerings: [
      'Multi-Tenant Architecture',
      'Subscription & Billing Systems',
      'API-First Development',
      'White-Label SaaS Platforms',
      'Cloud Infrastructure (AWS/GCP/Azure)',
      'Real-Time Data Pipelines',
      'Analytics Dashboards',
      'SaaS Security & Compliance',
    ],
    roi: 'Built to scale from day one',
  },
  {
    icon: Monitor,
    title: 'Web Applications',
    tagline: 'Fast, modern & conversion-ready',
    color: 'from-emerald-400 to-teal-500',
    bg: 'bg-emerald-50',
    iconColor: 'text-emerald-500',
    description: 'Pixel-perfect, high-performance web applications built with modern frameworks — designed to convert visitors into loyal users.',
    offerings: [
      'React / Next.js Applications',
      'Progressive Web Apps (PWA)',
      'E-commerce Platforms',
      'UI/UX Design & Prototyping',
      'Performance Optimization',
      'SEO-Ready Architecture',
      'CMS Integration',
      'Real-Time Web Apps',
    ],
    roi: 'Optimized for speed, SEO & conversions',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    tagline: 'Native & cross-platform excellence',
    color: 'from-teal-400 to-cyan-500',
    bg: 'bg-teal-50',
    iconColor: 'text-teal-500',
    description: 'Cross-platform and native mobile apps that deliver seamless experiences on iOS and Android — built for scale and performance.',
    offerings: [
      'Flutter Cross-Platform Apps',
      'iOS Native Development (Swift)',
      'Android Native Development (Kotlin)',
      'Offline-First Architecture',
      'Push Notifications & Analytics',
      'App Store Optimization',
      'Mobile UI/UX Design',
      'API Integration & Backend Sync',
    ],
    roi: 'One codebase, two platforms, zero compromise',
  },
  {
    icon: LayoutGrid,
    title: 'ERP & CRM Systems',
    tagline: 'Operations, streamlined',
    color: 'from-orange-400 to-rose-400',
    bg: 'bg-orange-50',
    iconColor: 'text-orange-500',
    description: 'Custom ERP and CRM solutions that replace fragmented tools with one unified system — trusted by Adani, Welspun, and Trident Group.',
    offerings: [
      'Custom ERP Development',
      'SAP Integration & Consulting',
      'CRM Platform (Salesforce, HubSpot)',
      'Supply Chain Management',
      'Inventory & Warehouse Systems',
      'HR & Payroll Automation',
      'Financial Reporting Dashboards',
      'Multi-location Operations Management',
    ],
    roi: 'Trusted by Adani, Welspun & Trident Group',
  },
  {
    icon: Cpu,
    title: 'Automation Tools',
    tagline: 'Do more, work less',
    color: 'from-cyan-400 to-brand-500',
    bg: 'bg-cyan-50',
    iconColor: 'text-cyan-600',
    description: 'Intelligent automation that eliminates repetitive work, accelerates workflows, and frees your team for high-value tasks.',
    offerings: [
      'Robotic Process Automation (RPA)',
      'CI/CD Pipeline Setup',
      'Business Process Automation',
      'Workflow Orchestration Tools',
      'Document Processing (OCR/AI)',
      'Data Scraping & ETL Pipelines',
      'Email & Communication Automation',
      'No-Code / Low-Code Integrations',
    ],
    roi: 'Free your team for high-value work',
  },
  {
    icon: Globe,
    title: 'Digital Transformation',
    tagline: 'Modernize your core',
    color: 'from-indigo-500 to-violet-500',
    bg: 'bg-indigo-50',
    iconColor: 'text-indigo-500',
    description: 'A structured path from legacy systems to future-ready infrastructure — without disrupting your current operations.',
    offerings: [
      'Cloud Migration Strategy',
      'Legacy System Modernization',
      'DevOps & Agile Transformation',
      'Digital Roadmap Consulting',
      'Microservices Architecture',
      'IT Infrastructure Audit',
      'Change Management Support',
      'Data Strategy & Governance',
    ],
    roi: 'Future-ready infrastructure, zero disruption',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    tagline: 'Growth, engineered',
    color: 'from-pink-400 to-rose-500',
    bg: 'bg-pink-50',
    iconColor: 'text-pink-500',
    description: 'Data-driven marketing strategies that fill your pipeline, improve CAC, and grow your brand with precision.',
    offerings: [
      'Search Engine Optimization (SEO)',
      'Performance Marketing (Google/Meta)',
      'Social Media Management',
      'Content Strategy & Creation',
      'Email Marketing Campaigns',
      'Conversion Rate Optimization (CRO)',
      'Marketing Analytics & Reporting',
      'Brand Identity & Positioning',
    ],
    roi: 'Data-driven growth, measurable results',
  },
]

function ServiceCard({ service, index }) {
  const [expanded, setExpanded] = useState(false)
  const Icon = service.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="card overflow-hidden group"
    >
      {/* Top accent bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      <div className="p-6">
        {/* Icon + Title */}
        <div className="flex items-start gap-4 mb-4">
          <div className={`w-12 h-12 ${service.bg} rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
            <Icon size={22} className={service.iconColor} />
          </div>
          <div>
            <h3 className="font-display font-semibold text-lg text-slate-900 leading-tight">{service.title}</h3>
            <p className="font-body text-xs text-slate-400 font-medium mt-0.5">{service.tagline}</p>
          </div>
        </div>

        {/* Description */}
        <p className="font-body text-sm text-slate-500 leading-relaxed mb-4">{service.description}</p>

        {/* ROI badge */}
        <div className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 rounded-full px-3 py-1 mb-4">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
          <span className="font-body text-xs font-semibold text-emerald-700">{service.roi}</span>
        </div>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-sm font-body font-semibold text-brand-500 hover:text-brand-600 transition-colors group/btn w-full"
        >
          <span>{expanded ? 'Hide details' : 'View offerings'}</span>
          <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <ChevronDown size={16} />
          </motion.div>
        </button>

        {/* Expanded offerings */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-4 border-t border-slate-100 mt-4 grid grid-cols-1 gap-2">
                {service.offerings.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="flex items-center gap-2.5 text-sm font-body text-slate-600"
                  >
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} shrink-0`} />
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-tag">What We Do</span>
          <h2 className="section-title mb-4">
            Full-Spectrum <span className="text-gradient">Software Services</span>
          </h2>
          <p className="font-body text-lg text-slate-500 font-light leading-relaxed">
            From ideation to enterprise deployment — every service is engineered to deliver measurable business outcomes.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary px-8 py-4"
          >
            Discuss Your Project
            <ArrowRight size={18} />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
