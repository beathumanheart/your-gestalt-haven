import portraitWebp from "@/assets/genia-about-560.webp";
import portraitWebpLarge from "@/assets/genia-about-960.webp";
import portraitJpg from "@/assets/genia-about-560.jpg";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import Credentials from "@/components/Credentials";
import PageMeta from "@/components/PageMeta";
import { ABOUT_TEXT } from "@/config/pageMetadata";
import { aboutEN, aboutRU } from "@/content/about";
import { ctaLabel, navigationEN, navigationRU } from "@/content/navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackBookNowClick } from "@/hooks/useBookingAnalytics";

/** Who Genia is: the person first, the training for whoever wants it. */
const About = () => {
  const { language, langPath } = useLanguage();
  const navigate = useNavigate();
  const c = language === "ru" ? aboutRU : aboutEN;
  const nav = language === "ru" ? navigationRU : navigationEN;

  return (
    <>
      <PageMeta {...ABOUT_TEXT} canonicalPath={`/${language}/about`} />
      <Header />
      <main className="pt-20 lg:pt-24">
        <section className="wrap intro intro-photo-first pt-6 pb-16 lg:pb-24">
          <h1 className="intro-title font-normal text-[clamp(26px,8vw,46px)] lg:text-[clamp(46px,4.6vw,68px)] leading-[1.06] tracking-[-0.025em] text-balance">
            {c.title}
          </h1>
          <picture className="intro-photo block w-full max-w-[480px]">
            <source
              srcSet={`${portraitWebp} 560w, ${portraitWebpLarge} 960w`}
              sizes="(min-width: 1100px) 440px, 40vw"
              type="image/webp"
            />
            <img
              src={portraitJpg}
              alt={c.imageAlt}
              width={560}
              height={671}
              {...{ fetchpriority: "high" }}
              decoding="async"
              className="w-full aspect-[3/4] sm:aspect-[5/6] object-cover rounded-[clamp(16px,2.2vw,32px)]"
            />
          </picture>
          <div className="intro-body flex flex-col items-start gap-5 max-w-[620px]">
            <p className="text-[21px] leading-relaxed">{c.lead}</p>
            {c.paragraphs.map((p) => (
              <p key={p} className="text-[19px] leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
            <button
              onClick={() => { trackBookNowClick("about"); navigate(langPath("/about#contact")); }}
              className="btn-primary text-[17px]"
            >
              {ctaLabel(nav)}
            </button>
          </div>
        </section>

        <section className="panel bg-secondary">
          <div className="wrap band grid md:grid-cols-[1fr_1.25fr] gap-x-[clamp(32px,5vw,72px)] gap-y-6">
            <h2 className="heading-section">{c.talkTitle}</h2>
            <div className="space-y-4 text-[19px] leading-relaxed text-foreground/85 max-w-[620px]">
              {c.talk.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section id="credentials" className="wrap band grid md:grid-cols-[1fr_1.25fr] gap-x-[clamp(32px,5vw,72px)] gap-y-8 scroll-mt-10">
          <div>
            <h2 className="heading-section">{c.knowMoreTitle}</h2>
            <p className="text-lg text-muted-foreground mt-4">{c.knowMoreLead}</p>
          </div>
          <Credentials />
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default About;
