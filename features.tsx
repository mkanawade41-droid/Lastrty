"use client"

import { IconCog, IconBarChart, IconLock, IconRefresh, IconStar, IconRocket } from "./icon-system"

const features = [
  {
    icon: IconCog,
    title: "Automation Tools!",
    description: "Perfect for web scraping, API automation, and bot management with real residential IPs.",
    tag: "PERFECT FOR",
  },
  {
    icon: IconBarChart,
    title: "Business Intelligence & SEO!",
    description: "Monitor competitors, track rankings, and gather market data globally without restrictions.",
    tag: "PERFECT FOR",
  },
  {
    icon: IconLock,
    title: "Account Management & Scraping!",
    description: "Manage multiple accounts securely with clean IPs and prevent detection with rotation.",
    tag: "PERFECT FOR",
  },
  {
    icon: IconRocket,
    title: "Checkers / Bots / AIO Tools!",
    description: "Run unlimited checkers and automation bots with unlimited bandwidth and zero throttling.",
    tag: "PERFECT FOR",
  },
  {
    icon: IconRefresh,
    title: "IPs Refresh Every 24hr!",
    description: "Automatic IP rotation every 24 hours ensures fresh, clean IPs for consistent performance.",
    tag: "FEATURE",
  },
  {
    icon: IconStar,
    title: "Clean & Premium IPs!",
    description: "100% clean residential and datacenter IPs with no blacklists, perfect for sensitive tasks.",
    tag: "FEATURE",
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">Powerful Features!</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed">
            Everything you need for secure and unrestricted internet access
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="glass rounded-3xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:bg-muted/50 group animate-fade-in-up border border-foreground/20 hover:border-foreground/50 relative overflow-hidden cursor-pointer active:scale-95"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-foreground to-foreground/80 rounded-2xl flex items-center justify-center group-hover:animate-spin-slow transition-all duration-300 text-2xl text-background shadow-lg group-hover:shadow-xl">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-bold text-foreground/60 uppercase tracking-widest">
                      {feature.tag}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-foreground transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground font-medium leading-relaxed">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
