import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { shelfEN, shelfRU } from "@/content/shelf";
import { takeEN, takeRU, takeItemBySlug } from "@/content/take";
import Cover from "./covers";

/** The homepage's view of /take: one item large, the others as cards. */
const Shelf = () => {
  const { language, langPath } = useLanguage();
  const c = language === "ru" ? shelfRU : shelfEN;
  const take = language === "ru" ? takeRU : takeEN;
  const featured = takeItemBySlug(take, c.featured);
  const cards = c.cards.flatMap((slug) => takeItemBySlug(take, slug) ?? []);

  return (
    <section id="shelf" className="scroll-mt-24">
      <div className="panel bg-olive text-on-olive">
        <div className="wrap band grid lg:grid-cols-[1.2fr_1fr] gap-x-[72px] gap-y-10 items-center">
          <div className="flex flex-col items-start">
            <h2 className="heading-section">{c.title}</h2>
            <p className="text-lg text-on-olive-soft mt-5 max-w-[56ch]">{c.intro}</p>
            {featured && (
              <>
                <h3 className="font-medium text-[32px] leading-tight mt-12">{featured.title}</h3>
                <p className="text-rose mt-3">
                  {featured.kind}, {featured.status === "live" ? c.free : take.statuses[featured.status]}
                </p>
                <p className="text-lg text-on-olive-soft mt-4">{featured.description}</p>
                <Link
                  to={langPath(`/take/${featured.slug}`)}
                  className="inline-flex items-center min-h-[52px] px-7 mt-6 rounded-full bg-on-olive text-olive font-semibold text-[17px] hover:bg-rose transition-colors"
                >
                  {c.actions[featured.slug]}
                </Link>
              </>
            )}
          </div>
          <div className="w-full max-w-[440px] mx-auto">
            <Cover slug={c.featured} label={c.covers[c.featured]} />
          </div>
        </div>
      </div>

      <ul
        className={`wrap band grid sm:grid-cols-2 gap-x-9 gap-y-11 ${cards.length > 2 ? "lg:grid-cols-3" : ""}`}
      >
        {cards.map((item) => (
          <li key={item.slug} className="flex flex-col items-start gap-2.5">
            <Cover slug={item.slug} label={c.covers[item.slug]} />
            <h3 className="font-medium text-2xl leading-tight mt-1.5">{item.title}</h3>
            <p className="text-muted-foreground">
              {item.kind}, {item.status === "live" ? c.free : take.statuses[item.status]}
            </p>
            <p className="text-lg text-muted-foreground">{item.description}</p>
            <Link to={langPath(`/take/${item.slug}`)} className="link-action text-primary">
              {c.actions[item.slug]}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Shelf;
