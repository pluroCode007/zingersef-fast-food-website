"use client"

import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, QrCode } from "lucide-react"

export function Order() {
  const { t } = useLanguage()

  return (
    <section id="order" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">{t("orderTitle")}</h2>
            <p className="text-lg text-muted-foreground text-pretty">{t("orderSubtitle")}</p>
          </div>

          <div className="flex justify-center">
            {/* Call to Order */}
            <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 animate-scale-in">
              <CardContent className="p-8 text-center space-y-6">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Phone className="h-10 w-10 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{t("callToOrder")}</h3>
                  <p className="text-muted-foreground mb-6">Call us directly for quick orders</p>
                  <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                    <a
                      href="tel:+38762414758"
                      onClick={(e) => {
                        try {
                          window.location.href = 'tel:+38762414758'
                        } catch (err) {
                          // let href handle it
                        }
                      }}
                    >
                      <Phone className="mr-2 h-5 w-5" />
                      +387 62 414 758
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* QR Code */}
            
          </div>
        </div>
      </div>
    </section>
  )
}
