"use client"

import { useLanguage } from "@/components/language-provider"
import { Card, CardContent } from "@/components/ui/card"
import { Clock } from "lucide-react"

export function Hours() {
  const { t } = useLanguage()

  const schedule = [
    {
      days: t("weekdays"),
      hours: t("weekdaysTime"),
    },
    {
      days: t("weekends"),
      hours: t("weekendsTime"),
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Clock className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">{t("hoursTitle")}</h2>
          </div>

          {/* Schedule */}
          <div className="grid md:grid-cols-2 gap-6">
            {schedule.map((item, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8 text-center space-y-4">
                  <h3 className="text-2xl font-bold text-foreground">{item.days}</h3>
                  <p className="text-3xl font-bold text-primary">{item.hours}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
