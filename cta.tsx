"use client"

export default function CTA() {
  const handleTelegramClick = () => {
    window.open("https://t.me/indicoproxiess", "_blank")
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="glass rounded-3xl p-12 md:p-16 text-center relative overflow-hidden border border-foreground/20">
          {/* Background animation */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-foreground/5 rounded-full blur-3xl animate-float"></div>
          </div>

          <div className="relative z-10 animate-fade-in-up">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-2xl">⚡</span>
              <span className="text-sm font-bold text-foreground">LIMITED TIME OFFER</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto font-medium leading-relaxed">
              Join millions of users enjoying unrestricted internet access with military-grade security.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleTelegramClick}
                className="px-8 py-4 bg-foreground text-background rounded-full font-semibold hover:shadow-lg hover:shadow-foreground/50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 group"
              >
                Start Free Trial
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
              <button
                onClick={handleTelegramClick}
                className="px-8 py-4 glass text-foreground rounded-full font-semibold hover:bg-muted transition-all duration-300 border border-foreground/20"
              >
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
