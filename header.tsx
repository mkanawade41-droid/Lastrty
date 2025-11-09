"use client"

import { useState } from "react"
import Image from "next/image"

interface HeaderProps {
  isScrolled: boolean
}

export default function Header({ isScrolled }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleTelegramClick = () => {
    window.open("https://t.me/indicoproxiess", "_blank")
  }

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "glass shadow-lg" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex gap-2">
            <Image
              src="/logo.png"
              alt="Indicoproxies"
              width={40}
              height={40}
              className="rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-110"
            />
            <Image
              src="/logo.png"
              alt="Indicoproxies"
              width={40}
              height={40}
              className="rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-110"
            />
          </div>

          <div className="flex flex-col animate-fade-in-up">
            <span className="font-bold text-lg text-foreground leading-tight">Indicoproxies.in</span>
            <span className="text-xs text-muted-foreground font-medium">Best Proxies in Market</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#features"
            className="text-foreground hover:text-primary transition-colors duration-300 relative group font-medium"
          >
            Features
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
          </a>
          <a
            href="#pricing"
            className="text-foreground hover:text-primary transition-colors duration-300 relative group font-medium"
          >
            Pricing
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
          </a>
          <a
            href="#stats"
            className="text-foreground hover:text-primary transition-colors duration-300 relative group font-medium"
          >
            About
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
          </a>
          <button
            onClick={handleTelegramClick}
            className="px-6 py-2 bg-foreground text-background rounded-full hover:shadow-lg hover:shadow-foreground/50 transition-all duration-300 transform hover:scale-105 animate-fade-in-up font-semibold text-sm"
          >
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-2xl" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "✕" : "☰"}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-border md:hidden animate-fade-in-up rounded-b-3xl">
            <div className="flex flex-col gap-4 p-4">
              <a href="#features" className="text-foreground hover:text-primary font-medium">
                Features
              </a>
              <a href="#pricing" className="text-foreground hover:text-primary font-medium">
                Pricing
              </a>
              <a href="#stats" className="text-foreground hover:text-primary font-medium">
                About
              </a>
              <button
                onClick={handleTelegramClick}
                className="w-full px-6 py-2 bg-foreground text-background rounded-full font-semibold"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
