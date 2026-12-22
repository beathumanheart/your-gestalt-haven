import { createContext, useContext, ReactNode } from "react";
import { useParams } from "react-router-dom";

export type Language = "en" | "ru";

const VALID_LANGS: Language[] = ["en", "ru"];

interface LanguageContextType {
  language: Language;
  /** Returns the path with the current language prefix. */
  langPath: (path: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const { lang } = useParams<{ lang: string }>();

  // If no lang param or invalid lang, default to English (root "/" = English)
  const language: Language = lang && VALID_LANGS.includes(lang as Language)
    ? (lang as Language)
    : "en";

  /**
   * Prefixes a route with the current language.
   *
   * The root case drops the slash: langPath("/") must be "/en", not "/en/".
   * The build writes one file per route, at /en.html, which the host serves
   * at /en — there is no /en/ any more, so a link to it would leave the
   * reader on a URL that 404s if they reload or share it.
   */
  const langPath = (path: string) => `/${language}${path === "/" ? "" : path}`;

  return (
    <LanguageContext.Provider value={{ language, langPath }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
