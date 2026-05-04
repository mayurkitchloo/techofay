import { motion } from 'framer-motion'

const enterpriseClients = [
  { name: 'Adani Group', sector: 'Conglomerate', initial: 'A', color: '#1B3DE8' },
  { name: 'Welspun', sector: 'Manufacturing', initial: 'W', color: '#059669' },
  { name: 'Trident Group', sector: 'Textiles & Paper', initial: 'T', color: '#7C3AED' },
]

export default function Clients() {
  return (
    <section id="clients" style={{ backgroundColor: '#f1f5f9', position: 'relative' }} className="py-24 overflow-hidden">
      {/* Top fade from white */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '80px',
        background: 'linear-gradient(to bottom, #ffffff, transparent)',
        pointerEvents: 'none', zIndex: 10,
      }} />
      {/* Bottom fade to white */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '80px',
        background: 'linear-gradient(to top, #ffffff, transparent)',
        pointerEvents: 'none', zIndex: 10,
      }} />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="section-tag">Our Clients</span>
          <h2 className="section-title mb-4">
            Trusted by <span className="text-gradient">Industry Leaders</span>
          </h2>
          <p className="font-body text-lg text-slate-500 font-light">
            From ambitious startups to Fortune-500 enterprises — 2,700+ businesses run on software we built.
          </p>
        </motion.div>

        {/* Label */}
        <p className="text-center font-body text-xs text-slate-500 font-bold tracking-widest uppercase mb-8">
          Enterprise Partnerships — SAP & ERP Solutions
        </p>

        {/* Client Cards */}
        <div className="flex flex-wrap justify-center gap-6 mb-10">
          {enterpriseClients.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              whileHover={{ y: -6 }}
              style={{
                backgroundColor: '#ffffff',
                border: '2px solid #e2e8f0',
                borderRadius: '16px',
                padding: '24px 32px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                cursor: 'default',
                minWidth: '240px',
              }}
            >
              {/* Coloured initial icon */}
              <div style={{
                width: '52px',
                height: '52px',
                backgroundColor: client.color,
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: `0 6px 16px ${client.color}55`,
              }}>
                <span style={{
                  color: '#ffffff',
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: '700',
                  fontSize: '22px',
                  lineHeight: 1,
                }}>
                  {client.initial}
                </span>
              </div>

              {/* Name + sector */}
              <div>
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: '600',
                  fontSize: '18px',
                  color: '#0f172a',
                  marginBottom: '4px',
                }}>
                  {client.name}
                </div>
                <div style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: client.color,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>
                  {client.sector}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 2700+ note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{ color: '#64748b', textAlign: 'center', fontSize: '14px', fontFamily: 'Outfit, sans-serif' }}
        >
          Along with <strong style={{ color: '#1e293b' }}>2,700+ businesses</strong> served across web marketing, digital solutions, and more.
        </motion.p>

      </div>
    </section>
  )
}