import { useLanguage } from "@/contexts/LanguageContext";
import { approachEN, approachRU } from "@/content/approach";

const Approach = () => {
  const { language } = useLanguage();
  const c = language === "ru" ? approachRU : approachEN;

  return (
    <section id="approach" className="section-padding">
      <div className="container-narrow">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-body text-sm uppercase tracking-[0.2em] text-primary mb-4">
            {c.label}
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-8 leading-tight">
            {c.title1} <span className="italic">{c.title2}</span>
          </h2>
          <div className="space-y-5 font-body text-muted-foreground leading-relaxed">
            {c.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Approach;
