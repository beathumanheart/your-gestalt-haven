import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import { TAKE_TEXT } from "@/config/pageMetadata";
import { takeEN, takeRU, type TakeItem } from "@/content/take";

/* The map page needs width for the wheel. This one is a list of four cards and
   reads badly at that measure, so it gets its own narrower container. */
const STYLES = `
.tk-root { max-width: 980px; margin: 0 auto; padding: clamp(26px,4vw,60px) clamp(18px,4vw,40px) 80px; }
.tk-intro { max-width: 60ch; }
.tk-grid { display: grid; grid-template-columns: minmax(0,1fr); gap: 20px; align-items: stretch; margin: clamp(28px,4vw,40px) 0 0; }
/* Fixed two-up, not auto-fit: four cards must never spread into one row. */
@media (min-width: 700px) { .tk-grid { grid-template-columns: repeat(2, minmax(0,1fr)); } }
.tk-card { display: flex; flex-direction: column; height: 100%; padding: 24px 28px; border-radius: 16px; background: #F5F6F1; border: 1px solid #C6CEBF; text-decoration: none; color: inherit; }
.tk-card-title { font-family: Fraunces,Literata,Georgia,serif; font-weight: 400; font-size: 19px; line-height: 1.16; margin: 10px 0 0; color: #232A21; }
@media (min-width: 700px) { .tk-card-title { font-size: 22px; } }
/* Only a card with a page is a link, so only a live card reacts to the pointer. The
   status badge is what mutes the others — not a dimmed card. */
a.tk-card { transition: border-color .3s ease, transform .3s ease, box-shadow .3s ease; }
a.tk-card:hover { border-color: #2F5744; transform: translateY(-2px); box-shadow: 0 10px 26px rgba(70,64,57,.09); }
div.tk-card { cursor: default; }
@media (prefers-reduced-motion: reduce) { a.tk-card { transition: none; } a.tk-card:hover { transform: none; } }
`;

const BADGE: Record<string, { bg: string; fg: string }> = {
  live: { bg: "#DFE6DA", fg: "#2F5744" },
  prep: { bg: "#DFE6DA", fg: "#5F6959" },
  waitlist: { bg: "#E8C6BC", fg: "#7E3019" },
  later: { bg: "#DFE6DA", fg: "#5F6959" },
};

const TakeIndex = () => {
  const { language, langPath } = useLanguage();
  const t = language === "ru" ? takeRU : takeEN;

  const card = (item: TakeItem) => {
    const badge = BADGE[item.status];
    const inner = (
      <>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".13em", textTransform: "uppercase", color: "#9A3F22" }}>
            {item.kind}
          </span>
          <span style={{ padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: ".04em", background: badge.bg, color: badge.fg }}>
            {t.statuses[item.status]}
          </span>
        </div>
        <h2 className="tk-card-title">{item.title}</h2>
        <p style={{ margin: "9px 0 0", fontSize: 14.5, lineHeight: 1.7, color: "#4C5548" }}>
          {item.description}
        </p>
      </>
    );

    return item.status === "live" || item.status === "waitlist" ? (
      <Link key={item.slug} className="tk-card" to={langPath(`/take/${item.slug}`)}>
        {inner}
      </Link>
    ) : (
      <div key={item.slug} className="tk-card">
        {inner}
      </div>
    );
  };

  return (
    <>
      <PageMeta {...TAKE_TEXT} canonicalPath={`/${language}/take`} />
      {/* Fraunces is the card face and is used nowhere else on the site, so it
          loads here rather than in the global font import. */}
      <Helmet>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500&display=swap"
        />
      </Helmet>
      <Header />
      {/* pt clears the fixed header */}
      <main className="min-h-screen bg-background pt-24 md:pt-28">
        <div className="tk-root">
          <style dangerouslySetInnerHTML={{ __html: STYLES }} />
          <h1
            style={{
              fontFamily: "Literata,Georgia,serif",
              fontWeight: 300,
              fontSize: "clamp(30px,6vw,52px)",
              lineHeight: 1.06,
              margin: 0,
              color: "#232A21",
            }}
          >
            {t.title}
          </h1>
          <p className="tk-intro" style={{ margin: "18px 0 0", fontSize: 16, lineHeight: 1.75, color: "#4C5548" }}>
            {t.intro}
          </p>
          <div className="tk-grid">{t.items.filter((i) => i.status !== "waitlist").map(card)}</div>

          <h2 className="heading-section" style={{ marginTop: "clamp(48px,6vw,72px)" }}>
            {t.coursesTitle}
          </h2>
          <p className="tk-intro" style={{ margin: "14px 0 0", fontSize: 16, lineHeight: 1.75, color: "#4C5548" }}>
            {t.coursesIntro}
          </p>
          <div className="tk-grid">{t.items.filter((i) => i.status === "waitlist").map(card)}</div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default TakeIndex;
