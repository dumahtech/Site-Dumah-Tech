'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function HeroHub() {
  useEffect(() => {
    const nodes = document.querySelectorAll('.hub__node[data-line]')
    if (!nodes.length) return

    const handlers = []
    nodes.forEach((node) => {
      const lineId = node.dataset.line

      function onEnter() {
        node.classList.add('is-active')
        const crisp = document.getElementById(lineId)
        if (crisp) crisp.classList.add('is-active')
        const glow = document.querySelector(`.hl-glow[data-pair="${lineId}"]`)
        if (glow) glow.classList.add('is-active')
      }
      function onLeave() {
        node.classList.remove('is-active')
        const crisp = document.getElementById(lineId)
        if (crisp) crisp.classList.remove('is-active')
        const glow = document.querySelector(`.hl-glow[data-pair="${lineId}"]`)
        if (glow) glow.classList.remove('is-active')
      }
      node.addEventListener('mouseenter', onEnter)
      node.addEventListener('mouseleave', onLeave)
      handlers.push({ node, onEnter, onLeave })
    })

    return () => {
      handlers.forEach(({ node, onEnter, onLeave }) => {
        node.removeEventListener('mouseenter', onEnter)
        node.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  return (
    <div className="hero__hub reveal">
      <div className="hub__canvas">
        <svg
          className="hub__lines"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1060 480"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <filter id="lg" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="dg" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="centerFade" cx="50%" cy="50%" r="50%">
              <stop offset="40%" stopColor="#090c1c" stopOpacity="1" />
              <stop offset="100%" stopColor="#090c1c" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path className="hl hl-glow" data-pair="pl1" d="M80,80  C195,62  330,188 445,220 C492,232 515,237 530,240" style={{ animationDelay: '.05s' }} />
          <path className="hl hl-glow" data-pair="pl2" d="M80,185 C205,175 350,218 448,230 C491,236 513,239 530,240" style={{ animationDelay: '.2s' }} />
          <path className="hl hl-glow" data-pair="pl3" d="M80,295 C205,308 350,264 448,251 C491,244 513,241 530,240" style={{ animationDelay: '.35s' }} />
          <path className="hl hl-glow" data-pair="pl4" d="M80,395 C195,412 330,294 445,261 C492,249 515,243 530,240" style={{ animationDelay: '.5s' }} />
          <path className="hl hl-glow" data-pair="pr1" d="M980,80  C865,62  730,188 615,220 C568,232 545,237 530,240" style={{ animationDelay: '.1s' }} />
          <path className="hl hl-glow" data-pair="pr2" d="M980,185 C855,175 710,218 612,230 C569,236 547,239 530,240" style={{ animationDelay: '.25s' }} />
          <path className="hl hl-glow" data-pair="pr3" d="M980,295 C855,308 710,264 612,251 C569,244 547,241 530,240" style={{ animationDelay: '.4s' }} />
          <path className="hl hl-glow" data-pair="pr4" d="M980,395 C865,412 730,294 615,261 C568,249 545,243 530,240" style={{ animationDelay: '.55s' }} />
          <path id="pl1" className="hl hl-crisp" d="M80,80  C195,62  330,188 445,220 C492,232 515,237 530,240" style={{ animationDelay: '.05s' }} />
          <path id="pl2" className="hl hl-crisp" d="M80,185 C205,175 350,218 448,230 C491,236 513,239 530,240" style={{ animationDelay: '.2s' }} />
          <path id="pl3" className="hl hl-crisp" d="M80,295 C205,308 350,264 448,251 C491,244 513,241 530,240" style={{ animationDelay: '.35s' }} />
          <path id="pl4" className="hl hl-crisp" d="M80,395 C195,412 330,294 445,261 C492,249 515,243 530,240" style={{ animationDelay: '.5s' }} />
          <path id="pr1" className="hl hl-crisp" d="M980,80  C865,62  730,188 615,220 C568,232 545,237 530,240" style={{ animationDelay: '.1s' }} />
          <path id="pr2" className="hl hl-crisp" d="M980,185 C855,175 710,218 612,230 C569,236 547,239 530,240" style={{ animationDelay: '.25s' }} />
          <path id="pr3" className="hl hl-crisp" d="M980,295 C855,308 710,264 612,251 C569,244 547,241 530,240" style={{ animationDelay: '.4s' }} />
          <path id="pr4" className="hl hl-crisp" d="M980,395 C865,412 730,294 615,261 C568,249 545,243 530,240" style={{ animationDelay: '.55s' }} />
          <circle className="hub__dot" r="3" filter="url(#dg)"><animateMotion dur="2.8s" repeatCount="indefinite" begin="1.1s"><mpath href="#pl1" /></animateMotion></circle>
          <circle className="hub__dot" r="3" filter="url(#dg)"><animateMotion dur="2.8s" repeatCount="indefinite" begin="1.9s"><mpath href="#pl2" /></animateMotion></circle>
          <circle className="hub__dot" r="3" filter="url(#dg)"><animateMotion dur="2.8s" repeatCount="indefinite" begin="1.5s"><mpath href="#pl3" /></animateMotion></circle>
          <circle className="hub__dot" r="3" filter="url(#dg)"><animateMotion dur="2.8s" repeatCount="indefinite" begin="2.2s"><mpath href="#pl4" /></animateMotion></circle>
          <circle className="hub__dot" r="3" filter="url(#dg)"><animateMotion dur="2.8s" repeatCount="indefinite" begin="1.2s"><mpath href="#pr1" /></animateMotion></circle>
          <circle className="hub__dot" r="3" filter="url(#dg)"><animateMotion dur="2.8s" repeatCount="indefinite" begin="2.0s"><mpath href="#pr2" /></animateMotion></circle>
          <circle className="hub__dot" r="3" filter="url(#dg)"><animateMotion dur="2.8s" repeatCount="indefinite" begin="1.6s"><mpath href="#pr3" /></animateMotion></circle>
          <circle className="hub__dot" r="3" filter="url(#dg)"><animateMotion dur="2.8s" repeatCount="indefinite" begin="2.4s"><mpath href="#pr4" /></animateMotion></circle>
          <circle cx="530" cy="240" r="82" fill="url(#centerFade)" />
        </svg>

        <Link href="/servicos/redes-sociais" className="hub__node" data-line="pl1" style={{ left: '7.55%', top: '16.7%' }}>
          <div className="hub__icon"><i className="fa-solid fa-share-nodes"></i></div>
        </Link>
        <Link href="/servicos/trafego-pago" className="hub__node" data-line="pl2" style={{ left: '7.55%', top: '38.5%' }}>
          <div className="hub__icon"><i className="fa-solid fa-chart-line"></i></div>
        </Link>
        <Link href="/servicos/automacoes-ia" className="hub__node" data-line="pl3" style={{ left: '7.55%', top: '61.5%' }}>
          <div className="hub__icon"><i className="fa-solid fa-robot"></i></div>
        </Link>
        <Link href="/servicos/crm" className="hub__node" data-line="pl4" style={{ left: '7.55%', top: '82.3%' }}>
          <div className="hub__icon"><i className="fa-solid fa-users-gear"></i></div>
        </Link>

        <div className="hub__center">
          <Image src="/assets/icone-dumah-pagina-inicial.png" alt="Dumah Tech" width={140} height={140} />
        </div>

        <Link href="/servicos/branding" className="hub__node" data-line="pr1" style={{ left: '92.45%', top: '16.7%' }}>
          <div className="hub__icon"><i className="fa-solid fa-palette"></i></div>
        </Link>
        <Link href="/servicos/criacao-sites" className="hub__node" data-line="pr2" style={{ left: '92.45%', top: '38.5%' }}>
          <div className="hub__icon"><i className="fa-solid fa-laptop-code"></i></div>
        </Link>
        <Link href="/servicos/vendas" className="hub__node" data-line="pr3" style={{ left: '92.45%', top: '61.5%' }}>
          <div className="hub__icon"><i className="fa-solid fa-handshake"></i></div>
        </Link>
        <Link href="/servicos/audiovisual" className="hub__node" data-line="pr4" style={{ left: '92.45%', top: '82.3%' }}>
          <div className="hub__icon"><i className="fa-solid fa-video"></i></div>
        </Link>
      </div>
    </div>
  )
}
