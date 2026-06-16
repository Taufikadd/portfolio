import ThemeToggle from './ThemeToggle'

export default function Nav() {
  return (
    <nav>
      <a href="#hero" className="nav-logo">Protofolio</a>
      <ul className="nav-links">
        <li><a href="#work">Work</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#blog">Blog</a></li>
        <li><a href="#contact" className="nav-cta">Get in touch</a></li>
        <li><ThemeToggle /></li>
      </ul>
    </nav>
  )
}
