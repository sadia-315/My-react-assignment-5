import { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TechCard from './components/TechCard.jsx'
import YourStack from './components/YourStack.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [technologies, setTechnologies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [stack, setStack] = useState([])

  // Load technology data from the JSON file (not hardcoded in the component)
  useEffect(() => {
    fetch('/data/technologies.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load technologies')
        return res.json()
      })
      .then((data) => setTechnologies(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const handleAdd = (tech) => {
    if (stack.some((item) => item.id === tech.id)) {
      toast.warning(`${tech.name} is already in your stack!`)
      return
    }
    setStack((prev) => [...prev, tech])
    toast.success(`${tech.name} added to your stack`)
  }

  const handleRemove = (id) => {
    const tech = stack.find((item) => item.id === id)
    setStack((prev) => prev.filter((item) => item.id !== id))
    if (tech) toast.info(`${tech.name} removed from your stack`)
  }

  const handleRemoveAll = () => {
    setStack([])
    toast.error('Your stack has been cleared')
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section id="technologies" className="container section">
          <div className="section-head">
            <h2>
              Explore the <span className="gradient-text">Technologies</span>
            </h2>
            <p>Pick one technology per category to build your ideal stack.</p>
          </div>

          <div className="tech-layout">
            <div>
              {loading && (
                <div className="state-box" role="status">
                  <span className="spinner" aria-hidden="true" />
                  <p>Loading technologies…</p>
                </div>
              )}
              {error && <div className="state-box error">⚠️ {error}</div>}
              {!loading && !error && (
                <div className="tech-grid">
                  {technologies.map((tech) => (
                    <TechCard
                      key={tech.id}
                      tech={tech}
                      added={stack.some((item) => item.id === tech.id)}
                      onAdd={handleAdd}
                    />
                  ))}
                </div>
              )}
            </div>
            <YourStack stack={stack} onRemove={handleRemove} onRemoveAll={handleRemoveAll} />
          </div>
        </section>

        <section id="projects" className="container section info-section">
          <h2>
            Build real <span className="gradient-text">Projects</span>
          </h2>
          <p>
            Once your stack is ready, put it to work: a portfolio, a REST API, a full-stack dashboard.
            Every great developer learns by shipping.
          </p>
        </section>

        <section id="about" className="container section info-section">
          <h2>
            About <span className="gradient-text">Dev Stack</span>
          </h2>
          <p>
            Dev Stack helps beginners and working developers compare modern technologies, understand
            their difficulty, and assemble a stack that fits their goals.
          </p>
        </section>
      </main>
      <Footer />
      <ToastContainer position="top-right" autoClose={2500} theme="colored" />
    </>
  )
}