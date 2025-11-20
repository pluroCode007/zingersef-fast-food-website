"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Language = "en" | "ar" | "bs"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Navigation
    home: "Home",
    about: "About",
    menu: "Menu",
    gallery: "Gallery",
    order: "Order",
    contact: "Contact",

    // Hero
    heroTagline: "Taste the King of Flavor",
    heroSubtitle: "Premium fried chicken, made fresh daily",
    orderNow: "Order Now",
    viewMenu: "View Menu",
    scanQR: "Scan QR Code",

    // About
    aboutTitle: "About ZingerSef",
    aboutText:
      "At ZingerSef, we pride ourselves on serving the most delicious, crispy, and juicy fried chicken in Sarajevo. Using only the finest ingredients and our secret blend of spices, every bite is an experience you won't forget.",

    // Menu
    menuTitle: "Our Menu",
    menuSubtitle: "Explore our delicious offerings",

    // Gallery
    galleryTitle: "Gallery",
    gallerySubtitle: "See what makes us special",

    // Order
    orderTitle: "Order Now",
    orderSubtitle: "Get your favorite Zinger delivered",
    callToOrder: "Call to Order",
    scanForMenu: "Scan for Menu",

    // Hours
    hoursTitle: "Opening Hours",
    weekdays: "Monday - Friday",
    weekdaysTime: "8:30 AM - 1:00 AM",
    weekends: "Saturday - Sunday",
    weekendsTime: "9:00 AM - 1:00 AM",

    // Contact
    contactTitle: "Contact Us",
    contactSubtitle: "Visit us or get in touch",
    address: "Address",
    phone: "Phone",
    yourName: "Your Name",
    yourEmail: "Your Email",
    yourMessage: "Your Message",
    sendMessage: "Send Message",

    // Footer
    followUs: "Follow Us",
    allRightsReserved: "All rights reserved",

    // Menu Categories
    burgerDan: "Burger Dan",
    zinger: "Zinger",
    broastedWings: "Broasted & Wings",
    other: "Other",
    falafel: "Falafel",
    plates: "Plates",
    salads: "Salads",
    sauces: "Sauces",
    addons: "Add-ons",
    drinks: "Drinks",
  },
  ar: {
    // Navigation
    home: "الرئيسية",
    about: "من نحن",
    menu: "القائمة",
    gallery: "المعرض",
    order: "اطلب",
    contact: "اتصل بنا",

  // Hero
  heroTagline: "استمتع بملك النكهة",
    heroSubtitle: "دجاج مقلي فاخر، طازج يومياً",
    orderNow: "اطلب الآن",
    viewMenu: "عرض القائمة",
    scanQR: "امسح رمز الاستجابة السريعة",

    // About
    aboutTitle: "عن زنجر سيف",
    aboutText:
      "في زنجر سيف، نفخر بتقديم ألذ وأقرمش وأشهى دجاج مقلي في سراييفو. باستخدام أفضل المكونات ومزيجنا السري من التوابل، كل قضمة هي تجربة لن تنساها.",

    // Menu
    menuTitle: "قائمتنا",
    menuSubtitle: "استكشف عروضنا اللذيذة",

    // Gallery
    galleryTitle: "المعرض",
    gallerySubtitle: "شاهد ما يجعلنا مميزين",

    // Order
    orderTitle: "اطلب الآن",
    orderSubtitle: "احصل على زنجرك المفضل مع التوصيل",
    callToOrder: "اتصل للطلب",
    scanForMenu: "امسح للقائمة",

    // Hours
    hoursTitle: "ساعات العمل",
    weekdays: "الاثنين - الجمعة",
    weekdaysTime: "8:30 صباحاً - 1:00 صباحاً",
    weekends: "السبت - الأحد",
    weekendsTime: "9:00 صباحاً - 1:00 صباحاً",

    // Contact
    contactTitle: "اتصل بنا",
    contactSubtitle: "قم بزيارتنا أو تواصل معنا",
    address: "العنوان",
    phone: "الهاتف",
    yourName: "اسمك",
    yourEmail: "بريدك الإلكتروني",
    yourMessage: "رسالتك",
    sendMessage: "إرسال الرسالة",

    // Footer
    followUs: "تابعنا",
    allRightsReserved: "جميع الحقوق محفوظة",

    // Menu Categories
    burgerDan: "برجر دان",
    zinger: "زنجر",
    broastedWings: "بروستد وأجنحة",
    other: "أخرى",
    falafel: "فلافل",
    plates: "أطباق",
    salads: "سلطات",
    sauces: "صلصات",
    addons: "إضافات",
    drinks: "مشروبات",
  },
  bs: {
    // Navigation
    home: "Početna",
    about: "O nama",
    menu: "Meni",
    gallery: "Galerija",
    order: "Naruči",
    contact: "Kontakt",

  // Hero
  heroTagline: "Okusi kralja okusa",
    heroSubtitle: "Premium pržena piletina, svježa svaki dan",
    orderNow: "Naruči Sada",
    viewMenu: "Pogledaj Meni",
    scanQR: "Skeniraj QR Kod",

    // About
    aboutTitle: "O ZingerSef-u",
    aboutText:
      "U ZingerSef-u ponosni smo što služimo najukusniju, hrskavu i sočnu prženu piletinu u Sarajevu. Koristeći samo najfinije sastojke i našu tajnu mješavinu začina, svaki zalogaj je iskustvo koje nećete zaboraviti.",

    // Menu
    menuTitle: "Naš Meni",
    menuSubtitle: "Istražite našu ukusnu ponudu",

    // Gallery
    galleryTitle: "Galerija",
    gallerySubtitle: "Pogledajte šta nas čini posebnim",

    // Order
    orderTitle: "Naruči Sada",
    orderSubtitle: "Dobijte svoj omiljeni Zinger s dostavom",
    callToOrder: "Pozovi za Narudžbu",
    scanForMenu: "Skeniraj za Meni",

    // Hours
    hoursTitle: "Radno Vrijeme",
    weekdays: "Ponedjeljak - Petak",
    weekdaysTime: "8:30 - 01:00",
    weekends: "Subota - Nedjelja",
    weekendsTime: "9:00 - 01:00",

    // Contact
    contactTitle: "Kontaktirajte Nas",
    contactSubtitle: "Posjetite nas ili se javite",
    address: "Adresa",
    phone: "Telefon",
    yourName: "Vaše Ime",
    yourEmail: "Vaš Email",
    yourMessage: "Vaša Poruka",
    sendMessage: "Pošalji Poruku",

    // Footer
    followUs: "Pratite Nas",
    allRightsReserved: "Sva prava zadržana",

    // Menu Categories
    burgerDan: "Burger Dan",
    zinger: "Zinger",
    broastedWings: "Broasted & Krila",
    other: "Ostalo",
    falafel: "Falafel",
    plates: "Tanjiri",
    salads: "Salate",
    sauces: "Sosevi",
    addons: "Dodaci",
    drinks: "Pića",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("bs")

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
