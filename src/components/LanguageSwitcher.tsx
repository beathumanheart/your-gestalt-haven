import { Link, useLocation } from "react-router-dom";
import { STATIC_ROUTES } from "@/config/pageMetadata";
import { useLanguage, type Language } from "@/contexts/LanguageContext";

const LANGS: { code: Language; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
];

/**
 * The same page in the given language.
 *
 * A page written in one language only leads to the other language's homepage:
 * there is no counterpart, and a link to one would send crawlers to a 404.
 * Never ends in a slash, see langPath.
 */
const pathInLanguage = (pathname: string, lang: Language): string => {
  const path = pathname.replace(/^\/(en|ru)(?=\/|$)/, "").replace(/\/+$/, "");
  const langs = STATIC_ROUTES.find((route) => route.path === path)?.langs;
  return langs && !langs.includes(lang) ? `/${lang}` : `/${lang}${path}`;
};

/** Real links, not buttons, so that crawlers can follow them to the other language. */
const LanguageSwitcher = () => {
  const { language } = useLanguage();
  const { pathname } = useLocation();

  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center gap-0.5 p-1 rounded-full border border-border/50 bg-background/50 backdrop-blur-sm font-body text-[13px]"
    >
      {LANGS.map(({ code, label }) => {
        const active = language === code;
        return (
          <Link
            key={code}
            to={pathInLanguage(pathname, code)}
            lang={code}
            aria-current={active ? "true" : undefined}
            aria-label={code === "ru" ? "Русский" : "English"}
            className={
              active
                ? "px-3 py-[5px] rounded-full bg-background text-foreground font-medium shadow-[0_1px_3px_hsl(var(--foreground)/0.08)]"
                : "px-3 py-[5px] rounded-full text-muted-foreground hover:bg-secondary/60 hover:text-foreground transition-colors cursor-pointer"
            }
          >
            {label}
          </Link>
        );
      })}
    </div>
  );
};

export default LanguageSwitcher;
