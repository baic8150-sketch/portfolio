import { motion } from 'framer-motion'

const iv = (delay = 0) => ({
  initial:     { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true, margin: '-80px' },
  transition:  { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

const TIMELINE = [
  { years: '2022 – Now', role: 'Senior AI Design Lead',    co: 'Frontier Studio' },
  { years: '2019 – 22',  role: 'Brand & Visual Director',  co: 'Monograph Agency' },
  { years: '2016 – 19',  role: 'Visual Designer',          co: 'Pixel & Co.' },
]

const STATS = [
  { val: '8',   sup: '+', label: 'Years Experience'     },
  { val: '120', sup: '+', label: 'Projects Delivered'   },
  { val: '40',  sup: '+', label: 'Brands Shaped'        },
  { val: '15',  sup: '+', label: 'AI Products Designed' },
]

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <motion.p className="label" style={{ marginBottom: '3rem' }} {...iv()}>
          About
        </motion.p>

        <div className="about-cols">
          {/* Portrait */}
          <motion.div className="about-portrait-wrap" {...iv(0.1)}>
            <div className="about-portrait">
              <span className="about-portrait-label">Portrait</span>
            </div>
          </motion.div>

          {/* Content */}
          <div className="about-right">
            <motion.div {...iv(0.15)}>
              <p className="about-role">Visual · Brand · AI Designer</p>
              <h2 className="about-name">Your Name Here</h2>
            </motion.div>

            <motion.p className="about-bio" {...iv(0.2)}>
              A designer who operates at the edge of brand strategy and machine intelligence.
              I believe great design is never decorative — it is the clearest form of thinking
              made visible.
            </motion.p>

            <motion.p className="about-bio" {...iv(0.22)}>
              Over eight years I've partnered with startups, studios, and Fortune 500 companies
              to shape visual languages, build scalable systems, and design AI products that feel
              intuitive rather than inevitable.
            </motion.p>

            <motion.ul className="about-contacts" {...iv(0.25)}>
              <li>baic8150@gmail.com</li>
              <li>Available for select projects</li>
              <li>Based in — [Your City]</li>
            </motion.ul>

            <div className="about-timeline">
              {TIMELINE.map((t, i) => (
                <motion.div key={t.role} className="about-timeline-item" {...iv(0.28 + i * 0.07)}>
                  <span className="about-timeline-year">{t.years}</span>
                  <div>
                    <p className="about-timeline-role">{t.role}</p>
                    <p className="about-timeline-co">{t.co}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <motion.div className="about-stats" {...iv(0.15)}>
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-value">
                {s.val}<sup>{s.sup}</sup>
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
