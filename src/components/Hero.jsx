export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1>
            Build Your Ideal <span className="gradient-text">Development Stack</span>
          </h1>
          <p>
            Explore frontend, backend, database, and tooling options, compare them side by side, and
            put together the stack that fits your next project.
          </p>
          <div className="hero-buttons">
            <a href="#technologies" className="btn btn-primary">
              Explore Technologies
            </a>
            <a href="#about" className="btn btn-outline">
              Learn More
            </a>
          </div>
        </div>
        <div className="hero-image">
          <img src="/thumb.png" alt="Layered 3D illustration of a development stack" />
        </div>
      </div>
    </section>
  )
}