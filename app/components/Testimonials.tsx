"use client";

import { useLanguage } from "../contexts/LanguageContext";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  text: string;
  avatar: string;
}

export default function Testimonials() {
  const { t } = useLanguage();

  const testimonials: Testimonial[] = [
    {
      id: "1",
      name: t("testimonials.testimonial1.name"),
      role: t("testimonials.testimonial1.role"),
      company: t("testimonials.testimonial1.company"),
      rating: 5,
      text: t("testimonials.testimonial1.text"),
      avatar: "👤",
    },
    {
      id: "2",
      name: t("testimonials.testimonial2.name"),
      role: t("testimonials.testimonial2.role"),
      company: t("testimonials.testimonial2.company"),
      rating: 5,
      text: t("testimonials.testimonial2.text"),
      avatar: "👤",
    },
    {
      id: "3",
      name: t("testimonials.testimonial3.name"),
      role: t("testimonials.testimonial3.role"),
      company: t("testimonials.testimonial3.company"),
      rating: 5,
      text: t("testimonials.testimonial3.text"),
      avatar: "👤",
    },
    {
      id: "4",
      name: t("testimonials.testimonial4.name"),
      role: t("testimonials.testimonial4.role"),
      company: t("testimonials.testimonial4.company"),
      rating: 5,
      text: t("testimonials.testimonial4.text"),
      avatar: "👤",
    },
    {
      id: "5",
      name: t("testimonials.testimonial5.name"),
      role: t("testimonials.testimonial5.role"),
      company: t("testimonials.testimonial5.company"),
      rating: 5,
      text: t("testimonials.testimonial5.text"),
      avatar: "👤",
    },
    {
      id: "6",
      name: t("testimonials.testimonial6.name"),
      role: t("testimonials.testimonial6.role"),
      company: t("testimonials.testimonial6.company"),
      rating: 5,
      text: t("testimonials.testimonial6.text"),
      avatar: "👤",
    },
  ];

  const StarRating = ({ rating }: { rating: number }) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${
              i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-600"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <section
      id="testimonials"
      className="min-h-screen bg-[#0a1a1a] relative overflow-hidden py-12 sm:py-16 md:py-20"
    >
      {/* Gradient background effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1a1a] via-[#0a1a1a] to-emerald-900/20" />
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-emerald-400/10 via-transparent to-transparent" />

      {/* Main container */}
      <div className="relative mx-auto max-w-[1400px] p-2 sm:p-4">
        <div className="bg-[#0d2626] rounded-2xl sm:rounded-3xl overflow-hidden">
          <div className="px-4 sm:px-6 md:px-8 py-12 sm:py-16 lg:py-24">
            {/* Section Header */}
            <div className="text-center mb-8 sm:mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4 px-4">
                {t("testimonials.title")}
              </h2>
              <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mb-6 px-4">
                {t("testimonials.subtitle")}
              </p>
              <div className="w-24 h-1 bg-emerald-400 mx-auto rounded-full"></div>
            </div>

            {/* Testimonials Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="group relative bg-[#1a3a3a] rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:bg-[#234848] transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-emerald-500/20 border border-transparent hover:border-emerald-500/30"
                >
                  {/* Rating */}
                  <div className="mb-3 sm:mb-4">
                    <StarRating rating={testimonial.rating} />
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-gray-300 mb-4 sm:mb-6 leading-relaxed italic text-sm sm:text-base">
                    "{testimonial.text}"
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center gap-3 sm:gap-4 pt-3 sm:pt-4 border-t border-gray-700">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-xl sm:text-2xl flex-shrink-0">
                      {testimonial.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-white text-sm sm:text-base font-semibold truncate">{testimonial.name}</div>
                      <div className="text-gray-400 text-xs sm:text-sm">
                        {testimonial.role}
                      </div>
                      <div className="text-emerald-400 text-xs mt-1 truncate">
                        {testimonial.company}
                      </div>
                    </div>
                  </div>

                  {/* Quote Icon */}
                  <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <svg
                      className="w-12 h-12 text-emerald-400"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 9.57-9.57v3.094c-2.25 0-4.5.75-4.5 3.75v3.391h5.25v7.886h-10.32zm-14.017 0v-7.391c0-5.704 3.748-9.57 9.57-9.57v3.094c-2.25 0-4.5.75-4.5 3.75v3.391h5.25v7.886h-10.32z" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Section */}
            <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              <div className="text-center p-4 sm:p-6 bg-[#1a3a3a] rounded-lg sm:rounded-xl">
                <div className="text-2xl sm:text-3xl font-bold text-emerald-400 mb-2">100+</div>
                <div className="text-gray-400 text-xs sm:text-sm">{t("testimonials.happyClients")}</div>
              </div>
              <div className="text-center p-4 sm:p-6 bg-[#1a3a3a] rounded-lg sm:rounded-xl">
                <div className="text-2xl sm:text-3xl font-bold text-emerald-400 mb-2">4.9/5</div>
                <div className="text-gray-400 text-xs sm:text-sm">{t("testimonials.averageRating")}</div>
              </div>
              <div className="text-center p-4 sm:p-6 bg-[#1a3a3a] rounded-lg sm:rounded-xl">
                <div className="text-2xl sm:text-3xl font-bold text-emerald-400 mb-2">50+</div>
                <div className="text-gray-400 text-xs sm:text-sm">{t("testimonials.projects")}</div>
              </div>
              <div className="text-center p-4 sm:p-6 bg-[#1a3a3a] rounded-lg sm:rounded-xl">
                <div className="text-2xl sm:text-3xl font-bold text-emerald-400 mb-2">98%</div>
                <div className="text-gray-400 text-xs sm:text-sm">{t("testimonials.satisfaction")}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

