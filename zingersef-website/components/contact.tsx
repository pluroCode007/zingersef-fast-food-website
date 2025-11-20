"use client"

import type React from "react"

import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone } from "lucide-react"

export function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">{t("contactTitle")}</h2>
            <p className="text-lg text-muted-foreground text-pretty">{t("contactSubtitle")}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Address Card */}
            <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 flex flex-col items-center text-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">{t("visitUs")}</h3>
                <a href="https://maps.google.com/?q=ZingerSef" target="_blank" rel="noopener noreferrer" className="text-lg text-primary font-semibold hover:underline">
                  {t("address")}
                </a>
              </CardContent>
            </Card>
            {/* Call Card */}
            <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 flex flex-col items-center text-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">{t("callUs")}</h3>
                <a
                  href="tel:+38762414758"
                  onClick={(e) => {
                    try {
                      window.location.href = 'tel:+38762414758'
                    } catch (err) {
                      // fallback to anchor
                    }
                  }}
                  className="text-lg text-primary font-semibold hover:underline"
                >
                  +387 62 414 758
                </a>
              </CardContent>
            </Card>
            {/* Google Maps Card */}
            <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
              <CardContent className="p-0 flex flex-col items-center text-center">
                <div className="w-full h-64 rounded-lg overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1212.345678901234!2d18.4131!3d43.8564!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDUxJzQzLjAiTiAxOMKwMjQnMjAuMCJF!5e0!3m2!1sen!2sba!4v1697777777777"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
