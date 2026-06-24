import './App.css'

const features = [
  {
    icon: '⚡',
    title: 'Fast by default',
    desc: 'Optimized for performance from day one. No bloat, no unnecessary overhead.',
  },
  {
    icon: '◻',
    title: 'Minimal footprint',
    desc: 'Clean, focused design. Only what matters — nothing that gets in the way.',
  },
  {
    icon: '↗',
    title: 'Built to scale',
    desc: 'Start simple and grow without rearchitecting. The foundation holds.',
  },
]

export default function App() {
  return (
    <>
      <nav className="nav">
        <span className="nav-logo">Studio</span>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="#contact" className="nav-cta">Get started</a>
      </nav>

      <section className="hero">
        <span className="hero-badge">Now available</span>
        <h1>Design without distraction</h1>
        <p>
          A minimal foundation for ideas that deserve space to breathe.
          Simple tools, clean defaults, nothing extra.
        </p>
        <div className="hero-actions">
          <a href="#features" className="btn-primary">Explore features</a>
          <a href="#contact" className="btn-secondary">Get in touch</a>
        </div>
      </section>

      <section className="features" id="features">
        <div className="features-inner">
          <h2>Everything you need</h2>
          <div className="features-grid">
            {features.map((f) => (
              <div className="feature" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer" id="contact">
        <span>© 2026 Studio</span>
        <div className="footer-links">
          <a href="#">Twitter</a>
          <a href="#">GitHub</a>
          <a href="#">Email</a>
        </div>
      </footer>
    </>
  )
}
