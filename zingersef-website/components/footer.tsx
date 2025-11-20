"use client"

import { useLanguage } from "@/components/language-provider"
import { Facebook, Instagram } from "lucide-react"

export function Footer() {
  const { t } = useLanguage()

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com/zingersef", label: "Facebook" },
    { icon: Instagram, href: "https://www.instagram.com/zingersef_sarajevo?igsh=OWh2cnBpcHA0NW43", label: "Instagram" },
  ]

  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <img src="/LOGO2.png" alt="Logo" className="w-12 h-12 object-contain" />
              </div>
              <p className="text-secondary-foreground/80">{t("heroSubtitle")}</p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold">{t("menu")}</h3>
              <nav className="flex flex-col gap-2">
                <a href="#home" className="text-secondary-foreground/80 hover:text-primary transition-colors">
                  {t("home")}
                </a>
                <a href="#about" className="text-secondary-foreground/80 hover:text-primary transition-colors">
                  {t("about")}
                </a>
                <a href="#menu" className="text-secondary-foreground/80 hover:text-primary transition-colors">
                  {t("menu")}
                </a>
                <a href="#contact" className="text-secondary-foreground/80 hover:text-primary transition-colors">
                  {t("contact")}
                </a>
              </nav>
            </div>

            {/* Social Media */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold">{t("followUs")}</h3>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
              <div className="pt-4">
                <p className="text-sm text-secondary-foreground/80">Stupska 6, Sarajevo 71000</p>
                <a
                  href="tel:+38762414758"
                  onClick={(e) => {
                    try {
                      window.location.href = 'tel:+38762414758'
                    } catch (err) {
                      // fallback
                    }
                  }}
                  className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors"
                >
                  +387 62 414 758
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-secondary-foreground/10 pt-8 text-center">
            <p className="text-sm text-secondary-foreground/60">
              © {new Date().getFullYear()} ZingerSef. {t("allRightsReserved")}.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
