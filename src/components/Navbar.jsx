import { useState } from 'react'
import Logo from './Logo.jsx'

const links = ['Home', 'Technologies', 'Projects', 'About', 'Contact']
const hrefFor = (l) => (l === 'Home' ? '#home' : l === 'Contact' ? '#contact' : `#${l.toLowerCase()}`)

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <nav className="container nav-inner" aria-label="Main navigation">
        <button
          className="hamburger"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <a href="#home" className="brand">
          <Logo />
          <span className="brand-name">Dev <span className="gradient-text">Stack</span></span>
        </a>

        <ul className="nav-links">
          {links.map((l) => (
            <li key={l}>
              <a href={hrefFor(l)} className={l === 'Home' ? 'active' : ''}>{l}</a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button className="btn-text">Sign In</button>
          <button className="btn btn-primary btn-pill">Sign Up</button>
        </div>
      </nav>

      {open && (
        <ul className="mobile-menu container">
          {links.map((l) => (
            <li key={l}>
              <a href={hrefFor(l)} onClick={() => setOpen(false)}>
                {l}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}