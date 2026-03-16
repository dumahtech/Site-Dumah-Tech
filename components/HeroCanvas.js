'use client'

import { useEffect, useRef } from 'react'

export default function HeroCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const SPACING = 48
    const RADIUS = 170
    const PUSH = 22
    const LERP = 0.1

    let W, H, cols, rows, dots = []
    const mouse = { x: -9999, y: -9999 }
    let animId

    function resize() {
      W = canvas.width = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
      buildGrid()
    }

    function buildGrid() {
      dots = []
      cols = Math.ceil(W / SPACING) + 2
      rows = Math.ceil(H / SPACING) + 2
      const ox = (W - (cols - 1) * SPACING) / 2
      const oy = (H - (rows - 1) * SPACING) / 2
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({
            x0: ox + c * SPACING,
            y0: oy + r * SPACING,
            x: ox + c * SPACING,
            y: oy + r * SPACING,
            col: c,
            row: r,
          })
        }
      }
    }

    function update() {
      dots.forEach((d) => {
        const dx = d.x0 - mouse.x
        const dy = d.y0 - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        let tx = d.x0,
          ty = d.y0
        if (dist < RADIUS && dist > 0) {
          const force = (1 - dist / RADIUS) * PUSH
          tx = d.x0 + (dx / dist) * force
          ty = d.y0 + (dy / dist) * force
        }
        d.x += (tx - d.x) * LERP
        d.y += (ty - d.y) * LERP
      })
    }

    function draw() {
      ctx.clearRect(0, 0, W, H)

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols - 1; c++) {
          const a = dots[r * cols + c]
          const b = dots[r * cols + c + 1]
          const mx = (a.x + b.x) / 2,
            my = (a.y + b.y) / 2
          const md = Math.sqrt((mx - mouse.x) ** 2 + (my - mouse.y) ** 2)
          const bright = md < RADIUS ? 0.05 + (1 - md / RADIUS) * 0.18 : 0.05
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(130,160,255,${bright})`
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
      }

      for (let r = 0; r < rows - 1; r++) {
        for (let c = 0; c < cols; c++) {
          const a = dots[r * cols + c]
          const b = dots[(r + 1) * cols + c]
          const mx = (a.x + b.x) / 2,
            my = (a.y + b.y) / 2
          const md = Math.sqrt((mx - mouse.x) ** 2 + (my - mouse.y) ** 2)
          const bright = md < RADIUS ? 0.05 + (1 - md / RADIUS) * 0.18 : 0.05
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(130,160,255,${bright})`
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
      }

      dots.forEach((d) => {
        const dist = Math.sqrt((d.x0 - mouse.x) ** 2 + (d.y0 - mouse.y) ** 2)
        const al = dist < RADIUS ? 0.12 + (1 - dist / RADIUS) * 0.4 : 0.12
        const rr = dist < RADIUS ? 1 + (1 - dist / RADIUS) * 1.2 : 1
        ctx.beginPath()
        ctx.arc(d.x, d.y, rr, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(150,175,255,${al})`
        ctx.fill()
      })
    }

    function loop() {
      update()
      draw()
      animId = requestAnimationFrame(loop)
    }

    const hero = canvas.closest('.hero')
    function onMouseMove(e) {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    function onMouseLeave() {
      mouse.x = -9999
      mouse.y = -9999
    }

    if (hero) {
      hero.addEventListener('mousemove', onMouseMove)
      hero.addEventListener('mouseleave', onMouseLeave)
    }

    window.addEventListener('resize', resize)
    resize()
    loop()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      if (hero) {
        hero.removeEventListener('mousemove', onMouseMove)
        hero.removeEventListener('mouseleave', onMouseLeave)
      }
    }
  }, [])

  return <canvas ref={canvasRef} id="heroCanvas" className="hero__canvas" />
}
