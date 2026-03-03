"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"

const steps = [
  { num: "01", text: "Безкоштовна консультація: розповідаєте про ваш бізнес за 30 хвилин" },
  { num: "02", text: "Персональний аудит: ми аналізуємо ваші процеси і знаходимо точки росту" },
  { num: "03", text: "План трансформації: отримуєте чіткий roadmap з термінами та метриками" },
  { num: "04", text: "Впровадження: навчаємо команду і інтегруємо AI у ваші робочі процеси" },
]

export function SectionFinale() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isVisible = useInView(sectionRef, 0.2)

  return (
    <section
      ref={sectionRef}
      id="finale"
      className="relative z-10 min-h-screen flex items-center justify-center px-6 md:px-16 lg:px-24 py-24 lg:py-32"
    >
      {/* Perfect grid background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.08]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)
            `,
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        <div className="text-center mb-20">
          <p
            className={`font-mono text-xs uppercase tracking-widest text-primary mb-8 transition-all duration-1000 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {"// Фінал"}
          </p>

          <h2
            className={`font-serif text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {"Ваша історія трансформації починається з "}
            <span className="text-primary">{"одного кроку"}</span>
          </h2>

          <p
            className={`text-lg md:text-xl text-foreground/70 leading-relaxed mb-4 max-w-2xl mx-auto transition-all duration-1000 delay-400 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {"Ви готові побачити, на що здатна ваша команда насправді? Ми покажемо вам конкретні можливості для вашого бізнесу -- безкоштовно і без зобов'язань."}
          </p>

          <p
            className={`text-base text-foreground/40 leading-relaxed mb-12 max-w-xl mx-auto transition-all duration-1000 delay-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {"Кожен день зволікання -- це день, коли ваші конкуренти навчаються працювати ефективніше. Не чекайте, поки AI стане нормою. Станьте тим, хто задає стандарти."}
          </p>
        </div>

        {/* Steps to start */}
        <div
          className={`mb-16 transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-8 text-center">
            {"Як це починається"}
          </p>
          <div className="grid md:grid-cols-4 gap-4">
            {steps.map((s, i) => (
              <div
                key={s.num}
                className={`text-center p-5 border border-border/50 rounded-lg bg-secondary/20 transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${600 + i * 150}ms` }}
              >
                <span className="font-mono text-2xl font-bold text-primary/40 block mb-2">{s.num}</span>
                <p className="text-sm text-foreground/60 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          className={`text-center transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <button className="group relative inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-5 rounded-lg font-semibold text-lg hover:brightness-110 transition-all duration-300">
            <span>{"Замовити персональний аудит процесів"}</span>
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          <p className="mt-4 text-xs text-muted-foreground">
            {"Безкоштовна 30-хвилинна консультація. Без зобов'язань."}
          </p>
        </div>

        {/* Trust signals */}
        <div
          className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center transition-all duration-1000 delay-900 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {[
            { value: "50+", label: "Компаній трансформовано" },
            { value: "200+", label: "Фахівців навчено" },
            { value: "4.9/5", label: "Середня оцінка" },
            { value: "3 дні", label: "До перших результатів" },
          ].map((item) => (
            <div key={item.label}>
              <div className="font-serif text-2xl font-bold text-primary/70">{item.value}</div>
              <p className="text-xs text-muted-foreground mt-1 font-mono">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          className={`mt-24 pt-12 border-t border-border/30 transition-all duration-1000 delay-1000 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-mono text-sm text-foreground/60 uppercase tracking-widest mb-1">
                {"Новий Інтелект"}
              </p>
              <p className="text-xs text-muted-foreground">
                {"AI-трансформація бізнесу. Україна."}
              </p>
            </div>
            <div className="flex items-center gap-8 text-xs text-muted-foreground font-mono">
              <span>{"hello@novyi-intelekt.ua"}</span>
              <span>{"+380 XX XXX XX XX"}</span>
            </div>
          </div>
          <div className="mt-6 text-center">
            <p className="text-xs text-muted-foreground/50">
              {"2026 Новий Інтелект. Всі права захищено."}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
