"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import { Phone, QrCode } from "lucide-react"

export function Hero() {
  const { t } = useLanguage()

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/delicious-crispy-fried-chicken-zinger-burger-close.jpg" alt="ZingerSef Fried Chicken" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-secondary/60 to-background/90" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
          
        

          {/* Tagline */}
          <h1 className="text-5xl md:text-7xl font-bold text-white text-balance leading-tight">{t("heroTagline")}</h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/90 text-pretty max-w-2xl mx-auto">{t("heroSubtitle")}</p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105"
              asChild
            >
              <a href="#order">{t("orderNow")}</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 text-lg px-8 py-6 shadow-xl"
              asChild
            >
              <a href="#menu">{t("viewMenu")}</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 text-lg px-8 py-6 shadow-xl"
              asChild
            >
              <a href="https://maps.google.com/?q=ZingerSef" target="_blank" rel="noopener noreferrer">Google Maps</a>
            </Button>
          </div>

          {/* Quick Contact */}
          <div className="pt-8">
            <a
              href="tel:+38762414758"
              onClick={(e) => {
                // attempt to initiate call; keep default href to support non-JS/SEO
                try {
                  window.location.href = 'tel:+38762414758'
                } catch (err) {
                  // fallback: let the anchor href handle it
                }
              }}
              className="inline-flex items-center gap-2 text-white/90 hover:text-primary transition-colors text-lg"
            >
              <Phone className="h-5 w-5" />
              <span className="font-semibold">+387 62 414 758</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
