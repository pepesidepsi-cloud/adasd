"use client"

import { useEffect, useState } from "react"

const sections = [
  { id: "exposition", label: "01" },
  { id: "conflict", label: "02" },
  { id: "climax", label: "03" },
  { id: "proof", label: "04" },
  { id: "finale", label: "05" },
]

export function ProgressBar() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? scrollTop / docHeight : 0
      setScrollProgress(progress)

      const sectionEls = sections.map((s) => document.getElementById(s.id))
      let currentIndex = 0
      for (let i = sectionEls.length - 1; i >= 0; i--) {
        const el = sectionEls[i]
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= window.innerHeight * 0.5) {
            currentIndex = i
            break
          }
        }
      }
      setActiveIndex(currentIndex)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-3">
      <div className="relative h-48 w-px bg-border overflow-hidden rounded-full">
        <div
          className="absolute top-0 left-0 w-full bg-primary transition-all duration-300 rounded-full"
          style={{ height: `${scrollProgress * 100}%` }}
        />
      </div>
      {sections.map((section, i) => (
        <button
          key={section.id}
          onClick={() => {
            document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" })
          }}
          className={`text-xs font-mono transition-all duration-300 ${
            i === activeIndex
              ? "text-primary scale-110"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {section.label}
        </button>
      ))}
    </div>
  )
}
