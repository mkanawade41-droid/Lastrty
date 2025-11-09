"use client"

import Image from "next/image"
import { useState } from "react"

const countriesData = [
  { name: "United States", code: "US", ips: "15M+", premium: true },
  { name: "United Kingdom", code: "GB", ips: "8M+", premium: true },
  { name: "Germany", code: "DE", ips: "7M+", premium: true },
  { name: "France", code: "FR", ips: "6M+", premium: true },
  { name: "Japan", code: "JP", ips: "5M+", premium: true },
  { name: "Canada", code: "CA", ips: "4M+", premium: true },
  { name: "Australia", code: "AU", ips: "3.5M+", premium: false },
  { name: "India", code: "IN", ips: "3M+", premium: false },
  { name: "Brazil", code: "BR", ips: "2.5M+", premium: false },
  { name: "Mexico", code: "MX", ips: "2M+", premium: false },
  { name: "Singapore", code: "SG", ips: "1.8M+", premium: false },
  { name: "Netherlands", code: "NL", ips: "1.5M+", premium: false },
]

export default function Countries() {
  const [clicked, setClicked] = useState<number | null>(null)

  const handleCountryClick = (index: number) => {
    setClicked(index)
    setTimeout(() => setClicked(null), 600)
  }

  return (
    <section id="countries" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-foreground to-foreground/80 rounded-full flex items-center justify-center text-xl shadow-lg hover:shadow-xl transition-all duration-300 group hover:scale-110 animate-bounce-in">
              🌍
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground text-balance animate-slide-up">
              Global Coverage!
            </h2>
          </div>
          <p
            className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Access IPs from 190+ countries worldwide!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {countriesData.map((country, index) => (
            <div
              key={index}
              onClick={() => handleCountryClick(index)}
              className={`group relative overflow-hidden rounded-3xl border-2 border-foreground/15 bg-gradient-to-br from-background to-background/80 hover:border-foreground/40 transition-all duration-500 hover:shadow-2xl hover:scale-105 transform animate-card-entrance cursor-pointer ${
                clicked === index ? "animate-press-down" : ""
              }`}
              style={{ animationDelay: `${(index % 6) * 0.05}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative p-6 z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="relative w-20 h-14 rounded-2xl overflow-hidden border-2 border-foreground/20 flex-shrink-0 shadow-lg hover:shadow-xl transition-shadow duration-300 group-hover:border-foreground/40">
                      <Image
                        src={`https://flagcdn.com/w160/${country.code.toLowerCase()}.png`}
                        alt={`${country.name} flag`}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        priority={index < 3}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-foreground group-hover:text-foreground transition-colors duration-300 text-lg">
                        {country.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1 group-hover:text-foreground/70 transition-colors duration-300 font-semibold">
                        {country.ips} IPs Available
                      </p>
                    </div>
                  </div>
                </div>

                {country.premium && (
                  <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-full text-xs font-bold whitespace-nowrap hover:shadow-lg transition-all duration-300 group-hover:scale-110">
                    <span className="w-4 h-4">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                        <path d="M3 4h18v2l-5 10h8v2H0v-2h8L3 6V4m3 14h12v2H6v-2z" />
                      </svg>
                    </span>
                    PREMIUM
                  </div>
                )}
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-foreground/30 to-transparent group-hover:via-foreground/60 transition-all duration-500" />
            </div>
          ))}
        </div>

        <div className="text-center mt-16 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-foreground/20 bg-foreground/5 hover:border-foreground/40 transition-all duration-300 transform hover:scale-105 cursor-pointer group">
            <span className="text-lg animate-pulse">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </span>
            <span className="text-lg font-bold text-foreground animate-text-glow">
              And many more 190+ countries available worldwide!
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
