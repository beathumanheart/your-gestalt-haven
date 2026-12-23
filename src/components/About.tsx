import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { aboutEN, aboutRU } from "@/content/about";

/** Two paragraphs about Genia on the homepage; the rest is on /about. */
const About = () => {
  const { language, langPath } = useLanguage();
  const c = language === "ru" ? aboutRU : aboutEN;

  return (
    <section id="about" className="panel bg-card scroll-mt-24 mt-[clamp(8px,1.6vw,24px)]">
      <div className="wrap band grid md:grid-cols-[1fr_1.2fr] gap-x-[clamp(32px,5vw,72px)] gap-y-6">
        <h2 className="heading-section">{c.teaserTitle}</h2>
        <div className="flex flex-col items-start gap-4 text-[19px] leading-relaxed text-muted-foreground max-w-[620px]">
          {c.teaser.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Link to={langPath("/about")} className="link-action text-primary">
            {c.more}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;
