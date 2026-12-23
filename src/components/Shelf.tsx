import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { shelfEN, shelfRU } from "@/content/shelf";
import { takeEN, takeRU, takeItemBySlug } from "@/content/take";
import Cover from "./covers";

/**
 * The homepage's view of /take: what exists already first, then the courses
 * that are not written yet, each with its waiting list.
 */
const Shelf = () => {
  const { language, langPath } = useLanguage();
  const c = language === "ru" ? shelfRU : shelfEN;
  const take = language === "ru" ? takeRU : takeEN;
  const bySlug = (slugs: string[]) => slugs.flatMap((slug) => takeItemBySlug(take, slug) ?? []);
  const cards = bySlug(c.cards);

  return (
    <section id="shelf" className="scroll-mt-10">
      <div className="wrap pb-16 lg:pb-24">
        <h2 className="heading-section">{c.title}</h2>
        <p className="text-lg text-muted-foreground mt-3">{c.intro}</p>
        <ul
          className={`grid gap-x-6 lg:gap-x-9 gap-y-11 mt-8 ${cards.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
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
      </div>

      <div className="panel bg-olive text-on-olive">
        <div className="wrap band">
          <h2 className="heading-section">{take.coursesTitle}</h2>
          <p className="text-lg text-on-olive-soft mt-4">{take.coursesIntro}</p>
          <ul className="grid sm:grid-cols-2 gap-x-[clamp(28px,5vw,72px)] gap-y-14 mt-10">
            {bySlug(c.courses).map((item) => (
              <li key={item.slug} className="flex flex-col items-start">
                <div className="w-full max-w-[280px]">
                  <Cover slug={item.slug} label={c.covers[item.slug]} />
                </div>
                <h3 className="font-medium text-[30px] leading-tight mt-6">{item.title}</h3>
                <p className="text-lg text-on-olive-soft mt-3">{item.description}</p>
                <Link
                  to={langPath(`/take/${item.slug}`)}
                  aria-label={`${c.actions[item.slug]}: ${item.title}`}
                  className="inline-flex items-center min-h-[52px] px-7 mt-6 rounded-full bg-on-olive text-olive font-semibold text-[17px] hover:bg-rose transition-colors"
                >
                  {c.actions[item.slug]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Shelf;
