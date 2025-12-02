"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";

export default function MobileMenu() {
  const { t, language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Prevent body scroll when menu is open
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navLinks = [
    { href: "#work", label: t("nav.work") },
    { href: "#testimonials", label: t("nav.testimonials") },
    { href: "#about", label: t("nav.about") },
    { href: "#contact", label: t("hero.contactUs") },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden flex flex-col gap-1.5 p-2 -mr-2"
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        <span
          className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
            isOpen ? "rotate-45 translate-y-2" : ""
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
            isOpen ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
            isOpen ? "-rotate-45 -translate-y-2" : ""
          }`}
        />
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />
          <div
            className={`fixed top-0 right-0 h-full w-80 bg-[#0d2626] z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
              isOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="flex flex-col h-full p-6">
              {/* Close Button */}
              <div className="flex justify-end mb-8">
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-white hover:text-emerald-400 transition-colors"
                  aria-label="Close menu"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="text-white text-lg font-medium py-3 px-4 rounded-lg hover:bg-[#1a3a3a] hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              {/* Language Switcher */}
              <div className="mt-6 pt-6 border-t border-gray-700">
                <h3 className="text-gray-400 text-sm font-medium mb-4 px-4 uppercase tracking-wide">
                  {language === "en" ? "Language" : language === "ka" ? "ენა" : "שפה"}
                </h3>
                <div className="flex gap-3 px-4">
                  {[
                    { code: "en" as const, name: "English", flag: "🇬🇧" },
                    { code: "ka" as const, name: "ქართული", flag: "🇬🇪" },
                    { code: "he" as const, name: "עברית", flag: "🇮🇱" },
                  ].map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                      }}
                      className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors min-h-[48px] flex items-center justify-center gap-2 ${
                        language === lang.code
                          ? "bg-emerald-500 text-white"
                          : "bg-[#1a3a3a] text-gray-300 hover:bg-[#234848] hover:text-white"
                      }`}
                      aria-label={`Switch to ${lang.name}`}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <span className="text-sm">{lang.code.toUpperCase()}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="mt-auto pt-8 border-t border-gray-700">
                <a
                  href="tel:+972524186300"
                  className="flex items-center gap-3 text-gray-300 py-3 hover:text-emerald-400 transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span className="text-sm">+972524186300</span>
                </a>
                <a
                  href="mailto:Giorgimachaidze51@gmail.com"
                  className="flex items-center gap-3 text-gray-300 py-3 hover:text-emerald-400 transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="text-sm break-all">
                    Giorgimachaidze51@gmail.com
                  </span>
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

