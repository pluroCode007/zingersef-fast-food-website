"use client"

import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface MenuItem {
  name: string
  description: string
  price: string
  image: string
  category: string
}

export function Menu() {
  const { t } = useLanguage()
  const [activeCategory, setActiveCategory] = useState("all")

  const categories = [
    { id: "all", label: "All" },
    { id: "burgerDan", label: t("burgerDan") },
    { id: "zinger", label: t("zinger") },
    { id: "broastedWings", label: t("broastedWings") },
    { id: "plates", label: t("plates") },
    { id: "salads", label: t("salads") },
    { id: "drinks", label: t("drinks") },
  ]

  const menuItems: MenuItem[] = [
    {
      name: "Classic Zinger",
      description: "Crispy fried chicken with special sauce",
      price: "8.00 KM",
      image: "/crispy-fried-chicken-burger-zinger.jpg",
      category: "zinger",
    },
    {
      name: "Spicy Zinger",
      description: "Extra spicy with jalapeños",
      price: "9.00 KM",
      image: "/spicy-fried-chicken-burger-with-jalape-os.jpg",
      category: "zinger",
    },
    {
      name: "Mega Burger",
      description: "Double patty with cheese and bacon",
      price: "12.00 KM",
      image: "/double-burger-with-cheese-and-bacon.jpg",
      category: "burgerDan",
    },
    {
      name: "Chicken Wings (6pc)",
      description: "Crispy wings with your choice of sauce",
      price: "10.00 KM",
      image: "/crispy-chicken-wings-with-sauce.jpg",
      category: "broastedWings",
    },
    {
      name: "Broasted Chicken",
      description: "Half chicken, perfectly seasoned",
      price: "15.00 KM",
      image: "/broasted-fried-chicken-half.jpg",
      category: "broastedWings",
    },
    {
      name: "Family Plate",
      description: "Mixed platter for 4 people",
      price: "45.00 KM",
      image: "/family-platter-fried-chicken-mixed.jpg",
      category: "plates",
    },
    {
      name: "Caesar Salad",
      description: "Fresh romaine with parmesan",
      price: "7.00 KM",
      image: "/caesar-salad-fresh.jpg",
      category: "salads",
    },
    {
      name: "Coca Cola",
      description: "0.5L bottle",
      price: "2.50 KM",
      image: "/classic-coca-cola.png",
      category: "drinks",
    },
  ]

  const filteredItems =
    activeCategory === "all" ? menuItems : menuItems.filter((item) => item.category === activeCategory)

  return (
    <section id="menu" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">{t("menuTitle")}</h2>
            <p className="text-lg text-muted-foreground text-pretty">{t("menuSubtitle")}</p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in-up">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                className="transition-all hover:scale-105"
              >
                {category.label}
              </Button>
            ))}
          </div>

          {/* Menu Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-0">
                  {/* Image */}
                  <div className="aspect-square overflow-hidden bg-muted">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>
                      <span className="text-primary font-bold text-lg whitespace-nowrap">{item.price}</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
