import './App.css'
import clariaLogo from './assets/claria_logo.svg'

const features = [
  {
    icon: '⚡',
    title: 'Mejora de procesos operacionales',
    desc: 'Diseño, revisión y optimización de procesos internos para reducir tiempos, ordenar flujos de trabajo y mejorar la eficiencia operativa. Simplificación de tareas y creación de procesos más claros, medibles y escalables.',
  },
  {
    icon: '◻',
    title: 'Automatización y herramientas digitales',
    desc: 'Implementación de soluciones simples y prácticas para automatizar tareas repetitivas, conectar información entre plataformas y reducir trabajo manual. Uso de herramientas como planillas avanzadas, formularios, dashboards, integraciones y flujos automatizados.',
  },
  {
    icon: '↗',
    title: 'Análisis de datos y gestión de proyectos',
    desc: 'Transformación de datos operacionales y financieros en información útil para la toma de decisiones. Apoyo en la planificación, seguimiento y ejecución de proyectos, con foco en reportería, indicadores de gestión, control de avances y mejora continua.',
  },
]

export default function App() {
  return (
    <>
      <nav className="nav">
        <a href="/" className="nav-logo-link">
          <img src={clariaLogo} alt="Claria" className="nav-logo-img" />
        </a>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="https://calendly.com/claria_cl/30min" target="_blank" rel="noopener noreferrer" className="nav-cta">Agenda videollamada</a>
      </nav>

      <section className="hero">
        <span className="hero-badge">Now available</span>
        <h1>Con lo mismo de antes, ahora mas</h1>
        <p>
          A minimal foundation for ideas that deserve space to breathe.
          Simple tools, clean defaults, nothing extra.
        </p>
        <div className="hero-actions">
          <a href="#features" className="btn-primary">Qué ofrecemos</a>
          <a href="#contact" className="btn-secondary">Get in touch</a>
        </div>
      </section>

      <section className="features" id="features">
        <div className="features-inner">
          <h2>Todo lo que tu proyecto necesita</h2>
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
