import { motion } from 'framer-motion'

const iv = (delay = 0) => ({
  initial:     { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true, margin: '-80px' },
  transition:  { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

const PROJECTS = [
  {
    id: '01',
    slug: 'meridian',
    title: 'Meridian',
    category: 'Brand Identity',
    tags: ['Identity', 'Typography', 'Brand Guidelines'],
    img: 'img-meridian',
  },
  {
    id: '02',
    slug: 'luminary',
    title: 'Luminary',
    category: 'AI Product Design',
    tags: ['UX Design', 'AI Interface', 'Prototyping'],
    img: 'img-luminary',
  },
  {
    id: '03',
    slug: 'stratum',
    title: 'Stratum',
    category: 'Design System',
    tags: ['Components', 'Tokens', 'Figma'],
    img: 'img-stratum',
  },
  {
    id: '04',
    slug: 'axiom',
    title: 'Axiom',
    category: 'Visual Campaign',
    tags: ['Art Direction', 'Motion', 'Editorial'],
    img: 'img-axiom',
  },
]

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="container">
        <motion.div className="work-head" {...iv()}>
          <h2 className="work-title">Featured Work</h2>
          <a href="#" className="work-all">View all projects</a>
        </motion.div>

        <motion.div className="work-grid" {...iv(0.1)}>
          {PROJECTS.map((p) => (
            <article key={p.id} className="work-card">
              <div className="work-card-media">
                <div className={`work-card-img ${p.img}`} />
                <div className="work-card-overlay">
                  <h3 className="work-card-title">{p.title}</h3>
                  <div className="work-card-tags">
                    {p.tags.map((t) => (
                      <span key={t} className="work-card-tag">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="work-card-foot">
                <span className="work-card-idx">{p.id}</span>
                <span className="work-card-cat">{p.category}</span>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
