import { createContext, useContext, useState } from 'react';
import { esTexts } from '../i18n/es';
import { enTexts } from '../i18n/en';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('es');
  const texts = lang === 'es' ? esTexts : enTexts;

  return (
    <LanguageContext.Provider value={{ lang, setLang, texts }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

