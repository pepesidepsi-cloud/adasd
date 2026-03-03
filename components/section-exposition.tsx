"use client"

import { useEffect, useState, useRef } from "react"

const fullText =
  "Світ змінився швидше, ніж ви встигли оновити софт на комп'ютері. Поки ви читаєте це речення, тисячі алгоритмів виконують роботу, на яку ваші люди витрачають тижні."

export function SectionExposition() {
  const [displayedText, setDisplayedText] = useState("")
  const [isTypingDone, setIsTypingDone] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return
    let index = 0
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1))
        index++
      } else {
        setIsTypingDone(true)
        clearInterval(interval)
      }
    }, 35)
    return () => clearInterval(interval)
  }, [isVisible])

  return (
    <section
      ref={sectionRef}
      id="exposition"
      className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* Chaotic animated lines background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <line x1="0%" y1="10%" x2="100%" y2="30%" stroke="currentColor" strokeWidth="1">
            <animate attributeName="y1" values="10%;25%;10%" dur="8s" repeatCount="indefinite" />
            <animate attributeName="y2" values="30%;15%;30%" dur="6s" repeatCount="indefinite" />
          </line>
          <line x1="20%" y1="80%" x2="80%" y2="50%" stroke="currentColor" strokeWidth="1">
            <animate attributeName="y1" values="80%;60%;80%" dur="7s" repeatCount="indefinite" />
            <animate attributeName="x2" values="80%;60%;80%" dur="9s" repeatCount="indefinite" />
          </line>
          <line x1="50%" y1="0%" x2="30%" y2="100%" stroke="currentColor" strokeWidth="0.5">
            <animate attributeName="x1" values="50%;70%;50%" dur="10s" repeatCount="indefinite" />
          </line>
          <line x1="10%" y1="50%" x2="90%" y2="70%" stroke="currentColor" strokeWidth="0.5">
            <animate attributeName="y2" values="70%;40%;70%" dur="5s" repeatCount="indefinite" />
          </line>
          <line x1="70%" y1="20%" x2="20%" y2="90%" stroke="currentColor" strokeWidth="1">
            <animate attributeName="x1" values="70%;90%;70%" dur="12s" repeatCount="indefinite" />
          </line>
          <line x1="85%" y1="5%" x2="15%" y2="95%" stroke="currentColor" strokeWidth="0.5">
            <animate attributeName="x1" values="85%;60%;85%" dur="11s" repeatCount="indefinite" />
          </line>
          <line x1="40%" y1="90%" x2="60%" y2="10%" stroke="currentColor" strokeWidth="0.5">
            <animate attributeName="y1" values="90%;70%;90%" dur="9s" repeatCount="indefinite" />
          </line>
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <p className="font-mono text-sm text-muted-foreground tracking-widest uppercase mb-8">
          {"// "}the awakening
        </p>

        <div className="min-h-[180px] md:min-h-[140px] flex items-center justify-center">
          <p className="font-mono text-lg md:text-xl lg:text-2xl leading-relaxed text-foreground/80">
            {displayedText}
            {!isTypingDone && (
              <span className="inline-block w-[2px] h-6 bg-primary ml-1 animate-blink" />
            )}
          </p>
        </div>

        <div
          className={`mt-12 transition-all duration-1000 ${
            isTypingDone ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance">
            {"Ваша компанія:"}
            <br />
            <span className="text-primary">{"Виживання"}</span>
            {" чи "}
            <span className="text-primary">{"Еволюція?"}</span>
          </h1>
        </div>

        {/* Additional context paragraph */}
        <div
          className={`mt-10 max-w-2xl mx-auto transition-all duration-1000 delay-300 ${
            isTypingDone ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-base md:text-lg text-foreground/50 leading-relaxed">
            {"За останні 18 місяців штучний інтелект пройшов шлях від наукової фантастики до корпоративного стандарту. Компанії, які інтегрували AI у свої процеси, вже скорочують витрати на 40-60% і виводять продукти на ринок у 3 рази швидше. Питання лише в тому: ви серед них?"}
          </p>
        </div>

        {/* Key numbers strip */}
        <div
          className={`mt-14 grid grid-cols-3 gap-6 max-w-xl mx-auto transition-all duration-1000 delay-500 ${
            isTypingDone ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {[
            { value: "72%", desc: "компаній вже використовують AI" },
            { value: "3x", desc: "швидше вивід продукту на ринок" },
            { value: "60%", desc: "скорочення операційних витрат" },
          ].map((item) => (
            <div key={item.desc} className="text-center">
              <div className="font-serif text-2xl md:text-3xl font-bold text-primary">{item.value}</div>
              <p className="text-xs text-muted-foreground mt-1 font-mono">{item.desc}</p>
            </div>
          ))}
        </div>

        <div
          className={`mt-16 transition-all duration-1000 delay-700 ${
            isTypingDone ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-xs font-mono uppercase tracking-widest">Скрольте</span>
            <div className="w-px h-12 bg-border relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-primary animate-[slideDown_2s_ease-in-out_infinite]" />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideDown {
          0% { transform: translateY(-100%); }
          50% { transform: translateY(0%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </section>
  )
}
