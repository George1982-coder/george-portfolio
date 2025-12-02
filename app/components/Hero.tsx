"use client";

import Image from "next/image";
import { useLanguage } from "../contexts/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#0a1a1a] relative overflow-hidden">
      {/* Gradient background effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1a1a] via-[#0a1a1a] to-emerald-900/20" />
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-emerald-400/10 via-transparent to-transparent" />

      {/* Main container with rounded corners */}
      <div className="relative mx-auto max-w-[1400px] p-2 sm:p-4">
        <div className="bg-[#0d2626] rounded-2xl sm:rounded-3xl overflow-hidden min-h-[90vh]">
          {/* Header */}
          <header className="flex items-center justify-between px-4 sm:px-6 md:px-8 py-4 sm:py-5">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                <span className="w-2 h-5 bg-emerald-400 rounded-sm"></span>
                <span className="w-2 h-5 bg-emerald-400 rounded-sm"></span>
              </div>
              <span className="text-white text-lg sm:text-xl font-semibold">George</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              <a
                href="#work"
                className="text-gray-300 hover:text-white transition-colors text-sm scroll-smooth"
              >
                {t("nav.work")}
              </a>
              <a
                href="#testimonials"
                className="text-gray-300 hover:text-white transition-colors text-sm scroll-smooth"
              >
                {t("nav.testimonials")}
              </a>
              <a
                href="#about"
                className="text-gray-300 hover:text-white transition-colors text-sm scroll-smooth"
              >
                {t("nav.about")}
              </a>
            </nav>

            {/* Language Switcher, Contact Button, and Mobile Menu */}
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="hidden sm:block">
                <LanguageSwitcher />
              </div>
              <a
                href="#contact"
                className="hidden sm:inline-block bg-emerald-500 hover:bg-emerald-600 text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors scroll-smooth"
              >
                {t("hero.contactUs")}
              </a>
              <MobileMenu />
            </div>
          </header>

          {/* Hero Section */}
          <section className="px-4 sm:px-6 md:px-8 pt-8 sm:pt-12 md:pt-16 pb-8 sm:pb-12 grid lg:grid-cols-2 gap-6 sm:gap-8 items-center">
            {/* Left Content */}
            <div className="space-y-4 sm:space-y-6 order-2 lg:order-1">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight whitespace-pre-line">
                {t("hero.title")}
              </h1>

              <p className="text-gray-400 text-base sm:text-lg max-w-md leading-relaxed">
                {t("hero.description")}
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                <button className="bg-emerald-400 hover:bg-emerald-500 text-[#0d2626] px-6 py-3 sm:py-3 rounded-full font-medium transition-colors text-sm sm:text-base min-h-[44px]">
                  {t("hero.bookCall")}
                </button>
                <button className="bg-[#1a3a3a] hover:bg-[#234848] text-white px-6 py-3 sm:py-3 rounded-full font-medium transition-colors text-sm sm:text-base min-h-[44px]">
                  {t("hero.learnMore")}
                </button>
              </div>
            </div>

            {/* Right Content - Image */}
            <div className="relative order-1 lg:order-2">
              <div className="relative w-full max-w-sm sm:max-w-md mx-auto lg:ml-auto">
                <div className="relative rounded-xl sm:rounded-2xl overflow-hidden aspect-[3/4]">
                  <Image
                    width={500}
                    height={667}
                    src="/George.png"
                    alt="George Machaidze"
                    priority
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
