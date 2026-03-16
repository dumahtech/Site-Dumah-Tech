'use client'

import { useEffect, useRef } from 'react'

export default function RevealWrapper({ children }) {
  const ref = useRef(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return

    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = parseInt(entry.target.dataset.delay || 0)
            setTimeout(() => entry.target.classList.add('visible'), delay)
            revealObserver.unobserve(entry.target)
          }
        }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    const elements = container.querySelectorAll('.reveal')
    elements.forEach((el) => {
      const siblings = [
        ...(el.parentElement?.querySelectorAll(':scope > .reveal') || []),
      ]
      const idx = siblings.indexOf(el)
      if (idx > 0) el.dataset.delay = idx * 90
      revealObserver.observe(el)
    })

    return () => revealObserver.disconnect()
  }, [])

  return <div ref={ref}>{children}</div>
}
