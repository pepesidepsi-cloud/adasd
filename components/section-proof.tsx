"use client"

import { useRef, useEffect, useState } from "react"
import { useInView } from "@/hooks/use-in-view"

function AnimatedNumber({ target, isVisible, suffix = "" }: { target: number; isVisible: boolean; suffix?: string }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!isVisible) return
    let start = 0
    const duration = 2000
    const startTime = performance.now()

    const animate = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      start = Math.round(eased * target)
      setCurrent(start)
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [isVisible, target])

  return <span>{current}{suffix}</span>
}

const useCases = [
  {
    area: "Маркетинг",
    desc: "Генерація контент-планів, написання текстів, аналіз конкурентів, A/B тестування повідомлень, персоналізація комунікацій. Одна людина замість відділу з 5 осіб.",
    metric: "10x більше контенту",
  },
  {
    area: "Фінанси",
    desc: "Автоматичний аналіз фінансової звітності, прогнозування грошових потоків, моніторинг відхилень від бюджету, підготовка презентацій для інвесторів.",
    metric: "На 85% швидше звітність",
  },
  {
    area: "HR та рекрутинг",
    desc: "AI-скринінг резюме, генерація вакансій, автоматизація onboarding-процесів, аналіз задоволеності команди, персоналізовані плани розвитку.",
    metric: "200 кандидатів на годину",
  },
  {
    area: "Продажі",
    desc: "Персоналізовані комерційні пропозиції за хвилини, аналіз воронки продажів, прогнозування виручки, автоматична кваліфікація лідів.",
    metric: "3x конверсія пропозицій",
  },
  {
    area: "Операції",
    desc: "Оптимізація логістичних маршрутів, автоматизація документообігу, контроль якості через AI-моніторинг, предиктивне обслуговування.",
    metric: "40% зменшення витрат",
  },
  {
    area: "Аналітика",
    desc: "Побудова дашбордів у реальному часі, автоматичне виявлення аномалій, глибокий аналіз клієнтської поведінки, конкурентна розвідка.",
    metric: "Інсайти за хвилини",
  },
]

export function SectionProof() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isVisible = useInView(sectionRef, 0.1)

  return (
    <section
      ref={sectionRef}
      id="proof"
      className="relative z-10 flex items-start px-6 md:px-16 lg:px-24 py-24 lg:py-32"
    >
      {/* Clean geometric grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <div className="flex items-start gap-6 mb-16">
          <span
            className={`font-mono text-8xl md:text-9xl font-bold text-primary/10 leading-none transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            04
          </span>
          <div className="pt-4">
            <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
              {"Математика Перемоги"}
            </p>
            <h2
              className={`font-serif text-3xl md:text-5xl lg:text-6xl font-bold leading-tight transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {"Один фахівець."}
              <br />
              <span className="text-primary">{"Сила п'ятьох."}</span>
            </h2>
          </div>
        </div>

        {/* Main text */}
        <div
          className={`grid md:grid-cols-2 gap-12 md:gap-16 mb-20 transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <p className="text-lg md:text-xl leading-relaxed text-foreground/70 mb-6">
              {"Уявіть, що один ваш фахівець тепер працює за п'ятьох. Він не втомлюється, не ��рипускається помилок у розрахунках і видає результат за секунди."}
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-foreground/70">
              {"Це -- ваша можливість радикально оптимізувати штат, залишивши лише найсильніших архітекторів процесів. Менше людей -- більше результату. Менше хаосу -- більше стратегії."}
            </p>
          </div>
          <div>
            <p className="text-base leading-relaxed text-foreground/50 mb-6">
              {"Ми не замінюємо людей машинами. Ми перетворюємо кожного працівника на суперлюдину. Людина + AI -- це нова одиниця продуктивності, яка змінює правила конкуренції у будь-якій індустрії."}
            </p>
            <p className="text-base leading-relaxed text-foreground/50">
              {"Компанії, які першими впровадять цю модель, отримують незворотну конкурентну перевагу. Ті, хто зволікає, ризикують стати нерелевантними."}
            </p>
          </div>
        </div>

        {/* Animated stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {[
            { number: 5, suffix: "x", label: "Продуктивність на людину" },
            { number: 80, suffix: "%", label: "Рутини автоматизовано" },
            { number: 10, suffix: "x", label: "Швидкість реалізації ідей" },
            { number: 40, suffix: "%", label: "Зменшення витрат" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className={`border border-border rounded-lg p-6 text-center transition-all duration-1000 bg-secondary/30 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${600 + i * 150}ms` }}
            >
              <div className="font-serif text-4xl md:text-5xl font-bold text-primary mb-2">
                <AnimatedNumber target={stat.number} isVisible={isVisible} suffix={stat.suffix} />
              </div>
              <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Use cases grid */}
        <div
          className={`mb-20 transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-8">
            {"Сфери трансформації"}
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {useCases.map((uc, i) => (
              <div
                key={uc.area}
                className={`border border-border/50 rounded-lg p-6 bg-secondary/20 hover:border-primary/30 transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${800 + i * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-foreground">{uc.area}</h4>
                  <span className="font-mono text-xs text-primary">{uc.metric}</span>
                </div>
                <p className="text-sm text-foreground/50 leading-relaxed">{uc.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <div
          className={`transition-all duration-1000 delay-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="border-l-2 border-primary pl-6 max-w-3xl">
            <p className="text-xl md:text-2xl font-serif italic leading-relaxed text-foreground/90">
              {"Бізнес майбутнього -- це компактна команда інтелектуалів, що керують армією алгоритмів."}
            </p>
            <p className="mt-4 text-sm text-foreground/40">
              {"Ви можете залишатися в минулому або стати архітектором свого нового бізнесу. Час обирати."}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
