import Logo from './Logo.jsx'

const groups = {
  Product: ['Home', 'Technologies', 'Projects'],
  Company: ['About', 'Contact', 'Careers'],
  Legal: ['Privacy Policy', 'Terms of Service'],
}

const socials = [
  { name: 'GitHub', href: 'https://github.com' },
  { name: 'Twitter', href: 'https://twitter.com' },
  { name: 'LinkedIn', href: 'https://linkedin.com' },
]

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#home" className="brand">
            <Logo />
            <span className="brand-name">Dev <span className="gradient-text">Stack</span></span>
          </a>
          <p>Curated tools, technologies, and resources for developers building modern software.</p>
          <div className="socials">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer">
                {s.name}
              </a>
            ))}
          </div>
        </div>

        {Object.entries(groups).map(([title, items]) => (
          <div key={title} className="footer-col">
            <h4>{title}</h4>
            <ul>
              {items.map((i) => (
                <li key={i}>
                  <a href="#home">{i}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Dev Stack. All rights reserved.</p>
        <div>
          <a href="#home">Privacy</a>
          <a href="#home">Terms</a>
        </div>
      </div>
    </footer>
  )
}