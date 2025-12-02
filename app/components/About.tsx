"use client";

import { useLanguage } from "../contexts/LanguageContext";
import Image from "next/image";

export default function About() {
  const { t } = useLanguage();
 
  return (
    <section
      id="about"
      className="min-h-screen bg-[#0a1a1a] relative overflow-hidden py-12 sm:py-16 md:py-20"
    >
      {/* Gradient background effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1a1a] via-[#0a1a1a] to-emerald-900/20" />
      <div className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-r from-emerald-400/10 via-transparent to-transparent" />

      {/* Main container */}
      <div className="relative mx-auto max-w-[1400px] p-2 sm:p-4">
        <div className="bg-[#0d2626] rounded-2xl sm:rounded-3xl overflow-hidden">
          <div className="px-4 sm:px-6 md:px-8 py-12 sm:py-16 lg:py-24">
            {/* Section Header */}
            <div className="text-center mb-8 sm:mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4 px-4">
                {t("about.title")}
              </h2>
              <div className="w-24 h-1 bg-emerald-400 mx-auto rounded-full"></div>
            </div>

            {/* Content Grid */}
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
              {/* Left Content - Image */}
              <div className="relative order-2 lg:order-1">
                <div className="relative rounded-xl sm:rounded-2xl overflow-hidden aspect-square max-w-sm sm:max-w-md mx-auto">
                  <Image
                    width={500}
                    height={500}
                    src="/George.png"
                    alt={t("about.imageAlt")}
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Decorative overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-400/20 to-transparent"></div>
                </div>
              </div>

              {/* Right Content - Text */}
              <div className="space-y-4 sm:space-y-6 order-1 lg:order-2">
                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white">
                    {t("about.subtitle")}
                  </h3>
                  <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
                    {t("about.description1")}
                  </p>
                  <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
                    {t("about.description2")}
                  </p>
                </div>

                {/* Skills/Features */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-4 sm:pt-6">
                  <div className="bg-[#1a3a3a] rounded-lg p-3 sm:p-4">
                    <div className="text-emerald-400 text-xl sm:text-2xl font-bold mb-2">
                      {t("about.experienceYears")}
                    </div>
                    <div className="text-gray-300 text-xs sm:text-sm">
                      {t("about.experienceLabel")}
                    </div>
                  </div>
                  <div className="bg-[#1a3a3a] rounded-lg p-3 sm:p-4">
                    <div className="text-emerald-400 text-xl sm:text-2xl font-bold mb-2">
                      {t("about.projectsCount")}
                    </div>
                    <div className="text-gray-300 text-xs sm:text-sm">
                      {t("about.projectsLabel")}
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="pt-2 sm:pt-4">
                  <a
                    href="#contact"
                    className="inline-block bg-emerald-400 hover:bg-emerald-500 text-[#0d2626] px-6 py-3 rounded-full font-medium transition-colors text-sm sm:text-base min-h-[44px] flex items-center justify-center"
                  >
                    {t("about.cta")}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

