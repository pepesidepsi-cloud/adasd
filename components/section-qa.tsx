"use client"

import { useRef, useState } from "react"
import { useInView } from "@/hooks/use-in-view"

const painPoints = [
  {
    label: "Забагато рутини",
    icon: "//",
    recipe:
      "Аудит повторюваних процесів + впровадження AI-асистентів для автоматизації документообігу, звітів та комунікацій. Ваші люди перестають бути операторами і стають стратегами.",
    result: "До 70% звільненого часу за перший місяць",
  },
  {
    label: "Повільне прийняття рішень",
    icon: "//",
    recipe:
      "Побудова AI-дашбордів реального часу + навчання команди працювати з аналітичними моделями. Рішення приймаються на основі даних, а не інтуїції. Замість тижня аналізу -- 15 хвилин.",
    result: "Швидкість прийняття рішень зростає у 20 разів",
  },
  {
    label: "Команда вигорає",
    icon: "//",
    recipe:
      "Делегування механічної роботи алгоритмам. Люди займаються стратегією та творчістю -- тим, що приносить задоволення та результат. Зменшується плинність кадрів, зростає мотивація.",
    result: "Задоволеність команди зростає на 45%",
  },
  {
    label: "Конкуренти випереджають",
    icon: "//",
    recipe:
      "Впровадження передових AI-практик у маркетинг, продажі та аналітику. Ваша компактна команда працює ефективніше за великі відділи конкурентів. Швидше реагуєте на зміни ринку.",
    result: "Time-to-market скорочується у 3 рази",
  },
  {
    label: "Витрати зростають",
    icon: "//",
    recipe:
      "Оптимізація штатного розкладу через AI-аугментацію. Замість найму нових людей для нових задач -- навчаємо існуючу команду працювати з AI. Один фахівець виконує роботу за п'ятьох.",
    result: "Зменшення операційних витрат на 40-60%",
  },
  {
    label: "Не розуміємо з чого почати",
    icon: "//",
    recipe:
      "Безкоштовна 30-хвилинна консультація + персональний аудит процесів. Ми покажемо 3-5 конкретних точок, де AI дасть найбільший ефект саме у вашому бізнесі. Без абстрактних обіцянок.",
    result: "Чіткий план трансформації за 1 тиждень",
  },
]

const faqItems = [
  {
    q: "Чи потрібна технічна команда для впровадження?",
    a: "Ні. Ми навчаємо бізнес-користувачів: маркетологів, менеджерів, аналітиків. Жодних навичок програмування не потрібно. Наша методологія побудована так, що кожен може опанувати AI-інструменти за 2-3 тижні.",
  },
  {
    q: "Скільки часу займає впровадження?",
    a: "Перші результати видно вже через 1 тиждень. Повний цикл трансформації одного відділу -- 4-6 тижнів. Масштабування на всю компанію -- 2-3 місяці залежно від розміру.",
  },
  {
    q: "Чи безпечно використовувати AI для бізнес-даних?",
    a: "Ми впроваджуємо виключно рішення з enterprise-рівнем безпеки. Навчаємо команду працювати з конфіденційними даними правильно: анонімізація, локальні моделі де потрібно, контроль доступу.",
  },
  {
    q: "Що якщо AI помиляється?",
    a: "Наша методологія включає обовʼязкову верифікацію результатів. AI -- це інструмент, а не автопілот. Ми навчаємо людей бути «архітекторами процесів», які контролюють якість на кожному етапі.",
  },
]

export function SectionQA() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isVisible = useInView(sectionRef, 0.1)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  return (
    <section
      ref={sectionRef}
      className="relative z-10 px-6 md:px-16 lg:px-24 py-24 lg:py-32"
    >
      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Pain point selector */}
        <p
          className={`font-mono text-xs uppercase tracking-widest text-primary mb-4 transition-all duration-1000 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {"Інтерактивна діагностика"}
        </p>
        <h3
          className={`font-serif text-2xl md:text-4xl lg:text-5xl font-bold mb-4 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {"Оберіть свій біль --"}
          <br />
          <span className="text-primary">{"отримайте рецепт"}</span>
        </h3>
        <p
          className={`text-base text-foreground/50 mb-12 max-w-2xl transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {"Клікніть на проблему, яка найбільше резонує з вашим бізнесом. Ми покажемо конкретний план трансформації."}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-24">
          {painPoints.map((point, i) => (
            <button
              key={point.label}
              onClick={() => setActiveIndex(activeIndex === i ? null : i)}
              className={`text-left border rounded-lg p-6 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              } ${
                activeIndex === i
                  ? "border-primary bg-primary/5"
                  : "border-border bg-secondary/30 hover:border-primary/50"
              }`}
              style={{ transitionDelay: `${400 + i * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-foreground">{point.label}</span>
                <svg
                  className={`w-4 h-4 text-primary transition-transform duration-300 ${
                    activeIndex === i ? "rotate-45" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div
                className={`overflow-hidden transition-all duration-500 ${
                  activeIndex === i ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-sm text-foreground/70 leading-relaxed pt-3 border-t border-border mb-3">
                  {point.recipe}
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-xs font-mono text-primary">{point.result}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* FAQ section */}
        <div>
          <p
            className={`font-mono text-xs uppercase tracking-widest text-primary mb-4 transition-all duration-1000 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {"Часті запитання"}
          </p>
          <h3
            className={`font-serif text-2xl md:text-3xl font-bold mb-8 transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {"Відповіді, які ви шукаєте"}
          </h3>

          <div className="space-y-3 max-w-3xl">
            {faqItems.map((item, i) => (
              <div
                key={i}
                className={`border border-border/50 rounded-lg overflow-hidden transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                } ${activeFaq === i ? "border-primary/30 bg-secondary/30" : "bg-secondary/10"}`}
                style={{ transitionDelay: `${600 + i * 100}ms` }}
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-medium text-foreground pr-4">{item.q}</span>
                  <svg
                    className={`w-4 h-4 text-primary shrink-0 transition-transform duration-300 ${
                      activeFaq === i ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeFaq === i ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-sm text-foreground/60 leading-relaxed px-5 pb-5">
                    {item.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
