"use client"

import { useLanguage } from "@/components/language-provider"
import { Award, Heart, Users } from "lucide-react"

export function About() {
  const { t } = useLanguage()

  const features = [
    {
      icon: Award,
      title: "Premium Quality",
      description: "Only the finest ingredients",
    },
    {
      icon: Heart,
      title: "Made with Love",
      description: "Every dish crafted with care",
    },
    {
      icon: Users,
      title: "Family Friendly",
      description: "Perfect for everyone",
    },
  ]

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative animate-fade-in-up">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/restaurant-chef-preparing-fried-chicken-in-modern-.jpg"
                  alt="ZingerSef Kitchen"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary rounded-2xl flex items-center justify-center shadow-xl">
                <div className="text-center text-primary-foreground">
                  <div className="text-3xl font-bold">5+</div>
                  <div className="text-sm">Years</div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">{t("aboutTitle")}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">{t("aboutText")}</p>

              {/* Features */}
              <div className="grid sm:grid-cols-3 gap-6 pt-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="text-center space-y-2 animate-scale-in"
                    style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                  >
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
