"use client"

import { IconLock, IconCheck, IconRefresh, IconRocket, IconLightning, IconGlobe } from "./icon-system"

export default function WhyChooseUs() {
  const reasons = [
    {
      Icon: IconLock,
      title: "Own Private Pools!",
      description: "Not resold junk from other providers",
    },
    {
      Icon: IconCheck,
      title: "Real Residential IPs!",
      description: "100% clean & ISP-trusted",
    },
    {
      Icon: IconRefresh,
      title: "Rotating + Static!",
      description: "Use it your way",
    },
    {
      Icon: IconRocket,
      title: "Undetectable!",
      description: "Built for stealth tasks",
    },
    {
      Icon: IconLightning,
      title: "Ultra-Fast Speeds!",
      description: "Low ping, zero throttling",
    },
    {
      Icon: IconGlobe,
      title: "Worldwide Locations!",
      description: "USA, UK, EU, ASIA & more",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
            Why Choose Our Residential Proxies!
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed">
            Because we're not reselling junk. We run our own pools, manage our own infrastructure, and provide fresh
            clean IPs every single day. If you've been burned by low-quality providers — this is your upgrade!
          </p>
        </div>

        <div className="bg-foreground/5 rounded-3xl p-8 mb-16 border border-foreground/20 animate-fade-in-up">
          <h3 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
            <span className="text-2xl">
              <IconLightning className="w-6 h-6" />
            </span>
            Why Our Proxies Stand Out!
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <span className="text-lg mt-1 flex-shrink-0 text-foreground/80">✓</span>
              <span className="text-foreground font-medium">
                Own Private Pools – not resold junk from other providers
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg mt-1 flex-shrink-0 text-foreground/80">✓</span>
              <span className="text-foreground font-medium">Real Residential IPs – 100% clean & ISP-trusted</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg mt-1 flex-shrink-0 text-foreground/80">✓</span>
              <span className="text-foreground font-medium">Rotating + Static Options – use it your way</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg mt-1 flex-shrink-0 text-foreground/80">✓</span>
              <span className="text-foreground font-medium">Undetectable Fingerprints – built for stealth tasks</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg mt-1 flex-shrink-0 text-foreground/80">✓</span>
              <span className="text-foreground font-medium">Ultra-Fast Speeds – low ping, zero throttling</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg mt-1 flex-shrink-0 text-foreground/80">✓</span>
              <span className="text-foreground font-medium">24/7 Uptime – reliable like no other</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg mt-1 flex-shrink-0 text-foreground/80">✓</span>
              <span className="text-foreground font-medium">Worldwide Geo Locations – USA, UK, EU, ASIA & more</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="glass rounded-2xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 group animate-fade-in-up border border-foreground/20 hover:border-foreground/50 cursor-pointer active:scale-95"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-foreground to-foreground/80 rounded-full flex items-center justify-center mb-4 group-hover:animate-spin-slow transition-all duration-300 text-background shadow-lg">
                <reason.Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{reason.title}</h3>
              <p className="text-muted-foreground font-medium text-sm">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
