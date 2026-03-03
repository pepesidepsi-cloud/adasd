"use client"

import { useEffect, useRef, useCallback } from "react"

interface Star {
  x: number
  y: number
  z: number
  prevX: number
  prevY: number
  size: number
  brightness: number
}

interface ShootingStar {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  size: number
}

interface Nebula {
  x: number
  y: number
  radius: number
  color: string
  opacity: number
  phase: number
}

export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>(0)
  const starsRef = useRef<Star[]>([])
  const shootingStarsRef = useRef<ShootingStar[]>([])
  const nebulaeRef = useRef<Nebula[]>([])
  const scrollRef = useRef(0)
  const timeRef = useRef(0)

  const initStars = useCallback((width: number, height: number) => {
    const count = Math.min(Math.floor((width * height) / 2500), 600)
    starsRef.current = Array.from({ length: count }, () => {
      const x = Math.random() * width
      const y = Math.random() * height
      return {
        x,
        y,
        z: Math.random() * 3 + 0.5,
        prevX: x,
        prevY: y,
        size: Math.random() * 1.8 + 0.3,
        brightness: Math.random() * 0.6 + 0.2,
      }
    })

    nebulaeRef.current = [
      {
        x: width * 0.2,
        y: height * 0.3,
        radius: Math.min(width, height) * 0.25,
        color: "0, 200, 200",
        opacity: 0.012,
        phase: 0,
      },
      {
        x: width * 0.8,
        y: height * 0.6,
        radius: Math.min(width, height) * 0.2,
        color: "100, 180, 255",
        opacity: 0.01,
        phase: Math.PI,
      },
      {
        x: width * 0.5,
        y: height * 0.85,
        radius: Math.min(width, height) * 0.3,
        color: "0, 220, 180",
        opacity: 0.008,
        phase: Math.PI * 0.5,
      },
    ]
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d", { alpha: false })
    if (!ctx) return

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.scale(dpr, dpr)
      initStars(window.innerWidth, window.innerHeight)
    }

    const handleScroll = () => {
      scrollRef.current = window.scrollY
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    window.addEventListener("scroll", handleScroll, { passive: true })

    const animate = () => {
      timeRef.current += 0.016
      const w = window.innerWidth
      const h = window.innerHeight
      const scroll = scrollRef.current
      const time = timeRef.current

      // Clear with very dark background
      ctx.fillStyle = "rgb(7, 7, 12)"
      ctx.fillRect(0, 0, w, h)

      // Draw nebulae (subtle glowing regions)
      for (const nebula of nebulaeRef.current) {
        const pulse = Math.sin(time * 0.3 + nebula.phase) * 0.003 + nebula.opacity
        const offsetY = (scroll * 0.02) % h
        const gradient = ctx.createRadialGradient(
          nebula.x,
          ((nebula.y - offsetY * 0.5) % h + h) % h,
          0,
          nebula.x,
          ((nebula.y - offsetY * 0.5) % h + h) % h,
          nebula.radius
        )
        gradient.addColorStop(0, `rgba(${nebula.color}, ${pulse * 2})`)
        gradient.addColorStop(0.5, `rgba(${nebula.color}, ${pulse})`)
        gradient.addColorStop(1, `rgba(${nebula.color}, 0)`)
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, w, h)
      }

      // Draw stars with parallax
      for (const star of starsRef.current) {
        const parallax = star.z * 0.08
        const yOffset = (scroll * parallax) % h
        const drawY = ((star.y - yOffset) % h + h) % h

        // Twinkle
        const twinkle = Math.sin(time * (1 + star.z) + star.x * 0.1) * 0.3 + 0.7
        const alpha = star.brightness * twinkle

        // Draw star glow
        if (star.size > 1) {
          const glow = ctx.createRadialGradient(
            star.x, drawY, 0,
            star.x, drawY, star.size * 3
          )
          glow.addColorStop(0, `rgba(200, 230, 255, ${alpha * 0.15})`)
          glow.addColorStop(1, `rgba(200, 230, 255, 0)`)
          ctx.fillStyle = glow
          ctx.fillRect(star.x - star.size * 3, drawY - star.size * 3, star.size * 6, star.size * 6)
        }

        // Draw star point
        ctx.beginPath()
        ctx.arc(star.x, drawY, star.size * 0.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(220, 235, 255, ${alpha})`
        ctx.fill()
      }

      // Shooting stars
      if (Math.random() < 0.003) {
        shootingStarsRef.current.push({
          x: Math.random() * w,
          y: Math.random() * h * 0.5,
          vx: (Math.random() - 0.3) * 8,
          vy: Math.random() * 4 + 2,
          life: 0,
          maxLife: Math.random() * 40 + 30,
          size: Math.random() * 1.5 + 0.5,
        })
      }

      shootingStarsRef.current = shootingStarsRef.current.filter((s) => {
        s.x += s.vx
        s.y += s.vy
        s.life++
        const progress = s.life / s.maxLife
        const alpha = progress < 0.3 ? progress / 0.3 : 1 - (progress - 0.3) / 0.7

        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(s.x - s.vx * 6, s.y - s.vy * 6)
        ctx.strokeStyle = `rgba(200, 240, 255, ${alpha * 0.6})`
        ctx.lineWidth = s.size
        ctx.stroke()

        // Head glow
        const headGlow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 4)
        headGlow.addColorStop(0, `rgba(200, 240, 255, ${alpha * 0.3})`)
        headGlow.addColorStop(1, `rgba(200, 240, 255, 0)`)
        ctx.fillStyle = headGlow
        ctx.fillRect(s.x - s.size * 4, s.y - s.size * 4, s.size * 8, s.size * 8)

        return s.life < s.maxLife
      })

      // Subtle dust particles drifting
      ctx.fillStyle = "rgba(150, 200, 220, 0.015)"
      for (let i = 0; i < 8; i++) {
        const dx = Math.sin(time * 0.2 + i * 1.5) * w * 0.3 + w * 0.5
        const dy = ((Math.cos(time * 0.15 + i * 2) * h * 0.3 + h * 0.5) - scroll * 0.01 + h) % h
        const r = 80 + Math.sin(time + i) * 20
        ctx.beginPath()
        ctx.arc(dx, dy, r, 0, Math.PI * 2)
        ctx.fill()
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationRef.current)
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [initStars])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  )
}
