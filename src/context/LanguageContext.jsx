import React, { useState, useEffect } from 'react';
import { TRANSLATIONS } from '../data/translations';
import { LanguageContext } from './useLanguage';

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('chavez_lang');
      if (saved === 'es' || saved === 'en') return saved;
      if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('es')) {
        return 'es';
      }
    } catch {
      // Ignore storage restrictions
    }
    return 'en';
  });

  useEffect(() => {
    try {
      localStorage.setItem('chavez_lang', lang);
    } catch {
      // Ignore storage restrictions
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'es' : 'en'));
  const t = TRANSLATIONS[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
