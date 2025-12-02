"use client";

import { useLanguage } from "../contexts/LanguageContext";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const languages = [
    { code: "en" as const, name: "English", flag: "🇬🇧" },
    { code: "ka" as const, name: "ქართული", flag: "🇬🇪" },
    { code: "he" as const, name: "עברית", flag: "🇮🇱" },
  ];

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={`px-2 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors min-h-[36px] sm:min-h-[40px] min-w-[36px] sm:min-w-[40px] flex items-center justify-center ${
            language === lang.code
              ? "bg-emerald-500 text-white"
              : "bg-[#1a3a3a] text-gray-300 hover:bg-[#234848] hover:text-white"
          }`}
          title={lang.name}
          aria-label={`Switch to ${lang.name}`}
        >
          <span className="mr-0.5 sm:mr-1 text-sm sm:text-base">{lang.flag}</span>
          <span className="hidden sm:inline">{lang.code.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}


