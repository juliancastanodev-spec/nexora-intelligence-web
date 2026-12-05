'use client'
import { useEffect, useState } from 'react'

// Navbar mínima: logo + botón "Hablemos". Todo el contenido está en la home.
export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nexora-nav${scrolled ? ' scrolled' : ''}`}>
      <a href="/" className="nav-logo">
        NEXORA<span>_</span>Intelligence
      </a>

      <ul className="nav-links nav-links-solo">
        <li><a href="/#contacto" className="nav-cta">HABLEMOS →</a></li>
      </ul>
    </nav>
  )
}
