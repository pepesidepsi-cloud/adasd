"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"

const dailyWaste = [
  { task: "Написання та редагування звітів", hours: "2.5 год", percent: 31 },
  { task: "Ручна обробка даних і таблиць", hours: "1.5 год", percent: 19 },
  { task: "Переписування листів і комунікацій", hours: "1.5 год", percent: 19 },
  { task: "Пошук інформації та документації", hours: "1.0 год", percent: 13 },
  { task: "Рутинні адміністративні задачі", hours: "1.0 год", percent: 13 },
  { task: "Реальна стратегічна робота", hours: "0.5 год", percent: 5 },
]

export function SectionConflict() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isVisible = useInView(sectionRef, 0.15)

  return (
    <section
      ref={sectionRef}
      id="conflict"
      className="relative z-10 flex items-center px-6 md:px-16 lg:px-24 py-24 lg:py-32"
    >
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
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
            02
          </span>
          <div className="pt-4">
            <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
              {"Виявлення болю"}
            </p>
            <h2
              className={`font-serif text-3xl md:text-5xl lg:text-6xl font-bold leading-tight transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {"Прихована криза ефективності"}
            </h2>
          </div>
        </div>

        {/* Main narrative */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 mb-20">
          <div
            className={`transition-all duration-1000 delay-400 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-lg md:text-xl leading-relaxed text-foreground/70 mb-6">
              {"Ви бачите втомлених менеджерів. Вони тонуть у звітах, переписують листи та витрачають "}
              <span className="text-foreground font-semibold">{"80% дня на механічні дії"}</span>
              {". Ви платите за їхній час, але купуєте лише їхню втому."}
            </p>
            <p className="text-base md:text-lg leading-relaxed text-foreground/50">
              {"Середній менеджер в українській компанії витрачає лише 30 хвилин на день на стратегічні рішення. Решта часу поглинається рутиною, яку алгоритм може виконати за секунди. Це не лінь працівників. Це системна помилка організації праці."}
            </p>
          </div>

          <div
            className={`transition-all duration-1000 delay-600 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="border-l-2 border-primary pl-6 mb-8">
              <p className="text-xl md:text-2xl font-serif italic leading-relaxed text-foreground/90">
                {"Сьогодні успіх бізнесу вимірюється не кількістю працівників, а швидкістю реалізації ідей."}
              </p>
            </div>
            <p className="text-base leading-relaxed text-foreground/50">
              {"Ваші конкуренти вже навчились делегувати рутину штучному інтелекту. Вони приймають рішення швидше, аналізують глибше і працюють ефективніше. Кожен день зволікання збільшує розрив."}
            </p>
          </div>
        </div>

        {/* Daily breakdown visualization */}
        <div
          className={`transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-6">
            {"Типовий день менеджера: 8 робочих годин"}
          </p>
          <div className="space-y-4">
            {dailyWaste.map((item, i) => (
              <div
                key={item.task}
                className={`flex items-center gap-4 transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
                }`}
                style={{ transitionDelay: `${800 + i * 100}ms` }}
              >
                <span className="text-sm text-foreground/50 font-mono w-16 shrink-0 text-right">
                  {item.hours}
                </span>
                <div className="flex-1 h-8 bg-secondary/50 rounded overflow-hidden relative">
                  <div
                    className={`h-full rounded transition-all duration-1000 ease-out ${
                      i === dailyWaste.length - 1
                        ? "bg-primary/80"
                        : "bg-foreground/10"
                    }`}
                    style={{
                      width: isVisible ? `${item.percent}%` : "0%",
                      transitionDelay: `${1000 + i * 100}ms`,
                    }}
                  />
                  <span className="absolute inset-y-0 left-3 flex items-center text-xs text-foreground/70">
                    {item.task}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground italic">
            {"Лише 5% часу припадає на роботу, яка рухає бізнес вперед. Решта 95% -- це те, що AI вже вміє робити краще."}
          </p>
        </div>

        {/* Cost of inaction block */}
        <div
          className={`mt-20 grid md:grid-cols-3 gap-6 transition-all duration-1000 delay-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="border border-border rounded-lg p-6 bg-secondary/20">
            <div className="font-serif text-3xl font-bold text-foreground/30 mb-2">{"$15 000"}</div>
            <p className="text-sm text-muted-foreground">
              {"Стільки щорічно втрачає компанія на кожного працівника, який витрачає час на рутину замість стратегії"}
            </p>
          </div>
          <div className="border border-border rounded-lg p-6 bg-secondary/20">
            <div className="font-serif text-3xl font-bold text-foreground/30 mb-2">{"1 840"}</div>
            <p className="text-sm text-muted-foreground">
              {"Годин на рік втрачає кожен менеджер на завдання, які AI виконує за хвилини"}
            </p>
          </div>
          <div className="border border-border rounded-lg p-6 bg-secondary/20">
            <div className="font-serif text-3xl font-bold text-foreground/30 mb-2">{"67%"}</div>
            <p className="text-sm text-muted-foreground">
              {"Компаній в Україні ще не розпочали AI-трансформацію. Вікно можливостей закривається"}
            </p>
          </div>
        </div>

        {/* Visual separator */}
        <div
          className={`mt-24 flex items-center gap-2 transition-all duration-1000 delay-1000 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="h-px bg-border flex-1"
              style={{ opacity: 0.2 + (i / 20) * 0.8 }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
