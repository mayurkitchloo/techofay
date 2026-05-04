import { useEffect, useRef, useState } from 'react'
import { motion, useAnimationControls } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Rajiv Mehta',
    role: 'CTO, FinStack Pro',
    company: 'FinStack Pro',
    initial: 'R',
    color: 'bg-blue-600',
    rating: 5,
    text: 'Techofay completely transformed our backend infrastructure. What used to take our team weeks now runs automatically. The AI integration alone saved us 40 hours a week.',
  },
  {
    name: 'Sneha Kulkarni',
    role: 'Head of Operations, OmniRetail',
    company: 'OmniRetail',
    initial: 'S',
    color: 'bg-emerald-500',
    rating: 5,
    text: 'Their ERP implementation was seamless. We went from 4 disconnected tools to one unified system in under 3 months. Our ops team productivity doubled overnight.',
  },
  {
    name: 'Arjun Sharma',
    role: 'Founder, MediPulse',
    company: 'MediPulse',
    initial: 'A',
    color: 'bg-violet-500',
    rating: 5,
    text: 'We were skeptical about outsourcing our core product, but Techofay delivered beyond expectations. Clean code, great communication, and they genuinely understood our users.',
  },
  {
    name: 'Priya Nair',
    role: 'VP Marketing, BrandReach',
    company: 'BrandReach',
    initial: 'P',
    color: 'bg-pink-500',
    rating: 5,
    text: 'The digital marketing strategy they built for us generated a 4× return in the first quarter. Their team thinks like business owners, not just marketers.',
  },
  {
    name: 'Karan Bhatia',
    role: 'Director, AgroSmart',
    company: 'AgroSmart',
    initial: 'K',
    color: 'bg-orange-500',
    rating: 5,
    text: 'Techofay built our entire mobile platform in Flutter — iOS and Android simultaneously. The app has 50,000+ active users and has never had a major outage.',
  },
  {
    name: 'Divya Reddy',
    role: 'CEO, EduCore',
    company: 'EduCore',
    initial: 'D',
    color: 'bg-cyan-500',
    rating: 5,
    text: 'From concept to launch in 11 weeks. The SaaS platform they built handles thousands of concurrent users without breaking a sweat. Exceptional engineering team.',
  },
  {
    name: 'Amit Joshi',
    role: 'GM IT, RealtyPlus',
    company: 'RealtyPlus',
    initial: 'A',
    color: 'bg-teal-500',
    rating: 5,
    text: 'Their automation tools cut our document processing time by 70%. The RPA bots they built work 24/7 and have essentially eliminated manual data entry for us.',
  },
  {
    name: 'Neha Gupta',
    role: 'Product Head, CloudBridge',
    company: 'CloudBridge',
    initial: 'N',
    color: 'bg-indigo-500',
    rating: 5,
    text: 'Techofay\'s cloud migration roadmap was thorough and risk-free. We moved 12 years of legacy infrastructure to AWS in phases with zero downtime. Truly impressive.',
  },
]

function TestimonialCard({ testimonial }) {
  return (
    <div className="shrink-0 w-[360px] bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mx-3 flex flex-col gap-4">
      {/* Quote icon */}
      <div className="w-8 h-8 bg-brand-50 rounded-lg flex items-center justify-center">
        <Quote size={14} className="text-brand-500" />
      </div>

      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
        ))}
      </div>

      {/* Text */}
      <p className="font-body text-sm text-slate-600 leading-relaxed flex-1">
        "{testimonial.text}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
        <div className={`w-10 h-10 ${testimonial.color} rounded-full flex items-center justify-center shrink-0`}>
          <span className="font-display font-bold text-white text-sm">{testimonial.initial}</span>
        </div>
        <div>
          <div className="font-body font-semibold text-slate-900 text-sm">{testimonial.name}</div>
          <div className="font-body text-xs text-slate-400">{testimonial.role}</div>
        </div>
      </div>
    </div>
  )
}

function InfiniteCarousel({ items, direction = 1, speed = 40 }) {
  // Triple the items to ensure seamless looping
  const tripled = [...items, ...items, ...items]
  const cardWidth = 360 + 24 // card width + mx-3 * 2
  const totalWidth = items.length * cardWidth

  return (
    <div className="overflow-hidden relative">
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

      <motion.div
        animate={{
          x: direction > 0
            ? [-totalWidth, 0]
            : [0, -totalWidth],
        }}
        transition={{
          repeat: Infinity,
          duration: speed,
          ease: 'linear',
        }}
        className="flex"
      >
        {tripled.map((item, i) => (
          <TestimonialCard key={i} testimonial={item} />
        ))}
      </motion.div>
    </div>
  )
}

export default function Testimonials() {
  const row1 = testimonials.slice(0, 4)
  const row2 = testimonials.slice(4, 8)

  return (
    <section id="testimonials" className="relative py-24 bg-slate-50 overflow-hidden">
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
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="section-tag">Client Stories</span>
          <h2 className="section-title mb-4">
            Trusted by Teams That <span className="text-gradient">Mean Business</span>
          </h2>
          <p className="font-body text-lg text-slate-500 font-light">
            Don't take our word for it — here's what our clients say after working with us.
          </p>
        </motion.div>
      </div>

      {/* Row 1 — left to right */}
      <div className="mb-4">
        <InfiniteCarousel items={row1} direction={1} speed={45} />
      </div>

      {/* Row 2 — right to left */}
      <div>
        <InfiniteCarousel items={row2} direction={-1} speed={38} />
      </div>

      {/* Bottom CTA */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="font-body text-slate-400 text-sm mb-4">
            Join 2,700+ businesses already growing with Techofay
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary px-8 py-4"
          >
            Start Your Journey
          </button>
        </motion.div>
      </div>
    </section>
  )
}