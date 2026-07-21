// src/providers/LanguageProvider/LanguageContext.js
import { createContext, useContext } from "react";

/**
 * createTranslator — builds a t() function for the given language.
 * @param {string} language
 * @param {Record<string, object>} translations — map of locale → key-value pairs
 */
export function createTranslator(language = "en", translations = {}) {
  return (key, options = {}) => {
    const keys = key.split(".");
    let value = translations[language] || translations.en || {};

    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }

    if (value === undefined) return key;

    // Plural support
    if (options.count !== undefined && options.count !== 1) {
      const pluralKeys = [...keys];
      pluralKeys[pluralKeys.length - 1] += "_plural";

      let pluralValue = translations[language] || translations.en || {};
      for (const k of pluralKeys) {
        pluralValue = pluralValue?.[k];
        if (pluralValue === undefined) break;
      }

      if (pluralValue !== undefined) value = pluralValue;
    }

    // Interpolation — count
    if (options.count !== undefined) {
      value = value.replace(/\{\{count\}\}/g, String(options.count));
    }

    // Interpolation — all other options
    Object.entries(options).forEach(([k, v]) => {
      if (k === "count") return;
      value = value.replace(new RegExp(`\\{\\{${k}\\}\\}`, "g"), String(v));
    });

    return value;
  };
}

export const LanguageContext = createContext({
  language: "en",
  setLanguage: () => {},
  t: createTranslator("en"),
});

export const useLanguage = () => useContext(LanguageContext);
