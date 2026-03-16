'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isTop, setIsTop] = useState(true)
  const [isLight, setIsLight] = useState(false)
  const pathname = usePathname()

  // Fecha o menu mobile ao navegar
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // Nav transparente no topo da página
  useEffect(() => {
    function updateNavTop() {
      setIsTop(window.scrollY < 60)
    }
    updateNavTop()
    window.addEventListener('scroll', updateNavTop, { passive: true })
    return () => window.removeEventListener('scroll', updateNavTop)
  }, [pathname])

  // Adapta tema do nav conforme a seção visível
  useEffect(() => {
    const sections = document.querySelectorAll('section[data-theme]')
    if (!sections.length) return

    const themeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsLight(entry.target.dataset.theme === 'light')
          }
        })
      },
      { threshold: 0, rootMargin: '-50% 0px -50% 0px' }
    )
    sections.forEach((s) => themeObserver.observe(s))
    return () => themeObserver.disconnect()
  }, [pathname])

  const navClass = ['nav', isTop ? 'nav--top' : '', isLight ? 'nav--light' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <nav className={navClass} id="nav">
      <div className="nav__inner container">
        <Link href="/" className="nav__logo">
          <Image
            className="logo-light"
            src="/logo-dumah-branco.svg"
            alt="Dumah Tech"
            width={120}
            height={26}
            style={{ height: '26px', width: 'auto' }}
          />
          <Image
            className="logo-dark"
            src="/logo-dumah-azul.svg"
            alt="Dumah Tech"
            width={120}
            height={26}
            style={{ height: '26px', width: 'auto' }}
          />
        </Link>
        <ul className="nav__links">
          <li><a href="/#metodo">Método</a></li>
          <li><a href="/#servicos">Serviços</a></li>
          <li><a href="/#quem-somos">Sobre</a></li>
          <li><a href="/#faq">FAQ</a></li>
        </ul>
        <a href="/#cta" className="btn nav__cta">Diagnóstico →</a>
        <button
          className="nav__burger"
          aria-label="Menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
      <div className={`nav__mobile${mobileOpen ? ' open' : ''}`}>
        <ul>
          <li><a href="/#metodo" className="ml" onClick={() => setMobileOpen(false)}>Método</a></li>
          <li><a href="/#servicos" className="ml" onClick={() => setMobileOpen(false)}>Serviços</a></li>
          <li><a href="/#quem-somos" className="ml" onClick={() => setMobileOpen(false)}>Sobre</a></li>
          <li><a href="/#faq" className="ml" onClick={() => setMobileOpen(false)}>FAQ</a></li>
          <li>
            <a href="/#cta" className="ml cta-mobile" onClick={() => setMobileOpen(false)}>
              Diagnóstico gratuito →
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}