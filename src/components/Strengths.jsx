import { motion } from 'framer-motion'

const iv = (delay = 0) => ({
  initial:     { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true, margin: '-80px' },
  transition:  { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

const SKILLS = [
  {
    icon: '◈',
    name: 'Brand Identity',
    desc: 'Visual languages built to endure — from logotype to full identity systems with rigour and soul.',
  },
  {
    icon: '⬡',
    name: 'AI / ML UX',
    desc: 'Designing intelligent interfaces where human intent and model output meet without friction.',
  },
  {
    icon: '◫',
    name: 'Design Systems',
    desc: 'Component libraries and token architectures that scale across products without entropy.',
  },
  {
    icon: '◎',
    name: 'Visual Direction',
    desc: 'Art direction and creative strategy for digital products, campaigns, and editorial work.',
  },
  {
    icon: '◐',
    name: 'Motion & Interaction',
    desc: 'Purposeful animation that communicates state, hierarchy, and brand — never for decoration.',
  },
  {
    icon: '▣',
    name: 'Typography',
    desc: 'Type as structure. Setting text with intent: scale, rhythm, hierarchy, and optical precision.',
  },
]

export default function Strengths() {
  return (
    <section className="strengths" id="strengths">
      <div className="container">
        <motion.div className="strengths-head" {...iv()}>
          <p className="label" style={{ marginBottom: '1rem' }}>Capabilities</p>
          <h2 className="strengths-title">What I Bring</h2>
        </motion.div>

        <motion.div
          className="strengths-grid"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          {SKILLS.map((s, i) => (
            <motion.div key={s.name} className="sk-card" {...iv(i * 0.06)}>
              <div className="sk-icon">{s.icon}</div>
              <h3 className="sk-name">{s.name}</h3>
              <p className="sk-desc">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
