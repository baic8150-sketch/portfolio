import { motion } from 'framer-motion'

const iv = (delay = 0) => ({
  initial:     { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true, margin: '-80px' },
  transition:  { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

const SOCIALS = [
  { label: 'LinkedIn',  href: '#' },
  { label: 'Dribbble',  href: '#' },
  { label: 'Behance',   href: '#' },
  { label: 'Instagram', href: '#' },
]

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-bg" />
      <div className="contact-inner container">
        <motion.p className="contact-pre" {...iv()}>
          Let's Collaborate
        </motion.p>

        <motion.h2 className="contact-headline" {...iv(0.1)}>
          Got a vision?<br />
          Let's make it <em>real.</em>
        </motion.h2>

        <motion.div {...iv(0.2)}>
          <a href="mailto:baic8150@gmail.com" className="contact-email">
            baic8150@gmail.com&nbsp;→
          </a>
        </motion.div>

        <motion.div className="contact-socials" {...iv(0.25)}>
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} className="contact-social-link">
              {s.label}
            </a>
          ))}
        </motion.div>

        <motion.div className="contact-foot" {...iv(0.3)}>
          <p className="contact-foot-copy">© 2026 — All rights reserved</p>
          <p className="contact-foot-brand">Studio<em>.</em></p>
        </motion.div>
      </div>
    </section>
  )
}
