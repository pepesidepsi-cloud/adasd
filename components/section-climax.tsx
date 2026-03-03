"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"

const processSteps = [
  {
    step: "01",
    title: "Аудит процесів",
    desc: "Заходимо у ваш бізнес, аналізуємо кожен робочий процес: від маркетингу до HR, від фінансів до логістики. Знаходимо точки, де люди роблять те, що алгоритми роблять краще.",
  },
  {
    step: "02",
    title: "Архітектура рішень",
    desc: "Проектуємо індивідуальну AI-інфраструктуру для вашої компанії. Не шаблонні рішення, а точковий підбір інструментів під кожен процес: GPT-моделі, аналітичні системи, автоматизації.",
  },
  {
    step: "03",
    title: "Навчання команди",
    desc: "Глибоке занурення в промпт-інжиніринг та методології роботи з AI. Ваші люди вчаться не просто користуватися інструментами, а думати алгоритмічно. Це змінює підхід до роботи назавжди.",
  },
  {
    step: "04",
    title: "Впровадження та масштабування",
    desc: "Інтеграція AI-рішень у щоденні процеси. Супровід команди протягом перших тижнів. Вимірювання результатів, оптимізація, масштабування на нові відділи та задачі.",
  },
]

const transformations = [
  {
    before: "Маркетолог пише 3 пости за день",
    after: "Маркетолог створює 30 одиниць контенту за день з AI-асистентом",
  },
  {
    before: "Аналітик готує звіт 2 дні",
    after: "Аналітик отримує інсайти за 15 хвилин через AI-дашборд",
  },
  {
    before: "HR обробляє 20 резюме за день",
    after: "HR аналізує 200 кандидатів за годину з AI-скринінгом",
  },
  {
    before: "Менеджер витрачає 3 години на листування",
    after: "AI-асистент генерує відповіді, менеджер лише затверджує",
  },
]

export function SectionClimax() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isVisible = useInView(sectionRef, 0.1)

  return (
    <section
      ref={sectionRef}
      id="climax"
      className="relative z-10 flex items-start px-6 md:px-16 lg:px-24 py-24 lg:py-32"
    >
      {/* Transition: becoming structured */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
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
            03
          </span>
          <div className="pt-4">
            <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
              {"Новий Інтелект"}
            </p>
            <h2
              className={`font-serif text-3xl md:text-5xl lg:text-6xl font-bold leading-tight transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {"Екзоскелет"}
              <br />
              <span className="text-primary">{"для розуму"}</span>
            </h2>
          </div>
        </div>

        {/* Main text */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 mb-20">
          <div
            className={`transition-all duration-1000 delay-400 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-lg md:text-xl leading-relaxed text-foreground/70 mb-6">
              {"Ми не продаємо софт. Ми даємо вашій команді "}
              <span className="text-foreground font-semibold">
                {"екзоскелет для розуму"}
              </span>
              {". Навчання промпт-інжинірингу та методології роботи з інтелектуальними моделями -- це не курс підвищення кваліфікації."}
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-foreground/70 mb-6">
              {"Це "}
              <span className="text-primary font-semibold">
                {"повна заміна застарілих методів"}
              </span>
              {" роботи на алгоритмічну точність. Ваші спеціалісти отримують суперсилу: здатність обробляти інформацію, генерувати рішення і виконувати задачі зі швидкістю та якістю, яка раніше була неможливою."}
            </p>
            <p className="text-base leading-relaxed text-foreground/50">
              {"Це не заміна людей на машини. Це еволюція людського потенціалу. Коли рутину бере на себе алгоритм, людина нарешті може зосередитися на тому, в чому вона найкраща: стратегія, творчість, прийняття рішень."}
            </p>
          </div>

          <div
            className={`transition-all duration-1000 delay-600 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="bg-secondary/50 rounded-lg p-8 border border-border mb-6">
              <p className="font-mono text-xs uppercase tracking-widest text-primary mb-4">
                {"Що ми робимо"}
              </p>
              <p className="text-foreground/80 leading-relaxed">
                {"Ми заходимо у ваш бізнес, знаходимо процеси, що гальмують ваш рух, і навчаємо людей делегувати їх алгоритмам. Від маркетингу до складних аналітичних звітів. Від HR до фінансового планування."}
              </p>
            </div>
            <div className="bg-secondary/30 rounded-lg p-8 border border-border/50">
              <p className="font-mono text-xs uppercase tracking-widest text-primary mb-4">
                {"Чому це працює"}
              </p>
              <p className="text-foreground/60 leading-relaxed">
                {"Ми не навчаємо натискати кнопки. Ми формуємо нове мислення: декомпозиція задач, структурування запитів, верифікація результатів. Ваша команда починає бачити можливості для оптимізації всюди."}
              </p>
            </div>
          </div>
        </div>

        {/* Process steps */}
        <div className="mb-20">
          <p
            className={`font-mono text-xs uppercase tracking-widest text-primary mb-8 transition-all duration-1000 delay-400 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {"Наш процес трансформації"}
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {processSteps.map((item, i) => (
              <div
                key={item.step}
                className={`flex gap-4 border border-border/50 rounded-lg p-6 bg-secondary/20 transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${600 + i * 150}ms` }}
              >
                <span className="font-mono text-2xl font-bold text-primary/30 shrink-0">{item.step}</span>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                  <p className="text-sm text-foreground/50 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Before / After transformations */}
        <div
          className={`transition-all duration-1000 delay-800 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-8">
            {"До i Після: реальні трансформації"}
          </p>
          <div className="space-y-4">
            {transformations.map((item, i) => (
              <div
                key={i}
                className={`grid md:grid-cols-2 gap-4 transition-all duration-700 ${
                  isVisible ? "opacity-100" : "opacity-0"
                }`}
                style={{ transitionDelay: `${900 + i * 100}ms` }}
              >
                <div className="flex items-center gap-3 text-foreground/40 text-sm p-4 bg-secondary/20 rounded-lg border border-border/30">
                  <span className="font-mono text-xs text-foreground/25 shrink-0 uppercase">{"До:"}</span>
                  <span className="line-through">{item.before}</span>
                </div>
                <div className="flex items-center gap-3 text-foreground/80 text-sm p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <span className="font-mono text-xs text-primary shrink-0 uppercase">{"Після:"}</span>
                  <span>{item.after}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
