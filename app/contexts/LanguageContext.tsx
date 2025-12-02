"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ka" | "he";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [translations, setTranslations] = useState<Record<string, any>>({});

  useEffect(() => {
    // Load language from localStorage or default to 'en'
    const savedLanguage = localStorage.getItem("language") as Language;
    if (savedLanguage && ["en", "ka", "he"].includes(savedLanguage)) {
      setLanguageState(savedLanguage);
      // Update HTML lang attribute on initial load
      if (typeof document !== "undefined") {
        document.documentElement.lang = savedLanguage;
      }
    } else if (typeof document !== "undefined") {
      document.documentElement.lang = "en";
    }
  }, []);

  useEffect(() => {
    // Load translations for current language
    import(`../translations/${language}.json`)
      .then((module) => {
        setTranslations(module.default);
      })
      .catch((error) => {
        console.error("Failed to load translations:", error);
        // Fallback to English
        import(`../translations/en.json`)
          .then((module) => {
            setTranslations(module.default);
          });
      });
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
    // Update HTML lang attribute
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  };

  const t = (key: string): string => {
    const keys = key.split(".");
    let value: any = translations;
    
    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k];
      } else {
        return key; // Return key if translation not found
      }
    }
    
    return typeof value === "string" ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

