"use client"

import { CheckmarkIcon } from "./premium-icons"

const plans = [
  {
    name: "Starter",
    price: "$1",
    bandwidth: "1 GB",
    description: "Perfect for testing!",
    features: [
      "1 GB bandwidth",
      "Up to 5 concurrent connections",
      "Unlimited Concurrent Sessions",
      "Country & Region Targeting",
      "Automatic Proxy Rotation",
      "HTTP & SOCKS5 Support",
      "Proxies in 190+ Countries",
      "Basic API Access",
      "Email Support",
      "Sticky Sessions up to 24 hours",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$10",
    bandwidth: "10 GB",
    description: "Most popular choice!",
    features: [
      "10 GB bandwidth",
      "Unlimited concurrent connections",
      "Unlimited Concurrent Sessions",
      "Country, Region, City & ISP Targeting",
      "Advanced Automatic Proxy Rotation",
      "HTTP & SOCKS5 Support",
      "Proxies in 190+ Countries",
      "Full API Access with Rate Limits",
      "Priority Email & Chat Support",
      "Sticky Sessions up to 24 hours",
      "Advanced Analytics",
      "Custom routing",
    ],
    highlighted: true,
    tag: "PREMIUM",
  },
  {
    name: "Enterprise",
    price: "$50",
    bandwidth: "100 GB",
    description: "For organizations!",
    features: [
      "100 GB bandwidth",
      "Unlimited Concurrent Sessions",
      "Advanced Country, Region, City & ISP Targeting",
      "Intelligent Automatic Proxy Rotation",
      "HTTP & SOCKS5 Support",
      "Proxies in 190+ Countries",
      "Unlimited API Access",
      "24/7 Dedicated Chat & Email Support",
      "Sticky Sessions up to 24 hours",
      "Dedicated infrastructure",
      "Custom SLA",
      "White-label options",
      "Advanced security",
      "90-day validity",
    ],
    highlighted: false,
    tag: "PREMIUM",
  },
]

export default function Pricing() {
  const handleTelegramClick = () => {
    window.open("https://t.me/indicoproxiess", "_blank")
  }

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">Transparent Pricing!</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            1 GB for just $1 - Scale as you grow
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-3xl p-8 transition-all duration-300 transform hover:scale-105 animate-fade-in-up relative ${
                plan.highlighted
                  ? "glass border-2 border-foreground shadow-lg shadow-foreground/20 scale-105"
                  : "glass border border-foreground/20 hover:border-foreground/50"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {plan.tag && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="inline-flex items-center gap-1 px-4 py-1 bg-gradient-to-r from-foreground to-foreground/90 text-background rounded-full text-xs font-bold animate-bounce-in shadow-lg">
                    <span className="w-4 h-4">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    </span>
                    {plan.tag}
                  </div>
                </div>
              )}

              <h3 className="text-2xl font-bold text-foreground mb-2 mt-4">{plan.name}</h3>
              <p className="text-muted-foreground mb-6 font-medium">{plan.description}</p>

              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground font-medium">/ {plan.bandwidth}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2 font-medium">Equivalent to $1 per GB</p>
              </div>

              <button
                onClick={handleTelegramClick}
                className={`w-full py-3 rounded-full font-semibold mb-8 transition-all duration-300 flex items-center justify-center gap-2 group active:scale-95 ${
                  plan.highlighted
                    ? "bg-foreground text-background hover:shadow-lg hover:shadow-foreground/50 transform hover:scale-105 active:scale-95"
                    : "glass text-foreground border border-foreground/20 hover:bg-muted transform hover:scale-105 active:scale-95"
                }`}
              >
                <span>Get Started!</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>

              <div className="space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <div
                    key={featureIndex}
                    className="flex items-center gap-3 group/feature hover:translate-x-1 transition-transform"
                  >
                    <span className="w-5 h-5 text-foreground/80 group-hover/feature:text-foreground transition-colors flex-shrink-0">
                      <CheckmarkIcon />
                    </span>
                    <span className="text-foreground text-sm group-hover/feature:text-foreground transition-colors font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
