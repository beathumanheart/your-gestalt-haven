import portraitWebp from "@/assets/genia-home-560.webp";
import portraitWebpLarge from "@/assets/genia-home-1000.webp";
import portraitJpg from "@/assets/genia-home-560.jpg";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { heroEN, heroRU } from "@/content/hero";
import { ctaLabel, navigationEN, navigationRU } from "@/content/navigation";
import { trackBookNowClick } from "@/hooks/useBookingAnalytics";

const Hero = () => {
  const { language, langPath } = useLanguage();
  const navigate = useNavigate();
  const c = language === "ru" ? heroRU : heroEN;
  const nav = language === "ru" ? navigationRU : navigationEN;

  return (
    <section id="hero" className="panel bg-secondary">
      <div className="wrap intro py-8 sm:py-10 lg:py-16">
        {/* The tagline sits inside the h1 because it is the part that says
            what this page is about; the large line alone does not. */}
        <h1 className="intro-title">
          <span className="block font-body font-medium text-[14px] sm:text-base leading-snug text-primary mb-2.5 sm:mb-4">
            {c.tagline}
          </span>{" "}
          {/* Russian is set smaller up to 1024px: «Пространство,» is one long
              word and has to fit beside the photo. */}
          <span
            className={`block font-display font-normal leading-[1.05] tracking-[-0.025em] lg:text-[clamp(54px,5.6vw,80px)] text-balance ${
              language === "ru" ? "text-[clamp(21px,6.9vw,54px)]" : "text-[clamp(28px,8.6vw,56px)]"
            }`}
          >
            {c.title}
          </span>
        </h1>

        {/* The LCP element on a desktop, so fetched at high priority and never
            lazily. */}
        <picture className="intro-photo block w-full max-w-[430px] justify-self-end">
          <source
            srcSet={`${portraitWebp} 560w, ${portraitWebpLarge} 1000w`}
            sizes="(min-width: 1100px) 430px, 36vw"
            type="image/webp"
          />
          <img
            src={portraitJpg}
            alt={c.imageAlt}
            width={560}
            height={840}
            // Lowercase, via spread: React 18.3 does not map the camelCase
            // `fetchPriority` prop and warns in the console on every render,
            // even though it still reaches the DOM. @types/react does type the
            // camelCase form, so the spread is what satisfies both — a case of
            // tsc and the browser disagreeing, see docs/writing-guards.md.
            {...{ fetchpriority: "high" }}
            decoding="async"
            className="w-full aspect-[2/3] object-cover rounded-[clamp(16px,2.2vw,32px)]"
          />
        </picture>

        <div className="intro-body flex flex-col items-start gap-6">
          <p className="text-lg lg:text-[19px] leading-relaxed text-foreground/85 max-w-[520px]">{c.subtitle}</p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => { trackBookNowClick("hero"); navigate(langPath("/#contact")); }}
              className="btn-primary text-[17px]"
            >
              {ctaLabel(nav)}
            </button>
            <button onClick={() => navigate(langPath("/#shelf"))} className="btn-outline text-[17px]">
              {c.learnMore}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
