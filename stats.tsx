"use client"

import { useEffect, useState } from "react"
import { IconBarChart } from "./icon-system"

const stats = [
  { label: "Total IPs", value: 90000000, suffix: "M+" },
  { label: "Countries", value: 190, suffix: "+" },
  { label: "Uptime", value: 99.99, suffix: "%" },
  { label: "Daily Requests", value: 50000000000, suffix: "B+" },
]

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isVisible) {
        setIsVisible(true)
      }
    })

    const element = document.getElementById(`counter-${target}`)
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [target, isVisible])

  useEffect(() => {
    if (!isVisible) return

    let start = 0
    const duration = 2000
    const increment = target / (duration / 30)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 30)
    return () => clearInterval(timer)
  }, [target, isVisible])

  const formatNumber = (num: number) => {
    if (num >= 1000000000) return (num / 1000000000).toFixed(0)
    if (num >= 1000000) return (num / 1000000).toFixed(0)
    if (num >= 1000) return (num / 1000).toFixed(0)
    return num.toFixed(0)
  }

  return (
    <span id={`counter-${target}`} className="animate-count-up font-bold">
      {formatNumber(count)}
      {suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section id="stats" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <p className="text-lg sm:text-2xl font-bold text-foreground mb-8 animate-text-glow">
            Quality is Our Promise – Premium Proxies Only!
          </p>
        </div>

        <div className="glass rounded-3xl p-12 md:p-16 border border-foreground/20 hover:border-foreground/50 transition-all duration-300 animate-border-glow">
          <div className="flex items-center justify-center gap-3 mb-12">
            <div className="text-3xl animate-bounce group-hover:animate-spin-slow">
              <IconBarChart className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold text-foreground animate-slide-up">Our Network Stats!</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center animate-fade-in-up group cursor-pointer hover:scale-110 transition-transform duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-5xl sm:text-6xl font-bold text-foreground mb-2 group-hover:text-foreground transition-colors duration-300 animate-pulse-slow animate-text-glow">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-muted-foreground font-semibold group-hover:text-foreground transition-colors duration-300 animate-wave-text">
                  {stat.label}!
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
