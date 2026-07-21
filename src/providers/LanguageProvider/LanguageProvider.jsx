// src/providers/LanguageProvider/LanguageProvider.jsx
import { useState, useEffect, useMemo } from "react";
import { LanguageContext, createTranslator } from "./LanguageContext.js";

/**
 * LanguageProvider
 *
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.defaultLocale="en"]             — initial locale
 * @param {Record<string, object>} [props.translations={}] — locale → key/value map
 */
export function LanguageProvider({
  children,
  defaultLocale = "en",
  translations = {},
}) {
  const [language, setLanguage] = useState(() => {
    try {
      return window.localStorage.getItem("language") || defaultLocale;
    } catch {
      return defaultLocale;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("language", language);
    } catch {
      // Ignore storage failures (e.g. private mode or blocked storage)
    }
  }, [language]);

  const t = useMemo(
    () => createTranslator(language, translations),
    [language, translations],
  );

  const value = useMemo(
    () => ({ language, setLanguage, t }),
    [language, t],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}
