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
      <div className="wrap py-9 lg:py-16 grid lg:grid-cols-[1.45fr_1fr] gap-x-16 gap-y-10 items-center">
        <div className="flex flex-col items-start gap-6">
          {/* The tagline sits inside the h1 because it is the part that says
              what this page is about; the large line alone does not. */}
          <h1>
            <span className="block font-body font-medium text-base text-primary mb-4">
              {c.tagline}
            </span>{" "}
            <span className="block font-display font-normal text-[clamp(42px,5.6vw,80px)] leading-[1.05] tracking-[-0.025em] text-balance">
              {c.title}
            </span>
          </h1>
          <p className="text-[19px] leading-relaxed text-foreground/85 max-w-[520px]">{c.subtitle}</p>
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

        {/* The LCP element on a desktop, so fetched at high priority and never
            lazily. On a phone it is cropped a little higher, above the hands. */}
        <picture className="block w-full max-w-[430px] mx-auto">
          <source
            srcSet={`${portraitWebp} 560w, ${portraitWebpLarge} 1000w`}
            sizes="(min-width: 1024px) 400px, 90vw"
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
            className="w-full aspect-[4/5] lg:aspect-[2/3] object-cover object-top rounded-[clamp(20px,2.2vw,32px)]"
          />
        </picture>
      </div>
    </section>
  );
};

export default Hero;
