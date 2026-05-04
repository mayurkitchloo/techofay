import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2 } from 'lucide-react'

const services = [
  'AI / ML Solutions',
  'SaaS Development',
  'Web & Mobile Apps',
  'ERP / CRM Systems',
  'Automation Tools',
  'Digital Transformation',
  'Digital Marketing',
  'Other / Not Sure',
]

const contactInfo = [
  {
    icon: Mail,
    label: 'Email Us',
    value: 'hello@techofay.com',
    sub: 'We reply within 24 hours',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+91 9xxxx 9xxxx',
    sub: 'Mon–Sat, 9AM to 7PM IST',
  },
  {
    icon: MapPin,
    label: 'Head Office',
    value: 'Vadodara, Gujarat',
    sub: 'India — serving clients globally',
  },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.service) e.service = 'Please select a service'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setStatus('loading')

    // Simulated success for demo
    await new Promise(r => setTimeout(r, 1800))
    setStatus('success')
    setForm({ name: '', email: '', company: '', service: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title mb-4">
            Let's Build Something <span className="text-gradient">Great Together</span>
          </h2>
          <p className="font-body text-lg text-slate-500 font-light">
            Tell us about your project and we'll get back within one business day with a tailored proposal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">

          {/* Left — Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-5"
          >
            {contactInfo.map((info, i) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex items-start gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-brand-200 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="w-11 h-11 bg-brand-50 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-brand-500 transition-colors duration-300">
                    <Icon size={18} className="text-brand-500 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <div className="font-body text-xs font-semibold text-slate-400 uppercase tracking-widest mb-0.5">{info.label}</div>
                    <div className="font-body font-semibold text-slate-800">{info.value}</div>
                    <div className="font-body text-xs text-slate-400 mt-0.5">{info.sub}</div>
                  </div>
                </motion.div>
              )
            })}

            {/* Response time badge */}
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="font-body text-xs font-semibold text-emerald-700 uppercase tracking-widest">Currently Accepting Projects</span>
              </div>
              <p className="font-body text-sm text-emerald-700">
                Average response time is <strong>under 4 hours</strong> during business days. We'll match you with the right team lead for your project.
              </p>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 p-8"
          >
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 size={32} className="text-emerald-500" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-slate-900 mb-2">Message Received!</h3>
                <p className="font-body text-slate-500 text-sm max-w-xs">
                  Our team will review your project details and get back to you within one business day.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 btn-outline text-sm py-2.5"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label className="font-body text-xs font-semibold text-slate-500 uppercase tracking-widest block mb-1.5">
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Rajiv Mehta"
                      className={`w-full font-body text-sm px-4 py-3 rounded-xl border bg-slate-50 text-slate-800 placeholder-slate-300
                                 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-400 focus:bg-white transition-all
                                 ${errors.name ? 'border-red-300 bg-red-50' : 'border-slate-200'}`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1 font-body">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="font-body text-xs font-semibold text-slate-500 uppercase tracking-widest block mb-1.5">
                      Work Email <span className="text-accent">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="rajiv@company.com"
                      className={`w-full font-body text-sm px-4 py-3 rounded-xl border bg-slate-50 text-slate-800 placeholder-slate-300
                                 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-400 focus:bg-white transition-all
                                 ${errors.email ? 'border-red-300 bg-red-50' : 'border-slate-200'}`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1 font-body">{errors.email}</p>}
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label className="font-body text-xs font-semibold text-slate-500 uppercase tracking-widest block mb-1.5">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your company (optional)"
                    className="w-full font-body text-sm px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 placeholder-slate-300
                               focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-400 focus:bg-white transition-all"
                  />
                </div>

                {/* Service */}
                <div>
                  <label className="font-body text-xs font-semibold text-slate-500 uppercase tracking-widest block mb-1.5">
                    Service Interested In <span className="text-accent">*</span>
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className={`w-full font-body text-sm px-4 py-3 rounded-xl border bg-slate-50 text-slate-800
                               focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-400 focus:bg-white transition-all appearance-none
                               ${errors.service ? 'border-red-300 bg-red-50' : 'border-slate-200'}
                               ${!form.service ? 'text-slate-300' : 'text-slate-800'}`}
                  >
                    <option value="" disabled>Select a service...</option>
                    {services.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.service && <p className="text-red-500 text-xs mt-1 font-body">{errors.service}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="font-body text-xs font-semibold text-slate-500 uppercase tracking-widest block mb-1.5">
                    Tell Us About Your Project <span className="text-accent">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Briefly describe what you're looking to build or solve..."
                    className={`w-full font-body text-sm px-4 py-3 rounded-xl border bg-slate-50 text-slate-800 placeholder-slate-300
                               focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-400 focus:bg-white transition-all resize-none
                               ${errors.message ? 'border-red-300 bg-red-50' : 'border-slate-200'}`}
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1 font-body">{errors.message}</p>}
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
                  whileTap={{ scale: status === 'loading' ? 1 : 0.98 }}
                  className="btn-primary w-full justify-center py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </motion.button>

                <p className="font-body text-xs text-slate-400 text-center">
                  No spam. No commitments. Just a conversation about your project.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
