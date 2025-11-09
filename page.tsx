"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Features from "@/components/features"
import Pricing from "@/components/pricing"
import Stats from "@/components/stats"
import Countries from "@/components/countries"
import CTA from "@/components/cta"
import Footer from "@/components/footer"
import AIChat from "@/components/ai-chat"
import WhyChooseUs from "@/components/why-choose-us"

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <AIChat />
      <Header isScrolled={isScrolled} />
      <Hero />
      <Features />
      <Stats />
      <Countries />
      <WhyChooseUs />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  )
}
