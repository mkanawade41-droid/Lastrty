"use client"

import { useState, useEffect } from "react"
import { ClockIcon, BoltIcon, ShieldIcon } from "./premium-icons"

export default function Hero() {
  const [displayText, setDisplayText] = useState("")
  const fullText = "Unlimited Access"

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 60)
    return () => clearInterval(timer)
  }, [])

  const handleTelegramClick = () => {
    window.open("https://t.me/indicoproxiess", "_blank")
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-background">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 animate-bounce-in border border-foreground/20 bg-foreground/5">
            <span className="w-5 h-5 text-foreground animate-pulse">
              <ClockIcon />
            </span>
            <span className="text-sm text-foreground font-semibold">Coming Soon</span>
          </div>

          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 animate-bounce-in border border-foreground/20"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="w-5 h-5 text-foreground animate-pulse">
              <BoltIcon />
            </span>
            <span className="text-sm text-foreground font-semibold animate-text-glow">Secure & Lightning Fast!</span>
          </div>

          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 animate-bounce-in border border-foreground/20"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="w-5 h-5 text-foreground animate-pulse">
              <ShieldIcon />
            </span>
            <span className="text-sm text-foreground font-semibold animate-text-glow">Quality is Our Promise!</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-3 leading-tight text-balance">
            <span className="inline-block min-h-[1.2em]">
              {displayText}
              <span className="animate-pulse">|</span>
            </span>
          </h1>

          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight animate-slide-up text-balance">
            <span className="text-foreground animate-wave-text">Anywhere, Anytime</span>
          </h2>

          <p
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in-up leading-relaxed font-medium"
            style={{ animationDelay: "0.2s" }}
          >
            Experience the best proxies in the market with encryption. Access any content globally with zero
            restrictions.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <button
              onClick={handleTelegramClick}
              className="px-8 py-4 bg-foreground text-background rounded-full font-semibold hover:shadow-lg hover:shadow-foreground/50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 group"
            >
              Start Free Trial
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
