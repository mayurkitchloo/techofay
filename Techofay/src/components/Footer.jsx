import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-slate-900 text-slate-300"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-500 grid place-items-center text-white font-sans text-lg">T</div>
              <div>
                <p className="font-sans text-xl text-white">Techofay</p>
                <p className="text-sm text-slate-400">Global Ventures</p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              Designing the digital products, platforms, and processes that help enterprise teams move faster, smarter, and more profitably.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Company</p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>About</li>
                <li>Careers</li>
                <li>Press</li>
              </ul>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Services</p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>AI / ML</li>
                <li>SaaS Development</li>
                <li>ERP & CRM</li>
              </ul>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Legal</p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>Terms</li>
                <li>Privacy</li>
                <li>Cookies</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 text-sm text-slate-500 text-center">
          © 2026 Techofay Global Ventures. Crafted for enterprise-grade growth.
        </div>
      </div>
    </motion.footer>
  )
}
