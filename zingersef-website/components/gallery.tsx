"use client"

import { useLanguage } from "@/components/language-provider"

export function Gallery() {
  const { t } = useLanguage()

  const images = [
    {
      src: "/delicious-fried-chicken-zinger-close-up.jpg",
      alt: "Zinger Burger",
    },
    {
      src: "/crispy-chicken-wings.png",
      alt: "Chicken Wings",
    },
    {
      src: "/restaurant-interior-modern-cozy.jpg",
      alt: "Restaurant Interior",
    },
    {
      src: "/broasted-chicken-golden-crispy.jpg",
      alt: "Broasted Chicken",
    },
    {
      src: "/happy-customers-eating-restaurant.jpg",
      alt: "Happy Customers",
    },
    {
      src: "/fresh-salad-bowl-colorful.jpg",
      alt: "Fresh Salad",
    },
  ]

  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">{t("galleryTitle")}</h2>
            <p className="text-lg text-muted-foreground text-pretty">{t("gallerySubtitle")}</p>
          </div>

          {/* Gallery Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-square overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
