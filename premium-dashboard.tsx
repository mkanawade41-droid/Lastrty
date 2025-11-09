"use client"

import type React from "react"

import Image from "next/image"
import { useState } from "react"

export default function PremiumDashboard() {
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([])

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const id = Date.now()

    setRipples([...ripples, { id, x, y }])

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id))
    }, 600)
  }

  return (
    <section className="min-h-screen w-full flex items-center justify-center py-20 px-4 bg-background relative overflow-hidden">
      <div
        className="relative group cursor-pointer"
        onClick={handleClick}
        onMouseDown={(e) => {
          const target = e.currentTarget as HTMLDivElement
          target.style.animation = "press-down 0.5s ease-out"
        }}
      >
        {/* Animated ripple effects */}
        {ripples.map((ripple) => (
          <div
            key={ripple.id}
            className="absolute pointer-events-none animate-press-ripple"
            style={{
              left: `${ripple.x}px`,
              top: `${ripple.y}px`,
              width: "20px",
              height: "20px",
              borderRadius: "50%",
              border: "2px solid rgba(0, 0, 0, 0.4)",
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}

        <div className="flex items-center justify-center animate-fade-in-up">
          <div className="relative hover-lift transition-all duration-300">
            <div className="absolute inset-0 rounded-full blur-2xl bg-foreground/5 scale-110"></div>
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1761919572458.jpg-4TTxzwRQkrftxI7l5e8alZhzltKEbp.png"
              alt="Indicoproxies Circular Logo"
              width={500}
              height={500}
              className="relative rounded-full shadow-2xl hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-300 transform hover:scale-110 active:scale-95 animate-zoom-in"
              priority
            />
          </div>
        </div>
      </div>

      <div className="absolute top-10 left-10 w-32 h-32 bg-foreground/5 rounded-full blur-3xl opacity-50 animate-float"></div>
      <div
        className="absolute bottom-10 right-10 w-40 h-40 bg-foreground/5 rounded-full blur-3xl opacity-50 animate-float"
        style={{ animationDelay: "1s" }}
      ></div>
    </section>
  )
}
